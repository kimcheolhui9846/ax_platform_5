import pytest

from app.core.state import Answer, AnswerType, CoachingMode, SessionStatus
from app.harness.errors import GenerationFailed
from app.main import create_app
from app.providers.mock import MockProvider
from tests.acceptance.flow import BASE, answer_all, generate, start
from tests.conftest import SAMPLE_TASK_DIR, SampleHarness, api_client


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


def _stopped_after_generation(harness, mode=CoachingMode.QUICK):
    state = harness.start("집들이 선물용 향초", mode)
    _answer_until_stop(harness, state)
    harness.generate(state)
    return state


def test_deepen_again_without_remaining_question_keeps_deep_on(harness):
    state = harness.start("집들이 선물용 향초", CoachingMode.PRECISE)
    state.deep_questions = True
    _answer_until_stop(harness, state)
    assert state.deep_questions is True
    before = state.model_dump()
    harness.deepen(state)
    assert state.model_dump() == before
    assert state.deep_questions is True


def test_deepen_with_pending_question_while_failed_returns_to_clarifying():
    harness = SampleHarness(SAMPLE_TASK_DIR, MockProvider(fail_stages={"generate"}))
    state = harness.start("향초")
    with pytest.raises(GenerationFailed):
        harness.generate(state)
    assert state.status is SessionStatus.FAILED
    assert state.pending_question is not None
    harness.deepen(state)
    assert state.status is SessionStatus.CLARIFYING
    assert state.deep_questions is True


def test_deep_questions_survives_failed_generation():
    harness = SampleHarness(SAMPLE_TASK_DIR, MockProvider(fail_stages={"generate"}))
    state = harness.start("향초")
    harness.deepen(state)
    with pytest.raises(GenerationFailed):
        harness.generate(state)
    assert state.deep_questions is True


def test_revise_keeps_other_pending_question_in_deep_mode(harness, monkeypatch):
    monkeypatch.setattr(harness.policy, "readiness_threshold", 0.0)
    state = harness.start("집들이 선물용 향초", CoachingMode.PRECISE)
    _answer_until_stop(harness, state)
    harness.deepen(state)
    pending = state.pending_question
    assert pending is not None and pending.level == 0
    first = next(a for a in state.asked_questions if a.answer_type is not None and a.question.field != pending.field)
    harness.revise_answer(
        state, Answer(question_id=first.question.question_id, answer_type=AnswerType.FREE_TEXT, value="고친 답")
    )
    assert state.pending_question is not None
    assert state.pending_question.question_id == pending.question_id


def test_flow_shows_upcoming_beyond_mode_cap_after_deepen():
    client = api_client(create_app())
    view, _ = answer_all(client, start(client, "product_planning", mode="quick"))
    sid = view["session_id"]
    generate(client, sid)

    def upcoming(v):
        return [i for i in v["flow"] if i["status"] == "upcoming"]

    assert upcoming(client.get(f"{BASE}/sessions/{sid}").json()) == []
    deepened = client.post(f"{BASE}/sessions/{sid}/deepen").json()
    assert len(upcoming(deepened)) >= 1


def test_progress_cap_never_below_asked_after_deep_generation():
    client = api_client(create_app())
    view, _ = answer_all(client, start(client, "product_planning", mode="quick"))
    sid = view["session_id"]
    generate(client, sid)
    view = client.post(f"{BASE}/sessions/{sid}/deepen").json()
    view, _ = answer_all(client, view)
    generate(client, sid)
    progress = client.get(f"{BASE}/sessions/{sid}").json()["progress"]
    assert progress["asked"] > 3
    assert progress["cap"] >= progress["asked"]
