import pytest

from app.core.results import VersionReason
from app.core.state import SessionStatus
from app.harness.errors import GenerationFailed
from app.providers.mock import MockProvider
from app.main import create_app
from tests.acceptance.flow import BASE, generate, start
from tests.conftest import SAMPLE_TASK_DIR, SampleHarness, api_client

REFINE = {"request": "더 짧게", "section_order": None}


def _generated(harness):
    state = harness.start("집들이 선물용 향초")
    harness.generate(state)
    return state


def _refine_prompt(state) -> str:
    return next(t for t in reversed(state.trace) if t.stage == "refine").input["user"]


def test_refine_adds_refine_version_with_request_and_current_text(harness):
    state = _generated(harness)
    first_line = state.result.full_text.splitlines()[0]
    assert harness.refine(state, "가격 부분을 더 구체적으로", None) is True
    assert [v.reason for v in state.versions] == [VersionReason.FIRST, VersionReason.REFINE]
    prompt = _refine_prompt(state)
    assert "가격 부분을 더 구체적으로" in prompt
    assert first_line in prompt
    assert state.status is SessionStatus.COMPLETED
    assert state.result_stale is False


def test_refine_names_target_section(harness):
    state = _generated(harness)
    section = state.result.sections[0]
    assert harness.refine(state, "더 짧게", section.order) is True
    assert section.heading in _refine_prompt(state)


def test_refine_unknown_section_returns_false_and_keeps_session(harness):
    state = _generated(harness)
    before = state.model_dump()
    assert harness.refine(state, "더 짧게", 99) is False
    assert state.model_dump() == before


def test_refine_failure_marks_failed_and_keeps_versions():
    harness = SampleHarness(SAMPLE_TASK_DIR, MockProvider(fail_stages={"refine"}))
    state = _generated(harness)
    with pytest.raises(GenerationFailed):
        harness.refine(state, "더 짧게", None)
    assert len(state.versions) == 1
    assert state.status is SessionStatus.FAILED


def test_refine_turns_deep_questions_off(harness):
    state = _generated(harness)
    state.deep_questions = True
    harness.refine(state, "더 짧게", None)
    assert state.deep_questions is False


def test_refine_api_returns_new_version():
    client = api_client(create_app())
    sid = start(client, "product_planning")["session_id"]
    generate(client, sid)
    response = client.post(f"{BASE}/sessions/{sid}/refine", json=REFINE)
    assert response.status_code == 200
    assert response.json()["version"]["reason"] == "refine"
    assert response.json()["version"]["version"] == 2


def test_refine_api_errors():
    client = api_client(create_app())
    sid = start(client, "product_planning")["session_id"]
    assert client.post(f"{BASE}/sessions/{sid}/refine", json=REFINE).status_code == 404  # 결과 없음
    generate(client, sid)
    assert client.post(f"{BASE}/sessions/{sid}/refine", json={**REFINE, "request": "  "}).status_code == 422
    assert client.post(f"{BASE}/sessions/{sid}/refine", json={**REFINE, "request": "가" * 501}).status_code == 422
    assert client.post(f"{BASE}/sessions/{sid}/refine", json={**REFINE, "section_order": 99}).status_code == 404


def test_refine_api_generation_failure_is_502_and_failed():
    provider = MockProvider()
    client = api_client(create_app(provider=provider))
    sid = start(client, "product_planning")["session_id"]
    generate(client, sid)
    provider.fail_stages.add("refine")
    assert client.post(f"{BASE}/sessions/{sid}/refine", json=REFINE).status_code == 502
    assert client.get(f"{BASE}/sessions/{sid}").json()["status"] == "failed"
