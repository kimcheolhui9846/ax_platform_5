"""모든 과제가 공유하는 하네스 파이프라인.

단계 하나 = 메서드 하나다. 과제 하네스(tasks/<task>/harness.py)는 바꾸고 싶은
단계만 오버라이드한다. 모든 LLM 호출은 _call()을 거쳐 trace에 남는다.
"""
import logging
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from collections.abc import Callable, Iterator, Mapping, Sequence
from contextlib import contextmanager
from datetime import datetime
from pathlib import Path
from typing import Any, ClassVar, TypeVar

from pydantic import BaseModel

from app.core.assets import AssetStore, InMemoryAssetStore
from app.core.messages import (
    EVIDENCE_NO_RECORD_MESSAGE,
    IMAGE_FAILED_MESSAGE,
    PROMPT_LEAK_MESSAGE,
    RESULT_NOT_READY_MESSAGE,
    private_unknown_message,
)
from app.core.results import (
    GenerationResult,
    ImageBlock,
    ImageOrigin,
    ResultAssumption,
    TaskResult,
    ValidationIssue,
    ValidationReport,
    VersionReason,
    carry_evidence,
    compose_full_text,
    image_target,
    section_text,
    sections_from_cards,
    utcnow,
    with_evidence,
    with_image,
    with_section_text,
)
from app.core.state import (
    Answer,
    AnswerType,
    AskedQuestion,
    Assumption,
    CarriedContext,
    CoachingMode,
    HarnessProfile,
    InfoItem,
    InfoSource,
    PartCache,
    Question,
    QuestionOption,
    ResultVersion,
    SessionState,
    SessionStatus,
    TraceEntry,
)
from app.harness.errors import GenerationFailed, HarnessError, PromptLeakError
from app.harness.evidence import EvidenceSource, evidence_record, load_evidence
from app.harness.guide import load_guide
from app.harness.parallel import PartResult, check_parts, merge_parts, part_models, prompt_key
from app.harness.policy import FieldKind, FieldPolicy, load_policy
from app.harness.privacy import NOTICE_VERSION, mask_values, masked_state, outbound_prompt, private_names, private_values, redact
from app.harness.prompting import PromptRenderer
from app.harness.stage_models import Diagnosis, GeneratedQuestion, LLMReview, ProposedValues
from app.harness.untrusted import leaked_lines, output_texts
from app.harness.validation import COMMON_VALIDATORS, Validator, collect_issues
from app.providers.base import LLMProvider, Prompt, ProviderBusy, ProviderError, ProviderOutputError
from app.providers.image import ImageProvider, MockImageProvider

logger = logging.getLogger(__name__)

M = TypeVar("M", bound=BaseModel)


def _options(labels: list[str]) -> list[QuestionOption]:
    return [QuestionOption(id=f"o{i}", label=label) for i, label in enumerate(labels, start=1)]


def answer_to_fact(question: Question, answer: Answer) -> tuple[str, InfoSource]:
    """[코드·순수] 값을 담은 답변(선택·직접 입력)을 (값, 출처)로 바꾼다. 잘못된 입력은 HarnessError."""
    match answer.answer_type:
        case AnswerType.OPTION:
            return _option_value(question, answer.option_ids), InfoSource.USER_SELECTED_AI_OPTION
        case AnswerType.FREE_TEXT:
            return _free_text(answer.value), InfoSource.USER_FREE_TEXT
        case _:
            raise HarnessError("선택지나 직접 입력으로만 값을 답할 수 있습니다.")


def _option_value(question: Question, option_ids: list[str]) -> str:
    if not option_ids:
        raise HarnessError("선택한 선택지가 없습니다.")
    if len(option_ids) > 1 and not question.multi_select:
        raise HarnessError("이 질문은 하나만 고를 수 있습니다.")
    labels = {o.id: o.label for o in question.options}
    unknown = [i for i in option_ids if i not in labels]
    if unknown:
        raise HarnessError(f"없는 선택지입니다: {', '.join(unknown)}")
    return ", ".join(labels[i] for i in option_ids)


def _free_text(value: str | None) -> str:
    text = (value or "").strip()
    if not text:
        raise HarnessError("직접 입력한 내용이 비어 있습니다.")
    return text


def to_generation_result(parsed: TaskResult) -> GenerationResult:
    """[코드·순수] LLM이 만든 TaskResult를 세션에 저장할 GenerationResult로 바꾼다."""
    return GenerationResult(
        sections=sections_from_cards(parsed.cards),
        assumptions=parsed.assumptions,
        full_text=parsed.full_text,
        content=parsed.content.model_dump(mode="json"),
    )


SESSION_ASSUMPTION_REASON = "대화 중 AI가 보완한 값"
IMAGE_CAPTION = "AI가 만든 참고 이미지예요. 실제 결과물과 다를 수 있어요."  # 결과 이미지 설명(AI 생성임을 밝힌다)


def merge_assumptions(
    llm: list[ResultAssumption],
    session: Mapping[str, Assumption],
    labels: Mapping[str, str],
) -> list[ResultAssumption]:
    """[코드·순수] 결과의 가정 목록에 세션 가정을 코드로 합친다. LLM이 다시 적어 주길 믿지 않는다.

    LLM이 field에 라벨을 적었으면 내부 이름으로 바꾼다. 결과에 없는 세션 가정은 값·이유와 함께 덧붙인다.
    """
    name_of = {label: name for name, label in labels.items()}
    merged = [
        a if a.field in labels else a.model_copy(update={"field": name_of.get(a.field, a.field)})
        for a in llm
    ]
    present = {a.field for a in merged}
    merged.extend(
        ResultAssumption(
            field=name,
            value=item.value,
            reason=item.reason or SESSION_ASSUMPTION_REASON,
            requires_confirmation=item.requires_confirmation,
        )
        for name, item in session.items()
        if name not in present
    )
    return merged


def _validation_trace(report: ValidationReport) -> TraceEntry:
    """[코드·순수] 검증 결과 요약 기록. LLM 검토 호출 기록과 kind로 구분한다."""
    issues = [{**i.model_dump(), "message": redact(i.message)[0]} for i in report.issues]
    return TraceEntry(stage="validate", output={"kind": "summary", "issues": issues})


def reply_fact(question: Question, answer: Answer) -> tuple[str, InfoSource] | None:
    """[코드·순수] 값을 정하는 답이면 (값, 출처), '다른 예시 보기'·'아직 모르겠어요'(건너뛰기)면 None. 잘못된 입력은 HarnessError."""
    if answer.answer_type in (AnswerType.EASIER, AnswerType.SKIP):
        return None
    return answer_to_fact(question, answer)


