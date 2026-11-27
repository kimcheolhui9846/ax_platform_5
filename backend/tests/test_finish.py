import pytest

from app.core.state import SessionStatus
from app.harness.errors import HarnessError
from app.harness.finish import is_finished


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
