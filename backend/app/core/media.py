"""요청형 미디어(지금은 이미지) 작업 기록. 세션 상태(SessionState.media_jobs)에 함께 저장된다.

상태는 queued(대기) → running(만드는 중) → done(다 됨) 또는 failed(실패)다. 결과에 넣으면 inserted_version에 그 버전 번호가 남는다.
판단(하루 한도 세기·멈춘 작업 알아보기·작업 찾기)은 모두 순수 함수다.
"""
from collections.abc import Collection, Iterable, Sequence
from datetime import datetime
from typing import TYPE_CHECKING, Literal
from uuid import uuid4

from pydantic import Field

from app.core.contract import ContractModel
from app.core.messages import MEDIA_STALLED_MESSAGE
from app.core.results import utcnow
from app.inventory.rules import KST  # 한국 시간 하루(재고 월 한도와 같은 시차)

if TYPE_CHECKING:
    from app.core.state import SessionState

MediaKind = Literal["image"]
MediaStatus = Literal["queued", "running", "done", "failed"]
UNFINISHED: tuple[MediaStatus, ...] = ("queued", "running")


class MediaJob(ContractModel):
    id: str = Field(default_factory=lambda: f"media_{uuid4().hex[:12]}")
    kind: MediaKind = "image"
    status: MediaStatus = "queued"
    version: int  # 만든 기준 결과 버전
    section_order: int | None = None  # 요청한 섹션(없으면 대표 섹션)
    created_at: datetime = Field(default_factory=utcnow)
    started_at: datetime | None = None
    finished_at: datetime | None = None
    asset_id: str | None = None
    error: str | None = None  # 사용자에게 보일 실패 문구
    inserted_version: int | None = None  # 결과에 넣어 만든 버전(안 넣었으면 None)


def find_job(jobs: Sequence[MediaJob], job_id: str) -> MediaJob | None:
    return next((j for j in jobs if j.id == job_id), None)


def used_today(states: Iterable["SessionState"], kind: MediaKind, now: datetime) -> int:
    """[순수] 그 세션들에서 한국 시간 오늘 만든 같은 종류의 작업 수(실패한 것도 센다)."""
    today = now.astimezone(KST).date()
    return sum(
        1
        for state in states
        for job in state.media_jobs
        if job.kind == kind and job.created_at.astimezone(KST).date() == today
    )


def shown_job(job: MediaJob, active_ids: Collection[str]) -> MediaJob:
    """[순수] 화면에 보일 작업. 저장된 상태가 대기·만드는 중인데 실행기가 모르는 작업이면(서버가 다시 시작됐다) 실패로 보인다."""
    if job.status in UNFINISHED and job.id not in active_ids:
        return job.model_copy(update={"status": "failed", "error": MEDIA_STALLED_MESSAGE})
    return job
