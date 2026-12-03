"""API 요청·응답 계약. 프론트 타입(frontend/src/api/schema.d.ts)은 이 파일에서 생성된다.

내부 세션 상태(trace, 프롬프트, 정책 규칙)는 여기에 싣지 않는다.
"""
from datetime import datetime
from typing import Annotated, Any, Literal

from pydantic import ConfigDict, Field, field_validator

from app.core.contract import ContractModel
from app.core.media import MediaJob, MediaKind
from app.core.results import CardType, EvidenceRecord, ResultSection, ValidationReport, VersionReason
from app.core.state import SESSION_NAME_MAX, AnswerType, CoachingMode, InfoSource, Question, SessionStatus
from app.harness.flow import FlowItem
from app.harness.policy import FieldKind
from app.schemas.request import RequestModel


class ErrorBody(ContractModel):
    """모든 오류 응답 본문(404·405·422·500·502). detail은 사용자에게 보여 줄 한국어 문장이다."""

    detail: str


class RequestErrorItem(ContractModel):
    loc: list[str | int]
    msg: str
    type: str


class RequestErrorBody(ErrorBody):
    """422 본문. errors는 DEBUG=true일 때만 실리는 개발용 상세라 선택 필드다(평소에는 키가 없다)."""

    model_config = ConfigDict(json_schema_serialization_defaults_required=False)

    errors: list[RequestErrorItem] | None = Field(
        default=None, description="DEBUG=true일 때만 채워지는 요청 검증 상세(개발용). 평소에는 없다."
    )


class Estimates(ContractModel):
    """예상 걸리는 시간(초, 1 이상). 초안 만들기·고쳐 달라고 말하기·이미지 만들기."""

    generate: int
    refine: int
    image: int


class GlossaryTerm(ContractModel):
    term: str
    aliases: list[str]
    meaning: str
    example: str


class TaskGuideView(ContractModel):
    summary: str
    when: list[str]
    receive: list[str]
    effort: str
    prepare: list[str]


class TaskSummary(ContractModel):
    task_type: str
    title: str
    description: str
    heading: str
    deliverable: str
    evidence_sources: int  # 결과를 검토할 근거 자료 수(0이면 검토 버튼이 없다)
    image: bool  # 이 과제에서 이미지 만들기를 쓸 수 있는가(정책 image_generation)
    guide: TaskGuideView  # '이게 뭐예요?' 과제 소개


class ModeInfo(ContractModel):
    mode: CoachingMode
    question_cap: int


class FieldSummary(ContractModel):
    name: str
    label: str
    kind: FieldKind


class TaskForm(ContractModel):
    task_type: str
    title: str
    description: str
    input_placeholder: str
    input_examples: list[str]
    modes: list[ModeInfo]
    fields: list[FieldSummary]


class CreateSessionRequest(RequestModel):
    raw_input: str = Field(min_length=1, max_length=2000)
    notice_acknowledged: bool  # 외부 AI 전송 안내를 확인했다(false면 422)
    mode: CoachingMode = CoachingMode.STANDARD
    from_session_id: str | None = None  # 이어 갈 이전 작업(다음 과제로 이어가기)
    from_version: int | None = Field(default=None, ge=1)  # 없으면 이전 작업의 마지막 버전


class ContextItem(ContractModel):
    field: str
    label: str
    value: str
    private: bool  # 이전 작업에서 비공개였다(이 세션에서도 비공개로 둔다)


class SessionContext(ContractModel):
    """이전 과제에서 가져온 기준. 미리보기와 세션 응답이 같은 모양이다."""

    session_id: str
    task_type: str
    version: int
    title: str
    summary: str
    items: list[ContextItem]


ANSWER_MAX = 1200  # 화면 QuestionCard·ReviseCard의 maxLength와 맞춘 값. 어긋나면 화면이 허용한 글을 서버가 거절한다.
OPTION_IDS_MAX = 20


class AnswerRequest(RequestModel):
    question_id: str
    answer_type: AnswerType
    value: str | None = Field(default=None, max_length=ANSWER_MAX)
    option_ids: list[str] = Field(default_factory=list, max_length=OPTION_IDS_MAX)
    private: bool | None = None  # 이 답을 비공개로 정한다(없으면 그대로)


class ReviseAnswerRequest(RequestModel):
    answer_type: Literal[AnswerType.OPTION, AnswerType.FREE_TEXT]
    value: str | None = Field(default=None, max_length=ANSWER_MAX)
    option_ids: list[str] = Field(default_factory=list, max_length=OPTION_IDS_MAX)
    private: bool | None = None


class EditSectionRequest(RequestModel):
    text: str = Field(min_length=1, max_length=2500)  # 디자인의 문구 입력 상한


REFINE_REQUEST_MAX = 500


class MediaRequest(RequestModel):
    """이미지 만들기. section_order가 없으면(null) 대표 섹션(첫 섹션)을 바탕으로 한다."""

    kind: MediaKind
    section_order: int | None


class MediaJobsView(ContractModel):
    """이 작업의 이미지 만들기 기록(최근 것 먼저)과 오늘 한도."""

    jobs: list[MediaJob]
    daily_limit: int
    used_today: int


class RefineRequest(RequestModel):
    """고쳐 달라고 말하기. section_order가 있으면 그 섹션만 고친다."""

    request: str
    section_order: int | None

    @field_validator("request")
    @classmethod
    def _trimmed(cls, value: str) -> str:
        value = value.strip()
        if not 1 <= len(value) <= REFINE_REQUEST_MAX:
            raise ValueError(f"고쳐 달라는 내용은 1~{REFINE_REQUEST_MAX}자로 적어 주세요.")
        return value


