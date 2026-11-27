from app.main import create_app
from tests.acceptance.flow import BASE, finished, generate, start
from tests.conftest import api_client


def _client():
    return api_client(create_app())


def test_finish_saves_and_marks_finished():
    client = _client()
    view = start(client, "product_planning")
    sid = view["session_id"]
    generate(client, sid)
    response = client.post(f"{BASE}/sessions/{sid}/finish")
    assert response.status_code == 200
    assert response.json()["finished"] is True
    summary = next(s for s in client.get(f"{BASE}/sessions").json() if s["session_id"] == sid)
    assert summary["finished"] is True
    assert [v["version"] for v in summary["saved_versions"]] == [1]


def test_finish_without_result_is_404():
    client = _client()
    sid = start(client, "product_planning")["session_id"]
    assert client.post(f"{BASE}/sessions/{sid}/finish").status_code == 404


def test_new_version_unfinishes_and_delete_is_idempotent():
    client = _client()
    sid = start(client, "product_planning")["session_id"]
    generate(client, sid)
    client.post(f"{BASE}/sessions/{sid}/finish")
    generate(client, sid)  # 다시 만들면 V2 → 마무리 풀림
    assert client.get(f"{BASE}/sessions/{sid}").json()["finished"] is False
    assert client.delete(f"{BASE}/sessions/{sid}/finish").status_code == 200
    assert client.delete(f"{BASE}/sessions/{sid}/finish").status_code == 200


def test_finish_stale_result_is_422():
    client = _client()
    sid = finished(client, "product_planning")  # 끝까지 답하고 생성까지 마친 세션
    question = client.get(f"{BASE}/sessions/{sid}").json()["flow"][0]["question"]
    patched = client.patch(
        f"{BASE}/sessions/{sid}/answers/{question['question_id']}",
        json={"answer_type": "free_text", "value": "바뀐 답"},
    )
    assert patched.status_code == 200
    assert client.get(f"{BASE}/sessions/{sid}").json()["result_stale"] is True
    response = client.post(f"{BASE}/sessions/{sid}/finish")
    assert response.status_code == 422
    assert "최신" in response.json()["detail"]


def test_delete_finish_turns_finished_session_unfinished():
    client = _client()
    sid = start(client, "product_planning")["session_id"]
    generate(client, sid)
    assert client.post(f"{BASE}/sessions/{sid}/finish").json()["finished"] is True
    response = client.delete(f"{BASE}/sessions/{sid}/finish")
    assert response.status_code == 200
    assert response.json()["finished"] is False
    assert client.get(f"{BASE}/sessions/{sid}").json()["finished"] is False


def test_finish_drops_pending_question_from_continue():
    client = _client()
    sid = start(client, "product_planning")["session_id"]
    generate(client, sid)
    resumed = client.post(f"{BASE}/sessions/{sid}/continue")
    assert resumed.status_code == 200
    assert resumed.json()["next_question"] is not None
    view = client.post(f"{BASE}/sessions/{sid}/finish").json()
    assert view["finished"] is True
    assert view["next_question"] is None
