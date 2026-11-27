from app.core.state import Answer, AnswerType, CoachingMode, SessionStatus
from app.main import create_app
from tests.acceptance.flow import BASE, answer_all, generate, start
from tests.conftest import api_client


def _answer_until_stop(harness, state):
    while state.pending_question is not None:
        q = state.pending_question
        harness.apply_answer(state, Answer(question_id=q.question_id, answer_type=AnswerType.FREE_TEXT, value="답"))


def test_deepen_asks_past_mode_cap_up_to_largest_cap(harness):
    state = harness.start("집들이 선물용 향초", CoachingMode.QUICK)
    _answer_until_stop(harness, state)
    harness.generate(state)
    assert state.pending_question is None
    asked = harness.asked_count(state)
    harness.deepen(state)
    assert state.deep_questions is True
    assert state.pending_question is not None
    assert harness.question_cap(state) == max(harness.policy.question_caps.values())
    assert state.status is SessionStatus.CLARIFYING
    _answer_until_stop(harness, state)
    assert harness.asked_count(state) > asked


def test_deepen_ignores_readiness_threshold(harness, monkeypatch):
    # 기준 0: 필수 필드(idea·customer·problem)만 채우면 평소에는 멈춘다(precise 상한 5보다 먼저)
    monkeypatch.setattr(harness.policy, "readiness_threshold", 0.0)
    state = harness.start("집들이 선물용 향초", CoachingMode.PRECISE)
    _answer_until_stop(harness, state)
    assert harness.asked_count(state) < harness.question_cap(state)
    harness.deepen(state)
    assert state.pending_question is not None  # tone 같은 남은 필드를 묻는다


def test_deepen_without_remaining_question_keeps_session(harness):
    state = harness.start("집들이 선물용 향초", CoachingMode.PRECISE)
    state.deep_questions = True
    _answer_until_stop(harness, state)  # 가장 큰 상한까지, 또는 물을 필드가 없을 때까지
    state.deep_questions = False
    before = state.model_dump()
    harness.deepen(state)
    assert state.model_dump() == before


def test_successful_generation_turns_deep_questions_off(harness):
    state = harness.start("집들이 선물용 향초", CoachingMode.QUICK)
    harness.deepen(state)
    harness.generate(state)
    assert state.deep_questions is False


def test_finish_turns_deep_questions_off(harness):
    state = harness.start("집들이 선물용 향초", CoachingMode.QUICK)
    _answer_until_stop(harness, state)
    harness.generate(state)
    harness.deepen(state)
    assert state.deep_questions is True
    harness.finish(state)
    assert state.deep_questions is False
    assert state.pending_question is None


def test_deepen_api_poses_question_after_stop():
    client = api_client(create_app())
    view, _ = answer_all(client, start(client, "product_planning", mode="quick"))
    sid = view["session_id"]
    generate(client, sid)
    response = client.post(f"{BASE}/sessions/{sid}/deepen")
    assert response.status_code == 200
    body = response.json()
    assert body["next_question"] is not None
    assert body["progress"]["cap"] == 10  # product_planning precise 상한
