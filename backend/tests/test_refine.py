import shutil

import pytest

from app.core.results import VersionReason
from app.core.results import section_text
from app.core.state import SessionStatus
from app.harness.errors import GenerationFailed, HarnessError
from app.providers.base import ProviderBusy
from app.providers.mock import MockProvider
from app.main import create_app
from tests.acceptance.flow import BASE, generate, start
from tests.conftest import SAMPLE_TASK_DIR, SampleHarness, api_client
from tests.test_parallel import PARALLEL_POLICY

REFINE = {"request": "더 짧게", "section_order": None}


def _generated(harness):
    state = harness.start("집들이 선물용 향초")
    harness.generate(state)
    return state


def _refine_prompt(state) -> str:
    return next(t for t in reversed(state.trace) if t.stage == "refine").input["user"]


def test_refine_adds_refine_version_with_request_and_current_text(harness):
    state = _generated(harness)
    first_line = state.result.sections[0].heading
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


def _result_block(prompt: str) -> str:
    return prompt.split("## 지금 결과", 1)[1].split("## 고쳐 달라는 요청", 1)[0]


def test_refine_sends_composed_visible_sections_as_result_text(harness):
    state = _generated(harness)
    state.result.full_text = "모델이 따로 쓴 복사본 문구"  # 섹션과 다른 full_text
    section = state.result.sections[0]
    harness.refine(state, "더 짧게", section.order)
    block = _result_block(_refine_prompt(state))
    assert section.heading in block
    assert section_text(section) in block
    assert "모델이 따로 쓴 복사본 문구" not in block


def test_refine_without_result_raises_harness_error_and_keeps_session(harness):
    state = harness.start("향초")
    before = state.model_dump()
    with pytest.raises(HarnessError):
        harness.refine(state, "더 짧게", None)
    assert state.model_dump() == before


def test_refine_from_failed_session_completes(harness):
    state = _generated(harness)
    state.status = SessionStatus.FAILED
    harness.refine(state, "더 짧게", None)
    assert state.status is SessionStatus.COMPLETED


def test_refine_clears_stale(harness):
    state = _generated(harness)
    state.result_stale = True
    harness.refine(state, "더 짧게", None)
    assert state.result_stale is False


def test_refine_carries_applied_evidence(harness):
    state = _generated(harness)
    assert harness.apply_evidence(state, "zipper_caution") is True
    harness.refine(state, "더 짧게", None)
    assert [e.source_id for e in state.result.evidence] == ["zipper_caution"]
    assert state.versions[-1].reason is VersionReason.REFINE


def test_refine_makes_one_call_even_with_parallel_generation(tmp_path):
    target = tmp_path / "sample_task"
    shutil.copytree(SAMPLE_TASK_DIR, target)
    with (target / "policy.yaml").open("a", encoding="utf-8") as f:
        f.write(PARALLEL_POLICY)
    provider = MockProvider()
    harness = SampleHarness(target, provider)
    state = _generated(harness)
    provider.calls.clear()
    harness.refine(state, "더 짧게", None)
    stages = [stage for _, stage in provider.calls]
    assert stages.count("refine") == 1
    assert "generate_part" not in stages and "generate" not in stages


def test_refine_api_busy_is_503_and_rolls_back():
    class BusyOnRefine(MockProvider):
        def complete(self, *, task_type, stage, prompt, response_model=None):
            if stage == "refine":
                raise ProviderBusy("자리 없음")
            return super().complete(task_type=task_type, stage=stage, prompt=prompt, response_model=response_model)

    client = api_client(create_app(provider=BusyOnRefine()))
    sid = start(client, "product_planning")["session_id"]
    generate(client, sid)
    assert client.post(f"{BASE}/sessions/{sid}/refine", json=REFINE).status_code == 503
    view = client.get(f"{BASE}/sessions/{sid}").json()
    assert view["status"] == "completed"
    assert client.get(f"{BASE}/sessions/{sid}/result").json()["version"]["version"] == 1
