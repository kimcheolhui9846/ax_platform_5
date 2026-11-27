from app.main import create_app
from tests.acceptance.flow import BASE, generate, start
from tests.conftest import OTHER_CLIENT_ID, api_client


def test_next_tasks_lists_other_tasks_with_counts_and_started_session():
    client = api_client(create_app())
    sid = start(client, "product_planning")["session_id"]
    generate(client, sid)
    items = client.get(f"{BASE}/sessions/{sid}/next-tasks", params={"version": 1}).json()
    types = [i["task_type"] for i in items]
    assert "product_planning" not in types and len(types) == 4
    branding = next(i for i in items if i["task_type"] == "branding")
    preview = client.get(f"{BASE}/tasks/branding/context", params={"session_id": sid, "version": 1}).json()
    assert branding["carried_count"] == len(preview["items"])
    assert branding["started_session_id"] is None
    started = start(client, "branding", from_session_id=sid, from_version=1)["session_id"]
    items = client.get(f"{BASE}/sessions/{sid}/next-tasks", params={"version": 1}).json()
    assert next(i for i in items if i["task_type"] == "branding")["started_session_id"] == started


def test_next_tasks_errors():
    app = create_app()
    mine, other = api_client(app), api_client(app, client_id=OTHER_CLIENT_ID)
    sid = start(mine, "product_planning")["session_id"]
    assert mine.get(f"{BASE}/sessions/{sid}/next-tasks", params={"version": 1}).status_code == 404  # 결과 없음
    generate(mine, sid)
    assert mine.get(f"{BASE}/sessions/{sid}/next-tasks", params={"version": 9}).status_code == 404
    assert other.get(f"{BASE}/sessions/{sid}/next-tasks", params={"version": 1}).status_code == 404


def test_context_outdated_when_source_gets_new_version():
    client = api_client(create_app())
    source = start(client, "product_planning")["session_id"]
    generate(client, source)
    target = start(client, "branding", from_session_id=source, from_version=1)["session_id"]
    assert client.get(f"{BASE}/sessions/{target}").json()["context_outdated"] is False
    generate(client, source)  # 출처에 V2
    assert client.get(f"{BASE}/sessions/{target}").json()["context_outdated"] is True


def test_next_tasks_rejects_bad_requests_with_422():
    app = create_app()
    mine = api_client(app)
    sid = start(mine, "product_planning")["session_id"]
    generate(mine, sid)
    assert mine.get(f"{BASE}/sessions/{sid}/next-tasks", params={"version": 0}).status_code == 422
    assert mine.get(f"{BASE}/sessions/{sid}/next-tasks").status_code == 422
    anonymous = api_client(app, client_id=None)
    assert anonymous.get(f"{BASE}/sessions/{sid}/next-tasks", params={"version": 1}).status_code == 422


def test_context_outdated_stays_false_after_source_deleted():
    client = api_client(create_app())
    source = start(client, "product_planning")["session_id"]
    generate(client, source)
    target = start(client, "branding", from_session_id=source, from_version=1)["session_id"]
    generate(client, source)
    assert client.delete(f"{BASE}/sessions/{source}").status_code == 204
    assert client.get(f"{BASE}/sessions/{target}").json()["context_outdated"] is False


def test_next_tasks_ignores_session_whose_context_was_cleared():
    client = api_client(create_app())
    source = start(client, "product_planning")["session_id"]
    generate(client, source)
    target = start(client, "branding", from_session_id=source, from_version=1)["session_id"]
    assert client.delete(f"{BASE}/sessions/{target}/context").status_code == 200
    items = client.get(f"{BASE}/sessions/{source}/next-tasks", params={"version": 1}).json()
    assert next(i for i in items if i["task_type"] == "branding")["started_session_id"] is None
