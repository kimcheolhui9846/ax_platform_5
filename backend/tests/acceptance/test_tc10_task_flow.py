"""TC10 과제 단위 흐름: 마무리·더 보완하기(고쳐 달라고 말하기·질문 더 받기)·다른 과제로 이어가기."""
from app.main import create_app
from tests.acceptance.flow import BASE, answer_all, generate, start
from tests.conftest import api_client


def _client():
    return api_client(create_app())


def test_tc10_1_마무리하면_저장되고_보완하면_마무리가_풀린다():
    client = _client()
    sid = start(client, "product_planning")["session_id"]
    generate(client, sid)
    assert client.post(f"{BASE}/sessions/{sid}/finish").json()["finished"] is True
    summary = next(s for s in client.get(f"{BASE}/sessions").json() if s["session_id"] == sid)
    assert summary["finished"] is True and summary["saved_versions"][0]["version"] == 1
    refined = client.post(f"{BASE}/sessions/{sid}/refine", json={"request": "더 짧게", "section_order": None})
    assert refined.status_code == 200
    assert client.get(f"{BASE}/sessions/{sid}").json()["finished"] is False


def test_tc10_2_고쳐_달라고_말하면_새_버전이_쌓이고_지난_버전은_남는다():
    client = _client()
    sid = start(client, "product_planning")["session_id"]
    first = generate(client, sid)
    response = client.post(f"{BASE}/sessions/{sid}/refine", json={"request": "가격 부분을 더 구체적으로", "section_order": 1})
    assert response.status_code == 200
    assert response.json()["version"]["reason"] == "refine"
    second = client.get(f"{BASE}/sessions/{sid}/versions/2")
    assert second.status_code == 200
    assert second.json()["version"]["reason"] == "refine"
    old = client.get(f"{BASE}/sessions/{sid}/versions/1").json()
    assert old["result"]["full_text"] == first["result"]["full_text"]


def test_tc10_3_질문_더_받기는_멈춘_뒤에도_더_묻는다():
    client = _client()
    view, asked = answer_all(client, start(client, "product_planning", mode="quick"))
    sid = view["session_id"]
    generate(client, sid)
    deeper = client.post(f"{BASE}/sessions/{sid}/deepen").json()
    assert deeper["next_question"] is not None
    assert deeper["next_question"]["field"] not in asked


def test_tc10_4_다른_과제_고르기는_가져올_내용과_이미_한_과제를_보인다():
    client = _client()
    sid = start(client, "product_planning")["session_id"]
    generate(client, sid)
    items = client.get(f"{BASE}/sessions/{sid}/next-tasks", params={"version": 1}).json()
    assert {i["task_type"] for i in items} == {"business_plan", "branding", "marketing_content", "ir_pitch"}
    branding = start(client, "branding", from_session_id=sid, from_version=1)["session_id"]
    items = client.get(f"{BASE}/sessions/{sid}/next-tasks", params={"version": 1}).json()
    assert next(i for i in items if i["task_type"] == "branding")["started_session_id"] == branding


def test_tc10_5_앞_과제에_새_버전이_생기면_뒤_과제에_안내한다():
    client = _client()
    source = start(client, "product_planning")["session_id"]
    generate(client, source)
    target = start(client, "branding", from_session_id=source, from_version=1)["session_id"]
    generate(client, source)
    assert client.get(f"{BASE}/sessions/{target}").json()["context_outdated"] is True
