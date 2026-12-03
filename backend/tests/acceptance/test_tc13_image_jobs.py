"""TC13 요청형 이미지 만들기: 결과 화면에서 눌렀을 때만 만들고, 진행 상태를 보고, 다 되면 결과에 넣는다. 사람마다 하루 한도가 있다."""
from app.api.media_runner import SyncExecutor
from app.core.messages import MEDIA_LIMIT_MESSAGE
from app.main import create_app
from app.providers.image import MockImageProvider
from app.providers.mock import MockProvider
from tests.acceptance.flow import BASE, finished
from tests.conftest import api_client

TASK = "branding"


def image_blocks(result: dict) -> list[dict]:
    return [b for s in result["sections"] for b in s["blocks"] if b["type"] == "image"]


def make(limit: int = 10):
    images = MockImageProvider()
    app = create_app(provider=MockProvider(), images=images, media_executor=SyncExecutor(), media_daily_limit=limit)
    return app, api_client(app), images


def test_tc13_1_결과를_만들어도_이미지는_자동으로_그려지지_않는다():
    _, client, images = make()
    sid = finished(client, TASK)

    result = client.get(f"{BASE}/sessions/{sid}/result").json()["result"]

    assert images.calls == []
    assert image_blocks(result) == []
    assert client.get(f"{BASE}/sessions/{sid}/media").json()["jobs"] == []


def test_tc13_2_이미지_만들기를_누르면_작업이_생기고_다_되면_결과에_넣을_수_있다():
    _, client, images = make()
    sid = finished(client, TASK)

    queued = client.post(f"{BASE}/sessions/{sid}/versions/1/media", json={"kind": "image", "section_order": None})
    assert queued.status_code == 202 and queued.json()["status"] == "queued"
    [job] = client.get(f"{BASE}/sessions/{sid}/media").json()["jobs"]
    assert job["status"] == "done" and images.calls == [TASK]

    inserted = client.post(f"{BASE}/sessions/{sid}/media/{job['id']}/insert").json()

    assert [b["asset_id"] for b in image_blocks(inserted["result"])] == [job["asset_id"]]
    assert client.get(f"{BASE}/assets/{job['asset_id']}").status_code == 200
    again = client.post(f"{BASE}/sessions/{sid}/media/{job['id']}/insert")
    assert again.status_code == 200
    assert client.get(f"{BASE}/sessions/{sid}/media").json()["jobs"][0]["inserted_version"] == 2


def test_tc13_3_이미지를_못_만들면_실패_문구가_보이고_결과는_그대로다():
    app = create_app(provider=MockProvider(), images=MockImageProvider(fail=True), media_executor=SyncExecutor())
    client = api_client(app)
    sid = finished(client, TASK)
    before = client.get(f"{BASE}/sessions/{sid}/result").json()

    client.post(f"{BASE}/sessions/{sid}/versions/1/media", json={"kind": "image", "section_order": None})

    [job] = client.get(f"{BASE}/sessions/{sid}/media").json()["jobs"]
    assert job["status"] == "failed" and job["error"] and job["asset_id"] is None
    assert client.get(f"{BASE}/sessions/{sid}/result").json() == before


def test_tc13_4_하루_한도를_넘으면_더_만들_수_없다():
    _, client, _ = make(limit=1)
    sid = finished(client, TASK)
    assert client.post(f"{BASE}/sessions/{sid}/versions/1/media", json={"kind": "image", "section_order": None}).status_code == 202

    blocked = client.post(f"{BASE}/sessions/{sid}/versions/1/media", json={"kind": "image", "section_order": None})

    assert (blocked.status_code, blocked.json()) == (503, {"detail": MEDIA_LIMIT_MESSAGE})
    view = client.get(f"{BASE}/sessions/{sid}/media").json()
    assert (view["daily_limit"], view["used_today"], len(view["jobs"])) == (1, 1, 1)


def test_tc13_5_작업을_지우면_만든_이미지_파일도_지워진다():
    app, client, _ = make()
    sid = finished(client, TASK)
    client.post(f"{BASE}/sessions/{sid}/versions/1/media", json={"kind": "image", "section_order": None})
    [job] = client.get(f"{BASE}/sessions/{sid}/media").json()["jobs"]

    assert client.delete(f"{BASE}/sessions/{sid}").status_code == 204

    assert app.state.assets.get(job["asset_id"]) is None
