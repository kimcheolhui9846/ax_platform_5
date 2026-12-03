"""결과 이미지: 생성·고쳐 쓰기는 이미지를 그리지 않는다. image_generation을 켠 과제만 요청형으로 만들 수 있고, 결과에 넣으면 이미지 블록이 붙는다."""
import pytest

from app.core.assets import InMemoryAssetStore
from app.core.media import MediaJob
from app.core.results import CardType, ImageBlock, ResultSection, TextBlock, image_target, section_text
from app.harness.errors import HarnessError
from app.main import create_app
from app.providers.image import MockImageProvider
from app.providers.mock import MockProvider
from tests.conftest import SAMPLE_TASK_DIR, SampleHarness


def make_harness(images: MockImageProvider, assets: InMemoryAssetStore, on: bool = True) -> SampleHarness:
    harness = SampleHarness(SAMPLE_TASK_DIR, MockProvider(), images=images, assets=assets)
    harness.policy.image_generation = on
    return harness


def section(order: int, kind: CardType) -> ResultSection:
    return ResultSection(order=order, heading=f"h{order}", kind=kind, blocks=[TextBlock(text="t")])


def test_image_target_is_the_first_section():
    assert image_target([section(2, CardType.SUGGESTION), section(1, CardType.DIAGNOSIS)]).order == 1
    assert image_target([section(1, CardType.ACTION)]).order == 1
    assert image_target([]) is None


def test_generate_and_refine_draw_no_image():
    images = MockImageProvider()
    harness = make_harness(images, InMemoryAssetStore())
    state = harness.start("향초")

    harness.generate(state)
    harness.refine(state, "더 짧게", None)

    assert images.calls == []
    assert all(b.type == "text" for s in state.result.sections for b in s.blocks)
    assert not any(t.stage == "image" for t in state.trace)


def test_image_prompt_keeps_session_values_out_of_the_system_part():
    harness = make_harness(MockImageProvider(), InMemoryAssetStore())
    state = harness.start("아주 특별한 향초")
    harness.generate(state)
    target = image_target(state.result.sections)

    prompt, redactions = harness.image_prompt(state, state.versions[-1], None)

    assert "아주 특별한 향초" in prompt.user and "아주 특별한 향초" not in prompt.system
    assert target.heading in prompt.user
    assert isinstance(redactions, dict)


def test_image_prompt_uses_the_chosen_section_and_rejects_a_missing_one():
    harness = make_harness(MockImageProvider(), InMemoryAssetStore())
    state = harness.start("향초")
    harness.generate(state)
    last = max(state.result.sections, key=lambda s: s.order)

    prompt, _ = harness.image_prompt(state, state.versions[-1], last.order)

    assert last.heading in prompt.user
    with pytest.raises(HarnessError):
        harness.image_prompt(state, state.versions[-1], 99)


def test_image_prompt_is_refused_when_the_task_turns_images_off():
    harness = make_harness(MockImageProvider(), InMemoryAssetStore(), on=False)
    state = harness.start("향초")
    harness.generate(state)
    with pytest.raises(HarnessError):
        harness.image_prompt(state, state.versions[-1], None)


def done_job(asset_id: str, section_order: int | None = None) -> MediaJob:
    return MediaJob(version=1, status="done", asset_id=asset_id, section_order=section_order)


def test_insert_image_adds_a_media_version_with_one_image_block():
    harness = make_harness(MockImageProvider(), InMemoryAssetStore())
    state = harness.start("향초")
    harness.generate(state)
    job = done_job("asset_x")
    state.media_jobs.append(job)

    harness.insert_image(state, job)

    assert [v.reason.value for v in state.versions] == ["first", "media"]
    assert job.inserted_version == 2
    target = image_target(state.result.sections)
    blocks = [(s.order, b) for s in state.result.sections for b in s.blocks if b.type == "image"]
    [(order, block)] = blocks
    assert order == target.order
    assert isinstance(block, ImageBlock) and block.origin == "ai_generated" and block.asset_id == "asset_x"
    assert block.alt == f"{target.heading} 참고 이미지"
    assert block.asset_id not in state.result.full_text  # 완성본 글에는 이미지가 없다


def test_insert_image_falls_back_to_the_first_section_when_the_section_is_gone():
    harness = make_harness(MockImageProvider(), InMemoryAssetStore())
    state = harness.start("향초")
    harness.generate(state)
    job = done_job("asset_x", section_order=99)

    harness.insert_image(state, job)

    [(order, _)] = [(s.order, b) for s in state.result.sections for b in s.blocks if b.type == "image"]
    assert order == image_target(state.result.sections).order


def test_editing_text_keeps_the_inserted_image():
    harness = make_harness(MockImageProvider(), InMemoryAssetStore())
    state = harness.start("향초")
    harness.generate(state)
    harness.insert_image(state, done_job("asset_x"))
    target = image_target(state.result.sections)

    harness.edit_section(state, target.order, "고친 글")

    edited = next(s for s in state.result.sections if s.order == target.order)
    assert section_text(edited) == "고친 글"
    assert [b.type for b in edited.blocks] == ["text", "image"]


def test_every_task_allows_image_jobs():
    app = create_app(provider=MockProvider())
    policies = {h.task_type: h.policy.image_generation for h in app.state.registry.all()}
    assert policies == {
        "business_plan": True,
        "product_planning": True,
        "branding": True,
        "marketing_content": True,
        "ir_pitch": True,
    }