def _values(items: Mapping[str, InfoItem]) -> dict[str, str]:
    return {name: item.value for name, item in items.items()}


def apply_supplements(current: Mapping[str, InfoItem], values: Mapping[str, str | None]) -> dict[str, InfoItem]:
    """[코드·순수] 보완 정보에 입력을 반영한 새 사전. 앞뒤 공백을 지우고, 빈 값·None이면 그 항목을 지운다."""
    merged = dict(current)
    for name, value in values.items():
        text = (value or "").strip()
        if not text:
            merged.pop(name, None)
        elif name not in merged or merged[name].value != text:
            merged[name] = InfoItem(value=text, source=InfoSource.USER_SUPPLEMENT)
    return merged


def supplements_changed(current: Mapping[str, InfoItem], latest: ResultVersion | None) -> bool:
    """[코드·순수] 보완 정보가 마지막 결과 버전에 반영된 것과 다른지(결과가 없으면 입력이 있는지)."""
    if latest is None:
        return bool(current)
    return _values(current) != _values(latest.supplements)


def answers_changed(state: SessionState, latest: ResultVersion) -> bool:
    """[코드·순수] 답(사실·가정·미정)이 마지막 결과 버전에 반영된 것과 다른지."""
    return not (
        _values(state.facts) == _values(latest.facts)
        and _values(state.assumptions) == _values(latest.assumptions)
        and list(state.unknowns) == latest.unknowns
    )


def privacy_changed(private: frozenset[str], latest: ResultVersion) -> bool:
    """[코드·순수] 비공개 이름이 마지막 결과 버전을 만들 때와 다른지. 기록이 없는 옛 버전은 다르다고 보지 않는다."""
    return latest.private is not None and sorted(private) != latest.private


def generate_reason(state: SessionState) -> VersionReason:
    """[코드·순수] 이번 생성의 버전 이유. 답은 그대로이고 보완 정보만 바뀌었으면 보완 반영이다."""
    if not state.versions:
        return VersionReason.FIRST
    latest = state.versions[-1]
    if not answers_changed(state, latest) and supplements_changed(state.supplements, latest):
        return VersionReason.SUPPLEMENT
    return VersionReason.REGENERATE


def new_version(
    state: SessionState,
    result: GenerationResult,
    report: ValidationReport,
    private: frozenset[str],
    reason: VersionReason,
) -> ResultVersion:
    """[코드·순수] 방금 만든 결과의 버전 기록. 그때의 사실·가정·미정·보완 정보를 복사해 함께 남긴다."""
    return ResultVersion.snapshot(
        len(state.versions) + 1,
        reason,
        result,
        report,
        state.facts,
        state.assumptions,
        state.unknowns,
        state.supplements,
        private,
    )


def find_version(versions: Sequence[ResultVersion], number: int) -> ResultVersion | None:
    """[코드·순수] 번호로 버전을 찾는다. 없으면 None."""
    return next((v for v in versions if v.version == number), None)


def counted_fields(records: Sequence[AskedQuestion]) -> set[str]:
    """[코드·순수] 질문 상한에 센 필드: 기본 질문(level 0)에 한 번이라도 답한 필드.

    사다리 재질문(level ≥ 1)과 지금 걸려 있는 질문은 세지 않는다. '원래 예시 보기'로 같은 기본 질문을
    다시 받아도 필드 하나로 센다.
    """
    return {r.question.field for r in records if r.question.level == 0 and r.answer_type is not None}


def unresolved_fields(
    fields: Sequence[FieldPolicy], facts: Mapping[str, InfoItem], unknowns: Sequence[str]
) -> list[FieldPolicy]:
    """[코드·순수] 아직 물을 필드(정책 순서): 기본값 필드가 아니고, 값도 미정 표시도 없는 필드."""
    return [
        f
        for f in fields
        if f.kind is not FieldKind.DEFAULT and f.name not in facts and f.name not in unknowns
    ]


def question_status(pending: Question | None, result_stale: bool) -> SessionStatus:
    """[코드·순수] 질문 단계의 상태. 걸린 질문이 있으면 CLARIFYING, 없으면 결과가 낡았는지에 따라 REVISING/CONFIRMING."""
    if pending is not None:
        return SessionStatus.CLARIFYING
    return SessionStatus.REVISING if result_stale else SessionStatus.CONFIRMING


def _settle_status(state: SessionState) -> None:
    """질문 흐름이 상태를 정하는 곳은 여기 한 곳이다(FAILED·COMPLETED도 여기서 벗어난다)."""
    state.status = question_status(state.pending_question, state.result_stale)


def _elapsed_ms(started: float) -> int:
    """[코드] time.perf_counter()로 잰 시작 시각부터 지금까지(밀리초)."""
    return round((time.perf_counter() - started) * 1000)


_KEPT_ON_ROLLBACK = frozenset({"trace", "generation_parts"})


@contextmanager
def _atomic(state: SessionState) -> Iterator[None]:
    """블록이 예외로 끝나면 state를 시작 때로 되돌린다. 실패 기록(trace)과 병렬 생성의 끝난 조각만 남긴다."""
    snapshot = state.model_copy(deep=True)
    try:
        yield
    except Exception:
        for name in SessionState.model_fields:
            if name not in _KEPT_ON_ROLLBACK:
                setattr(state, name, getattr(snapshot, name))
        raise


def _mark_answered(record: AskedQuestion, answer_type: AnswerType, value: str | None) -> None:
    record.answer_type = answer_type
    record.value = value
    record.answered_at = utcnow()


def _supersede_others(records: list[AskedQuestion], current: AskedQuestion) -> None:
    """current가 필드 값을 정했다. 같은 필드의 다른 답한 기록은 지난 것으로 표시한다."""
    for record in records:
        if record is not current and record.question.field == current.question.field and record.answer_type:
            record.superseded = True
    current.superseded = False


