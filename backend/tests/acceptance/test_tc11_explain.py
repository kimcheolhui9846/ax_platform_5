"""TC11 설명창·쉬운 문구: 과제 소개·질문 도움말·용어 풀이·쉬운 말 지침."""
from app.harness.plain_words import PLAIN_WORDS_PATH, find_hard_words, load_plain_words
from app.harness.registry import TASK_TYPES, HarnessRegistry
from app.main import create_app
from app.providers.mock import MockProvider
from tests.acceptance.flow import BASE, answer, generate, start
from tests.conftest import api_client


def _client(**kwargs):
    return api_client(create_app(**kwargs))


def test_tc11_1_홈의_과제마다_소개가_채워져_있다():
    tasks = _client().get(f"{BASE}/tasks").json()
    assert {t["task_type"] for t in tasks} == set(TASK_TYPES)
    for task in tasks:
        guide = task["guide"]
        for key in ("summary", "when", "receive", "effort", "prepare"):
            assert guide[key], (task["task_type"], key)


def test_tc11_2_IR_질문마다_왜_묻는지_도움말이_붙는다():
    client = _client()
    policy = HarnessRegistry(MockProvider()).get("ir_pitch").policy
    why = {f.name: f.help.why for f in policy.fields if f.help}
    view = start(client, "ir_pitch")
    first = view["next_question"]
    assert view["question_help"]["why"] == why[first["field"]]
    view = answer(client, view, "테스트 답")
    assert view["next_question"] is not None
    assert view["question_help"]["why"] == why[view["next_question"]["field"]]
    # '다른 예시 보기'로 쉬운 질문이 걸려도 같은 필드의 도움말이다
    field = view["next_question"]["field"]
    easier = client.post(
        f"{BASE}/sessions/{view['session_id']}/answers",
        json={"question_id": view["next_question"]["question_id"], "answer_type": "easier"},
    ).json()
    assert easier["next_question"]["level"] == 1
    assert easier["next_question"]["field"] == field
    assert easier["question_help"]["why"] == why[field]


def test_tc11_3_용어_풀이에_핵심_용어가_있고_표기가_겹치지_않는다():
    client = api_client(create_app(), client_id=None)  # 사용자 헤더 없이 읽는다
    terms = client.get(f"{BASE}/glossary").json()
    spellings = [s for t in terms for s in [t["term"], *t["aliases"]]]
    assert {"IR", "피치덱", "기업가치"} <= set(spellings)
    assert len(spellings) == len(set(spellings))


def test_tc11_4_생성_단계_프롬프트에_쉽게_쓰기_지침이_있다():
    client = _client(provider=MockProvider(), debug=True)
    view = start(client, "ir_pitch")
    sid = view["session_id"]
    # '다른 예시 보기'를 사다리 바닥(AI 후보 제안)까지 누른다. 쉬운 질문·후보 제안 단계가 AI를 부른다
    for _ in range(8):
        if view["next_question"]["level"] >= 4:
            break
        response = client.post(
            f"{BASE}/sessions/{sid}/answers",
            json={"question_id": view["next_question"]["question_id"], "answer_type": "easier"},
        )
        assert response.status_code == 200, response.text
        view = response.json()
    assert view["next_question"]["level"] >= 4
    generate(client, sid)
    trace = client.get(f"{BASE}/sessions/{sid}/trace").json()
    stages = {t["stage"] for t in trace if t.get("input")}
    assert {"easier_question", "propose_value", "generate"} <= stages
    systems = [t["input"]["system"] for t in trace if t.get("input")]
    assert all("## 쉽게 쓰기" in s for s in systems)


def test_tc11_5_질문_문구에_어려운_말이_없다():
    # 화면 문구·메시지·AI 결과 지침까지의 전체 검사는 tests/test_plain_words.py
    words = load_plain_words(PLAIN_WORDS_PATH)
    for task_type in TASK_TYPES:
        policy = HarnessRegistry(MockProvider()).get(task_type).policy
        for f in policy.fields:
            assert find_hard_words(f.question, words) == [], (task_type, f.name)
