import pytest

from app.api.views import build_summary, question_help, session_error, to_result_view, to_session_summary, to_task_form, to_task_summary
from app.core.messages import GENERATION_FAILED_MESSAGE
from app.core.state import Assumption, InfoItem, InfoSource, SessionState, SessionStatus
from app.harness.guide import TaskGuide
from app.harness.policy import FieldKind, FieldPolicy, TaskPolicy
from app.harness.registry import HarnessRegistry
from app.providers.mock import MockProvider


def _fields() -> list[FieldPolicy]:
    return [
        FieldPolicy(name="a", label="가", kind=FieldKind.MUST_CONFIRM, question="?"),
        FieldPolicy(name="b", label="나", kind=FieldKind.MUST_CONFIRM, question="?"),
        FieldPolicy(name="c", label="다", kind=FieldKind.MUST_CONFIRM, question="?"),
    ]


def test_build_summary_orders_by_policy_and_marks_assumptions():
    facts = {"c": InfoItem(value="사실", source=InfoSource.USER_FREE_TEXT)}
    assumptions = {"a": Assumption(value="가정", source=InfoSource.AI_ASSUMPTION, confidence=0.5)}

    items = build_summary(_fields(), facts, assumptions, frozenset())

    assert [(i.field, i.label, i.value, i.is_assumption) for i in items] == [
        ("a", "가", "가정", True),
        ("c", "다", "사실", False),
    ]


def test_build_summary_prefers_fact_over_assumption():
    facts = {"a": InfoItem(value="사실", source=InfoSource.USER_FREE_TEXT)}
    assumptions = {"a": Assumption(value="가정", source=InfoSource.AI_ASSUMPTION)}

    [item] = build_summary(_fields(), facts, assumptions, frozenset())

    assert (item.value, item.is_assumption) == ("사실", False)


def test_to_result_view_requires_result():
    with pytest.raises(ValueError):
        to_result_view(SessionState(task_type="t"), _fields(), [])


@pytest.mark.parametrize("status", list(SessionStatus))
def test_session_error_is_derived_from_status(status):
    expected = GENERATION_FAILED_MESSAGE if status is SessionStatus.FAILED else None
    assert session_error(status) == expected


def test_task_views_take_only_the_policy():
    policy = TaskPolicy(
        task_type="t", title="제목", description="설명", heading="하고 싶어요", deliverable="기획서", fields=_fields()
    )
    guide = TaskGuide(summary="소개", when=["언제"], receive=["결과"], effort="5분", prepare=["준비"])
    assert to_task_summary(policy, 2, guide).model_dump() == {
        "task_type": "t",
        "title": "제목",
        "description": "설명",
        "heading": "하고 싶어요",
        "deliverable": "기획서",
        "evidence_sources": 2,
        "image": False,
        "guide": {"summary": "소개", "when": ["언제"], "receive": ["결과"], "effort": "5분", "prepare": ["준비"]},
    }
    form = to_task_form(policy)
    assert [m.question_cap for m in form.modes] == [3, 5, 10]
    assert [f.label for f in form.fields] == ["가", "나", "다"]


def test_session_summary_takes_only_the_task_title():
    summary = to_session_summary(SessionState(task_type="t", raw_input="향초"), "상품기획")
    assert (summary.title, summary.raw_input, summary.latest_version, summary.saved_versions) == ("상품기획", "향초", None, [])


@pytest.fixture(scope="module")
def registry():
    return HarnessRegistry(MockProvider())


def test_question_help_comes_from_policy(registry):
    harness = registry.get("ir_pitch")
    state = harness.start("반려동물 간식 구독")  # 첫 질문이 걸린다(Mock)
    field = harness.policy.field(state.pending_question.field)
    assert question_help(harness.policy.fields, field.name).why == field.help.why


def test_question_help_none_without_question(registry):
    assert question_help(registry.get("ir_pitch").policy.fields, None) is None


def test_question_help_none_for_removed_field(registry):
    assert question_help(registry.get("ir_pitch").policy.fields, "no_such_field") is None