class BaseHarness:
    content_model: ClassVar[type[BaseModel]]
    validators: ClassVar[list[Validator]] = []

    def __init__(
        self,
        task_dir: Path,
        provider: LLMProvider,
        images: ImageProvider | None = None,
        assets: AssetStore | None = None,
    ) -> None:
        self.task_dir = task_dir
        self.policy = load_policy(task_dir / "policy.yaml")
        self.evidence = load_evidence(task_dir / "evidence.yaml")  # 샘플 근거 자료(없으면 빈 목록)
        self.guide = load_guide(task_dir / "guide.yaml")  # 과제 소개(모든 과제에 있다)
        self.provider = provider
        self.images = images or MockImageProvider()  # 앱은 등록부가 넘긴다. 없으면 이 하네스만의 Mock·메모리
        self.assets = assets or InMemoryAssetStore()
        self.prompts = PromptRenderer(task_dir / "prompts")
        self.result_model = TaskResult[self.content_model]
        parallel = self.policy.parallel_generation
        if parallel is not None:
            check_parts(parallel, self.content_model)
        self.part_models = {} if parallel is None else part_models(parallel, self.content_model)

    @property
    def task_type(self) -> str:
        return self.policy.task_type

    # ── 세션 시작 ──────────────────────────────────────────────

    def start(
        self,
        raw_input: str,
        mode: CoachingMode = CoachingMode.STANDARD,
        profile: HarnessProfile | None = None,
        owner_id: str = "",
        context: CarriedContext | None = None,
        notice_acknowledged_at: datetime | None = None,
    ) -> SessionState:
        state = SessionState(
            task_type=self.task_type,
            mode=mode,
            raw_input=raw_input,
            profile=profile or HarnessProfile(),
            owner_id=owner_id,
            context=context,
            notice_version=NOTICE_VERSION,
            notice_acknowledged_at=notice_acknowledged_at,
        )
        self.apply_defaults(state)
        self.apply_context(state)
        self.diagnose(state)
        self.advance(state)
        return state

    def apply_defaults(self, state: SessionState) -> None:
        """[코드] kind=default 필드는 묻지 않고 기본값을 넣는다. 이미 값이 있는 필드는 건드리지 않는다."""
        for f in self.policy.fields:
            if f.kind is FieldKind.DEFAULT and f.default is not None and f.name not in state.facts:
                state.facts[f.name] = InfoItem(value=f.default, source=InfoSource.DEFAULT)

    def apply_context(self, state: SessionState) -> None:
        """[코드] 이전 과제에서 가져온 값을 사실로 넣는다(출처 previous_task). 그 필드는 묻지 않는다.

        진단 전에 넣으므로 처음 입력 필드(raw_input_field)도 가져온 값이 이긴다. 새 요청 글은 처음 입력
        (state.raw_input)으로 프롬프트에 남는다. 이전 작업에서 비공개였던 값은 이 세션에서도 비공개로 둔다.
        """
        if state.context is None:
            return
        for item in state.context.items:
            state.facts[item.field] = InfoItem(value=item.value, source=InfoSource.PREVIOUS_TASK)
            if item.private:
                self._set_private(state, item.field, True)

    def diagnose(self, state: SessionState) -> None:
        """[LLM] 처음 입력에서 항목을 뽑는다. 뽑은 값은 확인 전이므로 가정으로만 둔다."""
        self.fill_raw_input(state)
        diagnosis = self._call(state, "diagnose", Diagnosis)
        known = set(self.policy.labels)
        for item in diagnosis.extracted:
            if item.field in known and item.field not in state.facts:
                state.assumptions[item.field] = Assumption(
                    value=item.value,
                    source=InfoSource.AI_ASSUMPTION,
                    confidence=0.5,
                    reason="처음 입력에서 추출",
                )

    def fill_raw_input(self, state: SessionState) -> None:
        """[코드] 처음 입력 필드(raw_input_field)가 비어 있으면 요청 글을 사실로 넣는다(출처 user_free_text).

        이미 값이 있으면(이전 과제에서 가져온 값) 덮지 않는다. 진단과 가져온 내용 빼기가 같이 쓴다.
        """
        target = self.policy.raw_input_field
        if target and target not in state.facts and state.raw_input.strip():
            state.facts[target] = InfoItem(value=state.raw_input.strip(), source=InfoSource.USER_FREE_TEXT)

    # ── 질문 ──────────────────────────────────────────────────

    def advance(self, state: SessionState) -> None:
        """준비도를 갱신하고 다음 질문을 정한다. 답하지 않은 이전 질문은 버린다."""
        self._drop_unanswered(state)
        state.readiness = self.readiness(state)
        question = self.select_question(state)
        if question is not None:
            self._pose(state, question)
        _settle_status(state)

    def resume(self, state: SessionState) -> None:
        """결과를 만든 뒤에도 질문을 이어 간다. 결과는 언제든 만들 수 있고, 일찍 만들었다고 질문이 끝나지 않는다.

        이미 걸린 질문이 있으면 그 질문으로 돌아간다(실패한 생성 뒤 FAILED였다면 CLARIFYING이 된다).
        걸린 질문이 없을 때만 평소 규칙(select_question)으로 다음 질문을 고른다. 고를 질문이 없으면
        (상한·종료 조건) 세션을 그대로 둔다. 결과는 stale로 만들지 않는다. 새 답이 _set_fact로 표시한다.
        """
        if state.pending_question is not None:
            _settle_status(state)
            return
        with _atomic(state):
            question = self.select_question(state)
            if question is not None:
                self._pose(state, question)
                _settle_status(state)

    def deepen(self, state: SessionState) -> None:
        """'질문 더 받기'. 준비도 기준을 넘어 가장 큰 상한까지 아직 묻지 않은 필드를 묻는다.

        걸린 질문이 있으면 더 받기만 켜고 그 질문으로 돌아간다. 고를 질문이 없으면 세션을 그대로 둔다(켜지도 않는다).
        결과는 stale로 만들지 않는다(새 답이 _set_fact로 표시한다).
        """
        was_deep = state.deep_questions
        with _atomic(state):
            state.deep_questions = True
            if state.pending_question is None:
                question = self.select_question(state)
                if question is None:
                    state.deep_questions = was_deep  # 세션을 그대로 둔다
                    return
                self._pose(state, question)
            _settle_status(state)

    @staticmethod
    def _pose(state: SessionState, question: Question) -> None:
        """질문을 화면에 건다(질문을 거는 곳은 여기 한 곳). 상태는 호출한 쪽이 _settle_status로 정한다."""
        state.pending_question = question
        state.asked_questions.append(AskedQuestion(question=question))

    def select_question(self, state: SessionState) -> Question | None:
        """[코드] '다른 예시 보기' 중인 필드가 먼저, 그다음 policy 순서대로 미충족 필드."""
        if state.easier_levels:
            name, level = next(iter(state.easier_levels.items()))
            return self.make_easier_question(state, self.policy.field(name), level)
        if self.should_stop(state):
            return None
        remaining = self.remaining_fields(state)
        return self.base_question(state, remaining[0]) if remaining else None

    def remaining_fields(self, state: SessionState) -> list[FieldPolicy]:
        return unresolved_fields(self.policy.fields, state.facts, state.unknowns)

    def base_question(self, state: SessionState, field: FieldPolicy) -> Question:
        options = _options(field.options)
        assumed = state.assumptions.get(field.name)
        if assumed is not None:
            options.insert(0, QuestionOption(id="assumed", label=assumed.value, ai_suggested=True))
        return Question(
            field=field.name, text=field.question, options=options, multi_select=field.multi_select
        )

    def make_easier_question(self, state: SessionState, field: FieldPolicy, level: int) -> Question:
        """'다른 예시 보기' 사다리: policy 사다리 → LLM 쉬운 질문 → AI 후보 제안 순으로 내려간다."""
        if level >= self.policy.max_easier_level:
            return self.propose_value(state, field, level)
        if level <= len(field.easier_questions):
            step = field.easier_questions[level - 1]
            return Question(
                field=field.name,
                text=step.question,
                options=_options(step.options),
                multi_select=step.multi_select,
                level=level,
            )
        generated = self._call(
            state,
            "easier_question",
            GeneratedQuestion,
            field=field,
            level=level,
            previous=self._asked_texts(state, field.name),
        )
        return Question(
            field=field.name,
            text=generated.text,
            options=_options(generated.options),
            multi_select=field.multi_select,
            level=level,
        )

    def propose_value(self, state: SessionState, field: FieldPolicy, level: int) -> Question:
        """[LLM] 사다리 바닥. 맥락으로 후보를 추정해 고르거나 고치게 한다."""
        proposed = self._call(
            state,
            "propose_value",
            ProposedValues,
            field=field,
            level=level,
            previous=self._proposed_labels(state, field.name),
        )
        options = [
            QuestionOption(id=f"p{level}_{i}", label=label, ai_suggested=True)
            for i, label in enumerate(proposed.candidates, start=1)
        ]
        return Question(
            field=field.name,
            text=proposed.text,
            options=options,
            multi_select=field.multi_select,
            level=level,
            is_ai_proposal=True,
        )

    def show_original(self, state: SessionState) -> None:
        """'원래 예시 보기'. 사다리에 있는 필드를 기본 질문(level 0)으로 되돌린다. LLM을 부르지 않는다.

        사다리 단계를 지우므로 다시 '다른 예시 보기'를 누르면 첫 단계부터 내려간다.
        """
        question = state.pending_question
        if question is None or question.level == 0:
            raise HarnessError("기본 질문으로 돌아갈 사다리 질문이 없습니다.")
        field = self.policy.field(question.field)
        with _atomic(state):
            self._drop_unanswered(state)
            state.easier_levels.pop(field.name, None)
            self._pose(state, self.base_question(state, field))
            _settle_status(state)

    # ── 답변 ──────────────────────────────────────────────────

    def apply_answer(self, state: SessionState, answer: Answer, private: bool | None = None) -> None:
        question = state.pending_question
        if question is None or question.question_id != answer.question_id:
            raise HarnessError("지금 답할 수 있는 질문이 아닙니다.")
        record = self._asked_record(state, question.question_id)
        fact = reply_fact(question, answer)
        with _atomic(state):
            self._apply_reply(state, question, answer.answer_type, fact)
            if private is not None:
                self._set_private(state, question.field, private)
                self._restale(state)
            _mark_answered(record, answer.answer_type, fact[0] if fact else None)
            if fact is not None:
                _supersede_others(state.asked_questions, record)
            self.advance(state)

    def revise_answer(self, state: SessionState, answer: Answer, private: bool | None = None) -> None:
        """이전 답변 수정(IV-08). 결과가 이미 있으면 재생성이 필요하다고 표시한다."""
        record = state.find_asked(answer.question_id)
        if record is None or record.answer_type is None:
            raise HarnessError("수정할 수 있는 답변이 아닙니다.")
        field = record.question.field
        value, source = answer_to_fact(record.question, answer)
        with _atomic(state):
            self._set_fact(state, field, value, source)
            if private is not None:
                self._set_private(state, field, private)
                self._restale(state)
            _mark_answered(record, answer.answer_type, value)
            _supersede_others(state.asked_questions, record)
            pending = state.pending_question
            if pending is not None and pending.field != field:
                # 다른 필드 질문이 이미 화면에 있으면 그대로 둔다(LLM 재호출·question_id 변경 없음).
                # 다만 수정으로 이제 멈출 때가 됐고 그 질문이 기본 질문이면 내리고 질문을 끝낸다.
                # 사다리 질문(level ≥ 1)은 사용자가 답하는 중이고 다시 만들려면 호출이 들므로 둔다.
                state.readiness = self.readiness(state)
                if pending.level == 0 and self.should_stop(state):
                    self.advance(state)
                else:
                    _settle_status(state)  # 질문이 걸려 있으므로 CLARIFYING(실패한 생성 뒤의 FAILED도 벗어난다)
            else:
                self.advance(state)

    def _apply_reply(
        self,
        state: SessionState,
        question: Question,
        answer_type: AnswerType,
        fact: tuple[str, InfoSource] | None,
    ) -> None:
        """답변 종류에 맞게 state를 바꾼다. 값은 reply_fact가 미리 계산해 둔다."""
        name = question.field
        if fact is not None:
            self._set_fact(state, name, *fact)
        elif answer_type is AnswerType.EASIER:
            state.easier_levels[name] = question.level + 1
        else:
            state.easier_levels.pop(name, None)
            if name not in state.unknowns:
                state.unknowns.append(name)

    @staticmethod
    def _asked_record(state: SessionState, question_id: str) -> AskedQuestion:
        record = state.find_asked(question_id)
        if record is None:
            raise HarnessError("질문 기록을 찾을 수 없습니다.")
        return record

    # ── 준비도·종료 ───────────────────────────────────────────

    def readiness(self, state: SessionState) -> float:
        """[코드] 채워진 필드 가중치 비율. 사실 1.0, AI 가정 0.5, 미확인 0."""
        total = sum(f.weight for f in self.policy.fields)
        score = sum(
            f.weight
            * (1.0 if f.name in state.facts else 0.5 if f.name in state.assumptions else 0.0)
            for f in self.policy.fields
        )
        return round(score / total, 3) if total else 0.0

    def question_cap(self, state: SessionState) -> int:
        """모드 상한. '질문 더 받기' 중이면 가장 큰 상한이다."""
        caps = self.policy.question_caps
        return max(caps.values()) if state.deep_questions else caps[state.mode]

    def asked_count(self, state: SessionState) -> int:
        """질문 상한에 세는 수(counted_fields 참고)."""
        return len(counted_fields(state.asked_questions))

    def should_stop(self, state: SessionState) -> bool:
        if self.asked_count(state) >= self.question_cap(state):
            return True
        if state.deep_questions:  # 더 받기 중에는 준비도로 멈추지 않는다
            return False
        musts = [f.name for f in self.policy.fields if f.kind is FieldKind.MUST_CONFIRM]
        return (
            all(name in state.facts for name in musts)
            and state.readiness >= self.policy.readiness_threshold
        )

    def questions_left(self, state: SessionState) -> int:
        """앞으로 더 물을 수 있는 기본 질문 수(흐름 패널의 '예정' 개수). 멈출 때가 됐으면 0이다."""
        if self.should_stop(state):
            return 0
        return max(self.question_cap(state) - self.asked_count(state), 0)

    # ── 생성·검증 ─────────────────────────────────────────────

    def generate(self, state: SessionState) -> None:
        """[LLM] 현재 정보로 결과를 만든다. 언제든 부를 수 있다(설계서 원칙 8)."""
        self._produce(state, generate_reason(state), lambda: self._draft(state))

    def _draft(self, state: SessionState) -> GenerationResult:
        """[LLM] 생성 단계의 초안. 정책에 parallel_generation이 있으면 조각으로 나눠 동시에 부른다."""
        if self.policy.parallel_generation is not None:
            return self._generate_parts(state)
        return to_generation_result(self._call_retrying_bad_output(state, "generate", self.result_model))

    def refine(self, state: SessionState, request: str, section_order: int | None) -> bool:
        """[LLM] 고쳐 달라고 말하기: 지금 결과 글과 요청 글로 결과를 다시 쓴 새 버전(refine).

        지금 세션의 기준(사실·가정·미정·보완 정보)으로 만드는 새 생성이라 원자성·실패·이미지·검증 규칙이 generate와 같다.
        섹션을 고르면 그 섹션만 고치라고 지시한다. 병렬 생성 정책과 상관없이 한 번 부른다.
        결과가 없으면 HarnessError(세션 그대로). 고른 섹션이 없으면 False(세션 그대로). 빈 요청이면 HarnessError.

        AI에 보내는 '지금 결과'는 사용자가 보는 섹션들을 이어 붙인 글(compose_full_text)이다. 문구 직접 고치기도
        반영되고, 모델이 따로 쓴 복사본(full_text)과 다를 수 있어 그것은 쓰지 않는다. 사용자가 섹션에 직접 도로 쓴
        비공개 값이 새지 않게, 보내기 전에 그 글에서 지금 비공개인 값을 가린다(private_values·mask_values). 프롬프트는
        그 위에 outbound_prompt의 개인정보 가림을 거친다. (validate·image 단계는 방금 AI가 만든 글만 보므로 해당 없다.)
        """
        current = state.result
        if current is None:
            raise HarnessError(RESULT_NOT_READY_MESSAGE)
        cleaned = request.strip()
        if not cleaned:
            raise HarnessError("고쳐 달라는 내용을 적어 주세요.")
        target = None
        if section_order is not None:
            section = next((s for s in current.sections if s.order == section_order), None)
            if section is None:
                return False
            target = section.heading
        private = self.private(state)
        result_text = mask_values(
            compose_full_text(current.sections), private_values(state, private, self.policy.raw_input_field)
        )
        self._produce(
            state,
            VersionReason.REFINE,
            lambda: to_generation_result(
                self._call_retrying_bad_output(
                    state, "refine", self.result_model, request=cleaned, target=target, result_text=result_text
                )
            ),
        )
        return True

    def _produce(self, state: SessionState, reason: VersionReason, draft: Callable[[], GenerationResult]) -> None:
        """[LLM] 초안(draft)을 만들고 가정 합치기·근거 옮기기·이미지·검증을 거쳐 새 버전으로 반영한다(generate·refine 공통).

        먼저 계산하고 마지막에 반영한다. 실패하면 질문·입력은 그대로 두고 FAILED로만 표시한다.
        사용자에게 보일 문구는 하네스가 정하지 않는다. 뷰가 FAILED 상태에서 만든다.
        HarnessError(사용자 입력·규칙 문제)는 세션을 되돌린 채 그대로 올린다(API 422).
        ProviderBusy(호출 자리가 없음)도 생성 실패가 아니므로 되돌린 채 올린다(API 503).
        """
        try:
            with _atomic(state):
                state.status = SessionStatus.GENERATING
                result = draft()
                result.assumptions = merge_assumptions(
                    result.assumptions, state.assumptions, self.policy.labels
                )
                if state.result is not None:  # 반영해 둔 근거 기록은 다시 만든 초안으로 옮긴다
                    result.evidence = carry_evidence(state.result.evidence, result.sections)
                result, image_issues = self.illustrate(state, result)
                report = self.validate(state, result)
                report = report.model_copy(update={"issues": [*report.issues, *image_issues]})
        except (HarnessError, ProviderBusy):
            raise
        except Exception as exc:
            self._fail_generation(state, exc)
            raise GenerationFailed from exc
        self._drop_unanswered(state)
        state.trace.append(_validation_trace(report))
        state.generation_parts = {}
        state.deep_questions = False
        state.result = result
        state.result_stale = False
        state.validation = report
        state.versions.append(new_version(state, result, report, self.private(state), reason))
        state.status = SessionStatus.COMPLETED

    @staticmethod
    def _fail_generation(state: SessionState, exc: Exception) -> None:
        """[코드] 생성 단계(generate·refine)의 실패를 trace에 기록하고 FAILED로 표시한다. 내부 사정은 trace에만 남는다.

        단계 이름은 항상 generate로 남긴다(ProviderError는 _send가 실제 단계 이름으로 이미 남긴다).

        이전 결과는 그대로 남기고 result_stale도 건드리지 않는다. 입력이 그대로면 이전 결과는 여전히
        지금 입력에 맞는 결과이고, 입력이 바뀌었다면 _set_fact가 이미 true로 해 두었다.
        FAILED는 다음 답변·수정·성공한 생성까지 이어진다.
        """
        if not isinstance(exc, ProviderError):  # ProviderError는 _call이 이미 trace에 남겼다
            state.trace.append(TraceEntry(stage="generate", output={"error": redact(repr(exc))[0]}))
        state.status = SessionStatus.FAILED

    def save_version(self, state: SessionState, number: int) -> ResultVersion | None:
        """[코드] 그 버전에 저장 표시를 한다. 없는 번호면 None(세션은 그대로). 다시 저장해도 그대로다."""
        version = find_version(state.versions, number)
        if version is not None:
            version.saved = True
        return version

    def unsave_version(self, state: SessionState, number: int) -> ResultVersion | None:
        """[코드] 그 버전의 저장 표시를 지운다(결과물 목록에서 빠진다). 없는 번호면 None. 저장하지 않았어도 그대로다."""
        version = find_version(state.versions, number)
        if version is not None:
            version.saved = False
        return version

    def finish(self, state: SessionState) -> None:
        """[코드] 이 과제를 마무리한다: 마지막 버전에 저장 표시를 하고 그 번호를 남긴다. 결과가 없으면 호출하지 않는다(라우터가 404).

        결과가 낡았으면 HarnessError(낡은 결과는 저장할 수 없다). 마무리는 "다 됐다"는 뜻이라 걸린 질문이 있으면
        `generate`처럼 내리고(상태는 질문 단계 CLARIFYING이었을 때만 COMPLETED로, FAILED 등 다른 상태는 그대로),
        result_stale은 건드리지 않는다.
        """
        if state.result_stale:
            raise HarnessError("결과가 최신이 아니에요. 바뀐 내용으로 다시 만든 뒤 마무리해 주세요.")
        if state.pending_question is not None:
            self._drop_unanswered(state)
            if state.status is SessionStatus.CLARIFYING:
                state.status = SessionStatus.COMPLETED
        state.deep_questions = False  # 마무리도 질문을 끝낸다
        latest = state.versions[-1]
        latest.saved = True
        state.finished_version = latest.version

    def unfinish(self, state: SessionState) -> None:
        """[코드] 마무리 표시를 지운다(멱등)."""
        state.finished_version = None

    def edit_section(self, state: SessionState, order: int, text: str) -> bool:
        """[코드] 결과 섹션 하나의 글을 바꾼 새 버전(edit)을 만든다. LLM을 부르지 않는다.

        직전 버전의 기준(사실·가정·미정·보완 정보)을 이어받고, 코드 검증도 그 기준으로 다시 돈다(지금 세션의
        바뀐 답이 아니라 이 글이 나온 기준). 상태(FAILED 포함)와 결과의 최신 여부(result_stale)는 건드리지 않는다.
        content(과제 스키마 값)는 그대로이고 섹션과 full_text만 바뀌므로 content를 읽는 과제 검증은 원래 내용을
        판정한다. 고친 글이 지금 글과 같으면 버전을 만들지 않고 True. 결과가 없거나 그 섹션이 없으면 False(세션은
        그대로). 빈 글이면 HarnessError.
        """
        cleaned = text.strip()
        if not cleaned:
            raise HarnessError("고칠 문구가 비어 있습니다.")
        if state.result is None or not state.versions:
            return False
        result = with_section_text(state.result, order, cleaned)
        if result is None:
            return False
        current = next(s for s in state.result.sections if s.order == order)
        if cleaned == section_text(current):
            return True
        self._add_derived_version(state, VersionReason.EDIT, result)
        return True

    def _add_derived_version(self, state: SessionState, reason: VersionReason, result: GenerationResult) -> None:
        """[코드] 직전 버전의 기준(사실·가정·미정·보완 정보)을 이어받고 결과만 바꾼 새 버전(문구 수정·근거 반영).

        LLM을 부르지 않는다. 코드 검증은 지금 세션의 바뀐 답이 아니라 그 기준으로 다시 돈다. 상태(FAILED 포함)와
        result_stale은 건드리지 않는다.
        """
        latest = state.versions[-1]
        basis = state.model_copy(
            update={
                "facts": latest.facts,
                "assumptions": latest.assumptions,
                "unknowns": latest.unknowns,
                "supplements": latest.supplements,
            }
        )
        report = ValidationReport(issues=collect_issues([*COMMON_VALIDATORS, *self.validators], basis, result, self.policy))
        state.versions.append(latest.derived(len(state.versions) + 1, reason, result, report))
        state.result = result
        state.validation = report

    def set_supplements(
        self, state: SessionState, values: Mapping[str, str | None], private: Mapping[str, bool] | None = None
    ) -> None:
        """미확인 정보를 저장한다(사용자 입력·확인 전). 다음 생성에 반영된다.

        값 또는 비공개 설정이 바뀌면 수정처럼 FAILED를 푼다. 결과가 있으면 최신 여부를 답과 보완 정보가 마지막 버전과 다른지로 다시
        정한다(바꿨다 되돌려 같아지면 다시 최신, 답이 바뀐 채면 낡은 채). 결과가 없으면 최신 여부는 건드리지 않는다.
        """
        unknown = sorted(set(values) - set(self.policy.supplement_labels))
        if unknown:
            raise HarnessError(f"보완할 수 없는 항목입니다: {', '.join(unknown)}")
        wanted = private or {}
        # 이름을 먼저 모두 확인하므로 아래 _set_private는 중간에 실패하지 않는다(_atomic 밖이어도 안전하다)
        # 보완 정보 요청은 보완 항목의 비공개만 정한다(필드는 답·수정 요청으로 정한다)
        unknown_private = sorted(set(wanted) - set(self.policy.supplement_labels))
        if unknown_private:
            raise HarnessError(private_unknown_message(unknown_private))
        merged = apply_supplements(state.supplements, values)
        before = dict(state.private_overrides)
        for name, value in wanted.items():
            self._set_private(state, name, value)
        if _values(merged) == _values(state.supplements) and state.private_overrides == before:
            return
        state.supplements = merged
        self._restale(state)
        _settle_status(state)

    def _private_settable(self) -> set[str]:
        return set(self.policy.labels) | set(self.policy.supplement_labels)

    def _set_private(self, state: SessionState, name: str, value: bool) -> None:
        """[코드] 비공개 설정 하나를 정한다. 정책 기본값과 같아지면 덮어쓴 값을 지운다."""
        if name not in self._private_settable():
            raise HarnessError(private_unknown_message([name]))
        if value == (name in self.policy.private_fields):
            state.private_overrides.pop(name, None)
        else:
            state.private_overrides[name] = value

    def _restale(self, state: SessionState) -> None:
        """[코드] 결과가 있으면 최신 여부를 답·보완 정보·비공개 설정이 마지막 버전과 다른지로 다시 정한다."""
        if state.versions:
            latest = state.versions[-1]
            state.result_stale = (
                answers_changed(state, latest)
                or supplements_changed(state.supplements, latest)
                or privacy_changed(self.private(state), latest)
            )

    def clear_context(self, state: SessionState) -> None:
        """이전 과제에서 가져온 내용을 뺀다. 아직 출처가 previous_task인 사실만 지운다(그 뒤 사용자가 고친 값은 둔다).

        기본값 필드는 정책 기본값으로, 처음 입력 필드는 요청 글로 되돌린다(fill_raw_input). 결과가 있으면 최신 여부를
        답·보완 정보가 마지막 버전과 다른지로 다시 정한다. 걸린 질문이 없으면 평소 규칙으로 다음 질문을 건다(빠진 항목을
        다시 묻는다. 다른 예시 사다리면 LLM 호출이 날 수 있다). 다른 필드 질문이 걸려 있으면 그대로 둔다.
        가져온 내용이 없으면 그대로고, 지울 값이 남아 있지 않으면(모두 사용자가 고쳤으면) 가져온 기준 표시만 뺀다.
        지운 값 중 이전 작업에서 비공개였던 것은 비공개 설정도 정책 기본값으로 되돌린다.
        """
        if state.context is None:
            return
        removed = [
            item.field
            for item in state.context.items
            if (current := state.facts.get(item.field)) is not None and current.source is InfoSource.PREVIOUS_TASK
        ]
        if not removed:
            state.context = None
            return
        brought_private = [item.field for item in state.context.items if item.private and item.field in removed]
        with _atomic(state):
            for name in removed:
                del state.facts[name]
            # 가져오면서 함께 건 비공개도 정책 기본값으로 되돌린다(사용자가 고친 값의 설정은 둔다)
            for name in brought_private:
                self._set_private(state, name, name in self.policy.private_fields)
            state.context = None
            self.apply_defaults(state)
            self.fill_raw_input(state)
            self._restale(state)
            if state.pending_question is None:
                self.advance(state)
            else:
                state.readiness = self.readiness(state)
                _settle_status(state)

    def find_evidence(self, state: SessionState) -> list[EvidenceSource]:
        """[자료] 결과를 검토할 근거 자료. 지금은 과제 폴더 evidence.yaml(샘플)이고, 웹 검색을 붙이면 이 단계만 바꾼다."""
        return list(self.evidence)

    def apply_evidence(self, state: SessionState, source_id: str) -> bool:
        """[코드] 자료의 점검 문구와 출처를 결과에 붙인 새 버전(evidence)을 만든다. LLM을 부르지 않는다.

        직전 버전의 기준을 이어받는다(_add_derived_version). 이미 반영한 자료면 버전 없이 True. 결과가 없거나 그런
        자료가 없으면 False(세션은 그대로). 점검 문구가 없는 자료(배경 자료)면 HarnessError.
        """
        if state.result is None or not state.versions:
            return False
        source = next((s for s in self.find_evidence(state) if s.id == source_id), None)
        if source is None:
            return False
        if source.record is None:
            raise HarnessError(EVIDENCE_NO_RECORD_MESSAGE)
        if any(r.source_id == source_id for r in state.result.evidence):
            return True
        record = evidence_record(source, source.record, state.result.sections)
        self._add_derived_version(state, VersionReason.EVIDENCE, with_evidence(state.result, record))
        return True

    def illustrate(self, state: SessionState, result: GenerationResult) -> tuple[GenerationResult, list[ValidationIssue]]:
        """[이미지] policy.image_generation일 때만 대표 섹션(image_target) 끝에 참고 이미지 한 장을 붙인다.

        파일은 세션 주인 것으로 AssetStore에 둔다. 이미지는 보조라 제공자가 실패해도 결과는 살리고 경고 하나로 줄인다.
        이 뒤의 단계가 실패하면 저장한 파일은 남는다(결과에서 가리키지 않을 뿐이다).
        """
        target = image_target(result.sections) if self.policy.image_generation else None
        if target is None:
            return result, []
        prompt = self.prompts.render(
            "image",
            state=masked_state(state, self.private(state), self.policy.raw_input_field),
            policy=self.policy,
            profile=state.profile,
            heading=target.heading,
            text=section_text(target),
        )
        prompt, redactions = outbound_prompt(prompt)
        trace_input = {"system": prompt.system, "user": prompt.user, "redactions": redactions}
        started = time.perf_counter()
        try:
            image = self.images.generate(task_type=self.task_type, prompt=prompt)
        except ProviderError as exc:
            state.trace.append(
                TraceEntry(stage="image", input=trace_input, output={"error": str(exc)}, provider=self.images.name, duration_ms=_elapsed_ms(started))
            )
            return result, [ValidationIssue(rule="image_unavailable", message=IMAGE_FAILED_MESSAGE)]
        duration_ms = _elapsed_ms(started)
        try:
            asset_id = self.assets.put(state.owner_id, image.data, image.mime)
        except OSError as exc:  # 디스크 문제도 제공자 실패처럼 경고로 줄인다
            state.trace.append(
                TraceEntry(stage="image", input=trace_input, output={"error": str(exc)}, provider=self.images.name, duration_ms=duration_ms)
            )
            return result, [ValidationIssue(rule="image_unavailable", message=IMAGE_FAILED_MESSAGE)]
        state.trace.append(
            TraceEntry(
                stage="image",
                input=trace_input,
                output={"asset_id": asset_id, "mime": image.mime, "bytes": len(image.data)},
                provider=self.images.name,
                model=image.model,
                duration_ms=duration_ms,
            )
        )
        block = ImageBlock(
            asset_id=asset_id, alt=f"{target.heading} 참고 이미지", caption=IMAGE_CAPTION, origin=ImageOrigin.AI_GENERATED
        )
        return with_image(result, target.order, block), []

    def validate(self, state: SessionState, result: GenerationResult) -> ValidationReport:
        """[코드 + LLM] 공통·과제 규칙을 돌린다. LLM 검토는 policy.llm_validation일 때만(비용)."""
        issues = collect_issues([*COMMON_VALIDATORS, *self.validators], state, result, self.policy)
        if self.policy.llm_validation:
            issues.extend(self._llm_review(state, result))
        return ValidationReport(issues=issues)

    def _llm_review(self, state: SessionState, result: GenerationResult) -> list[ValidationIssue]:
        """[LLM] AI 검토는 보조 수단이다. 실패해도 경고 하나로 줄이고 결과는 살린다."""
        try:
            return self._call(state, "validate", LLMReview, result_text=result.full_text).issues
        except (ProviderError, PromptLeakError):
            return [ValidationIssue(rule="llm_review_unavailable", message="AI 검토를 하지 못했습니다.")]

    # ── 내부 도우미 ───────────────────────────────────────────

    def private(self, state: SessionState) -> frozenset[str]:
        """[순수] 이 세션에서 AI에 보내지 않는 항목 이름(정책 기본값 + 사용자 설정)."""
        return private_names(self.policy.private_fields, state.private_overrides)

    def _call_retrying_bad_output(
        self, state: SessionState, stage: str, response_model: type[M], **context: Any
    ) -> M:
        """스키마를 지키지 않은 응답(ProviderOutputError)이면 한 번만 다시 부른다.

        출력 구조는 제공자가 response_model로 강제한다. 프롬프트에 스키마를 싣지 않는다.
        """
        try:
            return self._call(state, stage, response_model, **context)
        except ProviderOutputError:
            return self._call(state, stage, response_model, **context)

    def _generate_parts(self, state: SessionState) -> GenerationResult:
        """[LLM] 조각마다 generate_part를 동시에 부르고 코드로 합친다(harness/parallel.py).

        나갈 프롬프트가 캐시(state.generation_parts)와 같은 조각은 부르지 않는다. 끝난 조각은 바로 캐시에 두므로
        다른 조각이 실패해도 남는다(_atomic이 되돌리지 않는다). 스레드는 세션을 바꾸지 않고, trace는 조각 순서대로 붙인다.
        실패하면 조각 순서에서 첫 실패를 그대로 올린다(붐빔 503, 유출 422, 그 밖은 generate가 FAILED로).
        """
        parallel = self.policy.parallel_generation
        assert parallel is not None
        outputs: dict[str, PartResult] = {}
        pending: dict[str, tuple[Prompt, dict[str, Any], str]] = {}
        for part in parallel.parts:
            prompt, trace_input = self._outbound(state, "generate_part", part=part)
            key = prompt_key(prompt)
            cached = state.generation_parts.get(part.name)
            if cached is not None and cached.prompt_key == key:
                outputs[part.name] = self.part_models[part.name].model_validate(cached.output)
                state.trace.append(TraceEntry(stage="generate_part", input={"part": part.name}, output={"cached": True}))
            else:
                pending[part.name] = (prompt, trace_input, key)
        traces: dict[str, list[TraceEntry]] = {name: [] for name in pending}
        errors: dict[str, Exception] = {}
        with ThreadPoolExecutor(max_workers=parallel.max_workers) as pool:
            futures = {
                pool.submit(
                    self._send_retrying_bad_output, "generate_part", prompt, trace_input, self.part_models[name], traces[name]
                ): name
                for name, (prompt, trace_input, _) in pending.items()
            }
            for future in as_completed(futures):
                name = futures[future]
                try:
                    outputs[name] = future.result()
                except Exception as exc:
                    errors[name] = exc
                else:
                    state.generation_parts[name] = PartCache(
                        prompt_key=pending[name][2], output=outputs[name].model_dump(mode="json")
                    )
        for name in pending:
            state.trace.extend(traces[name])
        for part in parallel.parts:
            if part.name in errors:
                raise errors[part.name]
        return merge_parts([outputs[p.name] for p in parallel.parts], self.content_model)

    def _call(self, state: SessionState, stage: str, response_model: type[M], **context: Any) -> M:
        """프롬프트를 렌더링해 Provider를 부르고, 성공이든 실패든 trace에 남긴다."""
        prompt, trace_input = self._outbound(state, stage, **context)
        return self._send(stage, prompt, trace_input, response_model, state.trace)

    def _outbound(self, state: SessionState, stage: str, **context: Any) -> tuple[Prompt, dict[str, Any]]:
        """[코드] 나갈 프롬프트(비공개 가림·개인정보 가림을 거친 것)와 trace에 남길 입력."""
        prompt = self.prompts.render(
            stage, state=masked_state(state, self.private(state), self.policy.raw_input_field), policy=self.policy, profile=state.profile, **context
        )
        prompt, redactions = outbound_prompt(prompt)
        return prompt, {"system": prompt.system, "user": prompt.user, "redactions": redactions}

    def _send_retrying_bad_output(
        self, stage: str, prompt: Prompt, trace_input: dict[str, Any], response_model: type[M], trace: list[TraceEntry]
    ) -> M:
        """스키마를 지키지 않은 응답이면 한 번만 다시 보낸다(_call_retrying_bad_output과 같다)."""
        try:
            return self._send(stage, prompt, trace_input, response_model, trace)
        except ProviderOutputError:
            return self._send(stage, prompt, trace_input, response_model, trace)

    def _send(
        self, stage: str, prompt: Prompt, trace_input: dict[str, Any], response_model: type[M], trace: list[TraceEntry]
    ) -> M:
        """Provider를 부르고 성공이든 실패든 trace에 남긴다(걸린 시간 포함). 세션은 건드리지 않는다(조각 스레드에서도 부른다)."""
        started = time.perf_counter()
        try:
            response = self.provider.complete(
                task_type=self.task_type, stage=stage, prompt=prompt, response_model=response_model
            )
            if response.parsed is None:
                raise ProviderOutputError(f"{stage} 단계 응답에 구조화된 결과가 없습니다.")
        except ProviderError as exc:
            trace.append(
                TraceEntry(
                    stage=stage,
                    input=trace_input,
                    output={"error": str(exc)},
                    provider=self.provider.name,
                    duration_ms=_elapsed_ms(started),
                )
            )
            raise
        duration_ms = _elapsed_ms(started)
        leaked = leaked_lines(prompt.system, output_texts(response.parsed))
        if leaked:  # 새어 나온 출력은 trace에도 싣지 않는다
            logger.warning("프롬프트 유출 차단: stage=%s task_type=%s lines=%d", stage, self.task_type, len(leaked))
            trace.append(
                TraceEntry(
                    stage=stage,
                    input=trace_input,
                    output={"error": "prompt_leak", "lines": len(leaked)},
                    provider=self.provider.name,
                    model=response.model,
                    usage=response.usage.model_dump(),
                    duration_ms=duration_ms,
                )
            )
            raise PromptLeakError(PROMPT_LEAK_MESSAGE)
        trace.append(
            TraceEntry(
                stage=stage,
                input=trace_input,
                output=response.parsed.model_dump(mode="json"),
                provider=self.provider.name,
                model=response.model,
                usage=response.usage.model_dump(),
                duration_ms=duration_ms,
            )
        )
        return response.parsed  # type: ignore[return-value]

    def _drop_unanswered(self, state: SessionState) -> None:
        if state.asked_questions and state.asked_questions[-1].answer_type is None:
            state.asked_questions.pop()
        state.pending_question = None

    def _set_fact(self, state: SessionState, name: str, value: str, source: InfoSource) -> None:
        state.facts[name] = InfoItem(value=value, source=source)
        state.assumptions.pop(name, None)
        state.easier_levels.pop(name, None)
        if name in state.unknowns:
            state.unknowns.remove(name)
        if state.result is not None:
            state.result_stale = True

    @staticmethod
    def _asked_texts(state: SessionState, name: str) -> list[str]:
        return [a.question.text for a in state.asked_questions if a.question.field == name]

    @staticmethod
    def _proposed_labels(state: SessionState, name: str) -> list[str]:
        return [
            o.label
            for a in state.asked_questions
            if a.question.field == name and a.question.is_ai_proposal
            for o in a.question.options
        ]