class RenameSessionRequest(RequestModel):
    name: str  # 공백(줄바꿈·탭 포함)을 하나로 접고 앞뒤를 뺀 1~40자

    @field_validator("name")
    @classmethod
    def _trimmed(cls, value: str) -> str:
        value = " ".join(value.split())
        if not 1 <= len(value) <= SESSION_NAME_MAX:
            raise ValueError(f"작업 이름은 1~{SESSION_NAME_MAX}자여야 합니다.")
        return value


class Progress(ContractModel):
    asked: int
    cap: int
    readiness: float


class SummaryItem(ContractModel):
    field: str
    label: str
    value: str
    source: InfoSource
    source_label: str
    confidence: float
    is_assumption: bool
    private: bool


class UnknownItem(ContractModel):
    field: str
    label: str


class SupplementItem(ContractModel):
    name: str
    label: str
    example: str
    value: str | None  # 아직 미확인이면 None
    private: bool


class SupplementsRequest(RequestModel):
    """{항목 이름: 값 | null}. null·빈 값이면 그 항목을 지운다."""

    values: dict[str, Annotated[str, Field(max_length=250)] | None]
    private: dict[str, bool] = Field(default_factory=dict)  # {보완 항목 이름: 비공개 여부}(다른 이름은 422)


class QuestionHelpView(ContractModel):
    why: str
    example: str


class SessionView(ContractModel):
    session_id: str
    task_type: str
    mode: CoachingMode
    status: SessionStatus
    raw_input: str
    name: str  # 작업 이름(없으면 처음 요청 글의 첫 줄)
    next_question: Question | None
    question_help: QuestionHelpView | None  # 지금 질문의 '왜 묻나요?'
    progress: Progress
    summary: list[SummaryItem]
    unknowns: list[UnknownItem]
    flow: list[FlowItem]  # 흐름 패널: 물어본 필드 → 지금 질문 → 예정
    supplements: list[SupplementItem]
    private_names: list[str]  # 지금 비공개인 필드·보완 항목 이름(정렬)
    supplements_changed: bool  # 보완 정보가 마지막 결과에 반영되지 않았다
    context: SessionContext | None  # 이전 과제에서 가져온 기준
    context_outdated: bool  # 가져온 작업(출처)에 가져온 뒤 새 버전이 생겼다
    can_generate: bool
    has_result: bool  # 이전에 만든 결과가 있어 GET /result로 다시 볼 수 있다
    result_stale: bool
    finished: bool  # 이 과제를 마무리했고 그 뒤 바뀐 것이 없다
    error: str | None


class LabeledAssumption(ContractModel):
    field: str
    label: str
    value: str
    reason: str
    requires_confirmation: bool


class LabeledResult(ContractModel):
    """GenerationResult에 화면용 라벨을 붙인 것. LLM이 채우는 결과 형태(TaskResult)에는 라벨을 두지 않는다."""

    sections: list[ResultSection]
    assumptions: list[LabeledAssumption]
    evidence: list[EvidenceRecord]
    full_text: str
    content: dict[str, Any]
    generated_at: datetime


class VersionSummary(ContractModel):
    version: int
    created_at: datetime
    reason: VersionReason
    saved: bool


class ResultView(ContractModel):
    session_id: str
    status: SessionStatus
    result: LabeledResult
    validation: ValidationReport | None
    stale: bool
    version: VersionSummary  # 지금 결과의 버전
    summary: list[SummaryItem]  # 이 결과를 만든 기준(그 버전의 사실·가정)
    unknowns: list[UnknownItem]  # 그 버전에서 미정이던 필드
    supplements: list[SupplementItem]  # 그 버전에 반영한 보완 정보


class VersionView(ContractModel):
    """지난 버전(또는 지금 버전) 보기. 보기 전용이다."""

    session_id: str
    version: VersionSummary
    latest: bool  # 지금 결과(마지막 버전)인지
    result: LabeledResult
    validation: ValidationReport | None
    summary: list[SummaryItem]
    unknowns: list[UnknownItem]
    supplements: list[SupplementItem]  # 그 버전에 반영한 보완 정보


class SessionSummary(ContractModel):
    """내 작업·결과물 목록의 세션 하나."""

    session_id: str
    task_type: str
    title: str  # 과제 이름
    name: str  # 작업 이름(없으면 처음 요청 글의 첫 줄)
    raw_input: str
    mode: CoachingMode
    has_question: bool  # 걸린 질문이 있다(이어서 답할 수 있다)
    has_result: bool
    result_stale: bool
    finished: bool  # 이 과제를 마무리했고 그 뒤 바뀐 것이 없다
    latest_version: int | None  # 결과가 없으면 None
    saved_versions: list[VersionSummary]  # 저장 표시한 버전(결과물 목록에 모인다)
    updated_at: datetime


class EvidenceProposalView(ContractModel):
    title: str
    text: str
    note: str
    caution: str


class EvidenceItem(ContractModel):
    """근거 검토 화면의 자료 하나. 반영 여부는 결과의 evidence(source_id)로 안다."""

    id: str
    title: str
    publisher: str
    meta: str
    summary: str
    scope: str
    url: str
    applies_to: CardType
    record: EvidenceProposalView | None  # 결과에 붙일 점검 문구(배경 자료면 None)


class NextTaskItem(ContractModel):
    """과제 고르기 목록의 과제 하나. carried_count는 이 결과에서 가져올 수 있는 내용 수, started_session_id는 이미 이어 온 내 작업."""

    task_type: str
    title: str
    description: str
    carried_count: int
    started_session_id: str | None
