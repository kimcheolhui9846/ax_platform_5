"""이미지 만들기 API: 요청(202) → 실행기가 뒤에서 그림 → 조회 → 결과에 넣기. 실행기는 동기로 주입해 결정적으로 돈다."""
from concurrent.futures import Executor, Future

from app.api.media_runner import SyncExecutor
from app.core.assets import InMemoryAssetStore
from app.core.media import MediaJob
from app.core.messages import (
    MEDIA_DISABLED_MESSAGE,
    MEDIA_FAILED_MESSAGE,
    MEDIA_LIMIT_MESSAGE,
    MEDIA_NOT_DONE_MESSAGE,
    MEDIA_STALLED_MESSAGE,
)
from app.main import create_app
from app.providers.image import PLACEHOLDER_SVG, MockImageProvider
from app.providers.mock import MockProvider
from tests.acceptance.flow import BASE, finished
from tests.conftest import api_client

TASK = "branding"


class DeferredExecutor(Executor):
    """보낸 일을 쌓아 두었다가 run_all로 한꺼번에 한다(실행 중 상태를 만들려고)."""

    def __init__(self) -> None:
        self.pending: list = []

    def submit(self, fn, /, *args, **kwargs):
        self.pending.append(lambda: fn(*args, **kwargs))
        return Future()

    def run_all(self) -> None:
        while self.pending:
            self.pending.pop(0)()


def make(images=None, assets=None, executor=None, limit=10):
    assets = assets or InMemoryAssetStore()
    app = create_app(
        provider=MockProvider(),
        images=images or MockImageProvider(),
        assets=assets,
        media_executor=executor or SyncExecutor(),
        media_daily_limit=limit,
    )
    return app, api_client(app), assets


def request(client, sid, version=1, section_order=None):
    return client.post(f"{BASE}/sessions/{sid}/versions/{version}/media", json={"kind": "image", "section_order": section_order})


def jobs(client, sid):
    return client.get(f"{BASE}/sessions/{sid}/media").json()


def test_request_returns_202_and_the_runner_finishes_the_job():
    app, client, assets = make()
    sid = finished(client, TASK)

    response = request(client, sid)

    assert response.status_code == 202
    queued = response.json()
    assert set(queued) == {
        "id", "kind", "status", "version", "section_order", "created_at", "started_at", "finished_at", "asset_id", "error", "inserted_version",
    }
    assert (queued["kind"], queued["status"], queued["version"], queued["asset_id"]) == ("image", "queued", 1, None)
    view = jobs(client, sid)
    [job] = view["jobs"]
    assert (job["id"], job["status"], job["error"], job["inserted_version"]) == (queued["id"], "done", None, None)
    assert job["started_at"] and job["finished_at"]
    assert (view["daily_limit"], view["used_today"]) == (10, 1)
    assert client.get(f"{BASE}/assets/{job['asset_id']}").content == PLACEHOLDER_SVG
    assert assets.get(job["asset_id"]).owner_id == client.headers["X-Client-Id"]
    assert client.get(f"{BASE}/sessions/{sid}/media/{job['id']}").json() == job


def test_the_job_leaves_a_trace_entry_and_a_timing_record():
    app, client, _ = make()
    sid = finished(client, TASK)
    request(client, sid)
    [job] = jobs(client, sid)["jobs"]

    state = app.state.store.get(sid)
    entry = next(t for t in state.trace if t.stage == "image")
    assert entry.output == {"asset_id": job["asset_id"], "mime": "image/svg+xml", "bytes": len(PLACEHOLDER_SVG)}
    assert set(entry.input) == {"system", "user", "redactions"}
    assert (entry.provider, entry.model) == ("mock", "mock-image")
    assert app.state.timings.recent("image", TASK, "mock") != []


def test_a_provider_failure_marks_the_job_failed_with_a_plain_message_and_keeps_the_reason_in_the_trace():
    app, client, _ = make(images=MockImageProvider(fail=True))
    sid = finished(client, TASK)

    assert request(client, sid).status_code == 202

    [job] = jobs(client, sid)["jobs"]
    assert (job["status"], job["error"], job["asset_id"]) == ("failed", MEDIA_FAILED_MESSAGE, None)
    assert "image 단계 호출 실패" not in job["error"]
    entry = next(t for t in app.state.store.get(sid).trace if t.stage == "image")
    assert "image 단계 호출 실패" in entry.output["error"]
    assert app.state.timings.recent("image", TASK, "mock") == []  # 성공만 기록한다


