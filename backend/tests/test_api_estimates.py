"""GET /estimates와 생성·고쳐 쓰기 시간 기록."""
from app.main import create_app
from app.providers.mock import MockProvider
from tests.conftest import api_client

BASE = "/api/v1/coaching"
TASK = "product_planning"


def _client(provider=None):
    return api_client(create_app(provider=provider or MockProvider(), debug=True))


def _session(client) -> str:
    response = client.post(f"{BASE}/tasks/{TASK}/sessions", json={"notice_acknowledged": True, "raw_input": "굿즈를 팔고 싶어요"})
    assert response.status_code == 201, response.text
    return response.json()["session_id"]


def _recent(client, kind):
    return client.app.state.timings.recent(kind, TASK, "mock")


def test_estimates_default_for_mock_without_owner_header():
    response = api_client(create_app(provider=MockProvider()), client_id=None).get(f"{BASE}/estimates", params={"task": TASK})
    assert response.status_code == 200
    assert response.json() == {"generate": 3, "refine": 3, "image": 3}


def test_unknown_task_is_404_with_detail():
    response = _client().get(f"{BASE}/estimates", params={"task": "nope"})
    assert response.status_code == 404
    assert isinstance(response.json()["detail"], str)


def test_successful_generate_is_recorded_once():
    client = _client()
    assert client.post(f"{BASE}/sessions/{_session(client)}/generate").status_code == 200
    assert len(_recent(client, "generate")) == 1
    assert _recent(client, "refine") == []


def test_failed_generate_is_not_recorded():
    provider = MockProvider()
    provider.fail_stages.add("generate")
    client = _client(provider)
    assert client.post(f"{BASE}/sessions/{_session(client)}/generate").status_code == 502
    assert _recent(client, "generate") == []


def test_successful_refine_is_recorded():
    client = _client()
    sid = _session(client)
    client.post(f"{BASE}/sessions/{sid}/generate")
    response = client.post(f"{BASE}/sessions/{sid}/refine", json={"request": "더 짧게", "section_order": None})
    assert response.status_code == 200
    assert len(_recent(client, "refine")) == 1


def test_recording_failure_does_not_fail_request(monkeypatch):
    client = _client()

    def boom(timing):
        raise RuntimeError("db down")

    monkeypatch.setattr(client.app.state.timings, "add", boom)
    assert client.post(f"{BASE}/sessions/{_session(client)}/generate").status_code == 200
