"""이미지 만들기 API. 요청은 작업 기록만 남기고 바로 돌려주며(202), 그리기는 실행기가 뒤에서 한다. 만든 이미지는 '결과에 넣기'로 붙인다."""
from fastapi import APIRouter, HTTPException

from app.api.coaching import _load, _session_update
from app.api.deps import Locks, MediaDailyLimit, MediaRunnerDep, Owner, Registry, Store
from app.api.responses import error_responses
from app.api.views import to_result_view
from app.core.media import MediaJob, find_job, shown_job, used_today
from app.core.messages import (
    MEDIA_LIMIT_MESSAGE,
    MEDIA_NOT_DONE_MESSAGE,
    MEDIA_NOT_FOUND_MESSAGE,
    RESULT_NOT_READY_MESSAGE,
    VERSION_NOT_FOUND_MESSAGE,
)
from app.core.results import utcnow
from app.harness.base import find_version
from app.schemas.coaching import MediaJobsView, MediaRequest, ResultView

router = APIRouter(prefix="/api/v1/coaching", tags=["media"], responses=error_responses(500))


@router.post(
    "/sessions/{session_id}/versions/{version}/media",
    response_model=MediaJob,
    status_code=202,
    responses=error_responses(404, 422, 503),
)
def request_media(
    session_id: str,
    version: int,
    body: MediaRequest,
    registry: Registry,
    store: Store,
    locks: Locks,
    runner: MediaRunnerDep,
    limit: MediaDailyLimit,
    owner: Owner,
) -> MediaJob:
    """그 버전의 결과로 이미지 한 장 만들기를 시작한다. 이 과제에서 끈 종류·없는 섹션은 422, 오늘 한도를 다 썼으면 503."""
    with _session_update(locks, registry, store, session_id, owner) as (state, harness):
        found = find_version(state.versions, version)
        if found is None:
            raise HTTPException(status_code=404, detail=VERSION_NOT_FOUND_MESSAGE)
        prompt, redactions = harness.image_prompt(state, found, body.section_order)
        if used_today(store.list_by_owner(owner), body.kind, utcnow()) >= limit:
            raise HTTPException(status_code=503, detail=MEDIA_LIMIT_MESSAGE)
        job = MediaJob(kind=body.kind, version=version, section_order=body.section_order)
        state.media_jobs.append(job)
        task_type = state.task_type
        runner.reserve(job.id)  # 저장과 실행기 넘김 사이에 조회해도 멈춘 작업으로 보이지 않게
    runner.submit(session_id, owner, job.id, prompt, redactions, task_type)  # 잠금을 놓은 뒤(동기 실행기는 바로 잠근다)
    return job


@router.get("/sessions/{session_id}/media", response_model=MediaJobsView, responses=error_responses(404, 422))
def list_media(
    session_id: str, registry: Registry, store: Store, runner: MediaRunnerDep, limit: MediaDailyLimit, owner: Owner
) -> MediaJobsView:
    state, _ = _load(registry, store, session_id, owner)
    active = runner.active_ids()
    return MediaJobsView(
        jobs=[shown_job(job, active) for job in reversed(state.media_jobs)],
        daily_limit=limit,
        used_today=used_today(store.list_by_owner(owner), "image", utcnow()),
    )


@router.get("/sessions/{session_id}/media/{job_id}", response_model=MediaJob, responses=error_responses(404, 422))
def get_media(
    session_id: str, job_id: str, registry: Registry, store: Store, runner: MediaRunnerDep, owner: Owner
) -> MediaJob:
    state, _ = _load(registry, store, session_id, owner)
    job = find_job(state.media_jobs, job_id)
    if job is None:
        raise HTTPException(status_code=404, detail=MEDIA_NOT_FOUND_MESSAGE)
    return shown_job(job, runner.active_ids())


@router.post(
    "/sessions/{session_id}/media/{job_id}/insert", response_model=ResultView, responses=error_responses(404, 422)
)
def insert_media(
    session_id: str, job_id: str, registry: Registry, store: Store, locks: Locks, owner: Owner
) -> ResultView:
    """다 만든 이미지를 결과에 넣은 새 버전(media). LLM을 부르지 않는다. 같은 작업을 다시 넣어도 버전을 만들지 않는다."""
    with _session_update(locks, registry, store, session_id, owner) as (state, harness):
        if state.result is None:
            raise HTTPException(status_code=404, detail=RESULT_NOT_READY_MESSAGE)
        job = find_job(state.media_jobs, job_id)
        if job is None:
            raise HTTPException(status_code=404, detail=MEDIA_NOT_FOUND_MESSAGE)
        if job.status != "done":
            raise HTTPException(status_code=422, detail=MEDIA_NOT_DONE_MESSAGE)
        if job.inserted_version is None:
            harness.insert_image(state, job)
    return to_result_view(state, harness.policy.fields, harness.policy.supplement_fields)