def test_a_file_store_failure_also_marks_the_job_failed():
    class BrokenAssets(InMemoryAssetStore):
        def put(self, owner_id, data, mime):
            raise OSError("disk full")

    _, client, _ = make(assets=BrokenAssets())
    sid = finished(client, TASK)
    request(client, sid)
    [job] = jobs(client, sid)["jobs"]
    assert (job["status"], job["error"]) == ("failed", MEDIA_FAILED_MESSAGE)


def test_daily_limit_blocks_the_next_request_with_503_and_no_new_job():
    app, client, _ = make(limit=2)
    sid = finished(client, TASK)
    other = finished(client, TASK)  # 한도는 세션이 아니라 사람마다 센다
    assert request(client, sid).status_code == 202
    assert request(client, other).status_code == 202

    blocked = request(client, sid)

    assert blocked.status_code == 503
    assert blocked.json() == {"detail": MEDIA_LIMIT_MESSAGE}
    assert "Retry-After" not in blocked.headers
    assert len(jobs(client, sid)["jobs"]) == 1
    assert jobs(client, sid)["used_today"] == 2
    stranger = api_client(app, client_id="stranger-0001")
    s2 = finished(stranger, TASK)
    assert request(stranger, s2).status_code == 202  # 다른 사람의 한도는 따로다


def test_failed_jobs_count_against_the_daily_limit():
    _, client, _ = make(images=MockImageProvider(fail=True), limit=1)
    sid = finished(client, TASK)
    request(client, sid)
    assert request(client, sid).status_code == 503


def test_unknown_version_and_other_owner_are_404_and_a_missing_section_is_422():
    app, client, _ = make()
    sid = finished(client, TASK)
    assert request(client, sid, version=9).status_code == 404
    assert request(client, sid, section_order=99).status_code == 422
    stranger = api_client(app, client_id="stranger-0001")
    assert request(stranger, sid).status_code == 404
    assert stranger.get(f"{BASE}/sessions/{sid}/media").status_code == 404
    assert jobs(client, sid)["jobs"] == []


def test_a_task_that_turned_images_off_is_422():
    app, client, _ = make()
    app.state.registry.get(TASK).policy.image_generation = False
    sid = finished(client, TASK)
    response = request(client, sid)
    assert (response.status_code, response.json()) == (422, {"detail": MEDIA_DISABLED_MESSAGE})


def test_unknown_kind_is_422():
    _, client, _ = make()
    sid = finished(client, TASK)
    response = client.post(f"{BASE}/sessions/{sid}/versions/1/media", json={"kind": "video", "section_order": None})
    assert response.status_code == 422


def test_insert_adds_a_media_version_once_and_keeps_text():
    app, client, _ = make()
    sid = finished(client, TASK)
    request(client, sid)
    [job] = jobs(client, sid)["jobs"]
    before = client.get(f"{BASE}/sessions/{sid}/result").json()

    inserted = client.post(f"{BASE}/sessions/{sid}/media/{job['id']}/insert")

    assert inserted.status_code == 200
    blocks = [b for s in inserted.json()["result"]["sections"] for b in s["blocks"] if b["type"] == "image"]
    assert [b["asset_id"] for b in blocks] == [job["asset_id"]]
    assert inserted.json()["result"]["full_text"] == before["result"]["full_text"]
    assert jobs(client, sid)["jobs"][0]["inserted_version"] == 2
    assert [v.reason.value for v in app.state.store.get(sid).versions] == ["first", "media"]

    again = client.post(f"{BASE}/sessions/{sid}/media/{job['id']}/insert")
    assert again.status_code == 200
    assert [v.reason.value for v in app.state.store.get(sid).versions] == ["first", "media"]


