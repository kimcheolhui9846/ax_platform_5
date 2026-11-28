from datetime import timedelta

import pytest

from app.core.state import CarriedContext, SessionState, SessionStatus
from app.harness.errors import HarnessError
from app.harness.finish import context_outdated, is_finished, started_from


def test_finished_when_marked_version_is_latest_and_fresh():
    assert is_finished(finished_version=2, latest_version=2, result_stale=False, has_question=False)


def test_not_finished_without_mark_or_result():
    assert not is_finished(finished_version=None, latest_version=2, result_stale=False, has_question=False)
    assert not is_finished(finished_version=None, latest_version=None, result_stale=False, has_question=False)


def test_new_version_unfinishes():
    assert not is_finished(finished_version=2, latest_version=3, result_stale=False, has_question=False)


def test_stale_result_or_pending_question_unfinishes():
    assert not is_finished(finished_version=2, latest_version=2, result_stale=True, has_question=False)
    assert not is_finished(finished_version=2, latest_version=2, result_stale=False, has_question=True)


def _generated(harness):
    state = harness.start("집들이 선물용 향초")
    harness.generate(state)
    return state


def test_finish_marks_latest_version_and_saves_it(harness):
    state = _generated(harness)
    harness.finish(state)
    assert state.finished_version == 1
    assert state.versions[-1].saved is True


def test_finish_refuses_stale_result(harness):
    state = _generated(harness)
    state.result_stale = True
    with pytest.raises(HarnessError):
        harness.finish(state)
    assert state.finished_version is None
    assert state.versions[-1].saved is False


def test_finish_drops_pending_question(harness):
    state = _generated(harness)
    harness.resume(state)
    assert state.pending_question is not None
    harness.finish(state)
    assert state.pending_question is None
    assert state.status is SessionStatus.COMPLETED
    assert state.finished_version == 1


def test_finish_keeps_failed_status(harness):
    state = _generated(harness)
    state.status = SessionStatus.FAILED
    harness.finish(state)
    assert state.status is SessionStatus.FAILED


def test_unfinish_clears_mark(harness):
    state = _generated(harness)
    harness.finish(state)
    harness.unfinish(state)
    harness.unfinish(state)  # 멱등
    assert state.finished_version is None


def test_context_outdated_only_when_source_has_newer_version():
    assert context_outdated(carried_version=1, source_latest=2)
    assert not context_outdated(carried_version=2, source_latest=2)
    assert not context_outdated(carried_version=1, source_latest=None)  # 출처가 지워졌거나 남의 것


def _carried_session(task: str, source: str, minutes: int) -> SessionState:
    context = CarriedContext(session_id=source, task_type="product_planning", version=1, title="t", summary="")
    state = SessionState(task_type=task, context=context)
    state.updated_at = state.updated_at + timedelta(minutes=minutes)
    return state


def test_started_from_picks_latest_session_of_that_task_from_that_source():
    older = _carried_session("branding", "sess_a", 0)
    newer = _carried_session("branding", "sess_a", 5)
    other_source = _carried_session("branding", "sess_b", 9)
    other_task = _carried_session("marketing_content", "sess_a", 9)
    plain = SessionState(task_type="branding")  # 가져온 기준을 뺐거나 처음부터 시작한 세션
    states = [older, newer, other_source, other_task, plain]
    assert started_from(states, "sess_a", "branding") == newer.session_id
    assert started_from(states, "sess_a", "ir_pitch") is None