def test_insert_rejects_unfinished_and_unknown_jobs():
    executor = DeferredExecutor()
    _, client, _ = make(executor=executor)
    sid = finished(client, TASK)
    queued = request(client, sid).json()

    waiting = client.post(f"{BASE}/sessions/{sid}/media/{queued['id']}/insert")
    assert (waiting.status_code, waiting.json()) == (422, {"detail": MEDIA_NOT_DONE_MESSAGE})
    assert client.post(f"{BASE}/sessions/{sid}/media/media_none/insert").status_code == 404


def test_queued_job_runs_later_and_shows_progress_states():
    executor = DeferredExecutor()
    app, client, _ = make(executor=executor)
    sid = finished(client, TASK)

    request(client, sid)
    assert jobs(client, sid)["jobs"][0]["status"] == "queued"

    executor.run_all()
    assert jobs(client, sid)["jobs"][0]["status"] == "done"
    assert app.state.media_runner.active_ids() == frozenset()


def test_a_stored_unfinished_job_the_runner_does_not_know_is_shown_as_stalled():
    app, client, _ = make(executor=DeferredExecutor())
    sid = finished(client, TASK)
    state = app.state.store.get(sid)
    state.media_jobs.append(MediaJob(version=1, status="running"))
    app.state.store.save(state)

    [job] = jobs(client, sid)["jobs"]
    assert (job["status"], job["error"]) == ("failed", MEDIA_STALLED_MESSAGE)


def test_a_job_reserved_inside_the_lock_is_not_shown_as_stalled_before_it_reaches_the_runner():
    """요청은 잠금 안에서 작업을 저장하고 잠금을 놓은 뒤 실행기에 넘긴다. 그 틈에 조회해도 멈춘 작업으로 보이지 않게 미리 알린다."""
    app, client, _ = make(executor=DeferredExecutor())
    sid = finished(client, TASK)
    state = app.state.store.get(sid)
    job = MediaJob(version=1)
    state.media_jobs.append(job)
    app.state.store.save(state)

    app.state.media_runner.reserve(job.id)

    [shown] = jobs(client, sid)["jobs"]
    assert shown["status"] == "queued"


def test_jobs_are_listed_newest_first():
    _, client, _ = make()
    sid = finished(client, TASK)
    first = request(client, sid).json()
    second = request(client, sid).json()
    assert [j["id"] for j in jobs(client, sid)["jobs"]] == [second["id"], first["id"]]


def test_deleting_the_session_deletes_the_job_files_even_when_never_inserted():
    _, client, assets = make()
    sid = finished(client, TASK)
    request(client, sid)
    [job] = jobs(client, sid)["jobs"]
    assert assets.get(job["asset_id"]) is not None

    assert client.delete(f"{BASE}/sessions/{sid}").status_code == 204

    assert assets.get(job["asset_id"]) is None


def test_a_session_deleted_while_drawing_leaves_no_file():
    executor = DeferredExecutor()
    _, client, assets = make(executor=executor)
    sid = finished(client, TASK)
    request(client, sid)
    client.delete(f"{BASE}/sessions/{sid}")

    executor.run_all()

    assert assets._assets == {}
    assert client.get(f"{BASE}/sessions/{sid}/media").status_code == 404


def test_the_runner_does_not_hold_the_session_lock_while_drawing():
    app, client, _ = make()
    held_during_draw: list[bool] = []

    class Spy(MockImageProvider):
        def generate(self, *, task_type, prompt):
            held_during_draw.append(app.state.locks.is_held(session[0]))
            return super().generate(task_type=task_type, prompt=prompt)

    session: list[str] = []
    app.state.registry.get(TASK).images = Spy()
    session.append(finished(client, TASK))
    request(client, session[0])
    assert held_during_draw == [False]


def test_the_image_prompt_hides_private_values_and_records_redactions():
    app, client, _ = make()
    sid = finished(client, TASK, raw="연락처 010-1234-5678 향초 브랜드")

    request(client, sid)

    entry = next(t for t in app.state.store.get(sid).trace if t.stage == "image")
    assert "010-1234-5678" not in entry.input["user"]
    assert entry.input["redactions"].get("phone", 0) >= 1


def test_estimates_and_tasks_include_the_image_fields():
    _, client, _ = make()
    assert client.get(f"{BASE}/estimates", params={"task": TASK}).json() == {"generate": 3, "refine": 3, "image": 3}
    assert all(t["image"] is True for t in client.get(f"{BASE}/tasks").json())
