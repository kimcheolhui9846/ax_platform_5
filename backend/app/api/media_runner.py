"""이미지 만들기 실행기. 요청이 잠금 안에서 작업을 저장해 두면, 여기서 스레드로 그리고 결과를 작업에 적는다.

세션 잠금은 읽고 고쳐 저장하는 짧은 동안만 잡고(이미지를 그리는 동안은 잡지 않는다), 잠금 안에서 저장소에서 다시 읽어
고친다. 스레드끼리 세션 상태 객체를 공유하지 않는다. 테스트는 SyncExecutor를 넣어 그 자리에서 끝까지 돈다.
"""
import logging
import threading
import time
from concurrent.futures import Executor, Future
from typing import Any, Callable

from app.api.locks import SessionLocks
from app.core.assets import AssetStore
from app.core.media import find_job
from app.core.messages import MEDIA_FAILED_MESSAGE
from app.core.results import utcnow
from app.core.state import SessionState, TraceEntry
from app.core.store import SessionStore
from app.core.timings import Timing, TimingStore
from app.harness.privacy import redact
from app.harness.registry import HarnessRegistry
from app.providers.base import Prompt

logger = logging.getLogger(__name__)


class SyncExecutor(Executor):
    """보낸 일을 그 자리에서 바로 한다(테스트용: 결과가 결정적이다)."""

    def submit(self, fn: Callable[..., Any], /, *args: Any, **kwargs: Any) -> Future[Any]:
        future: Future[Any] = Future()
        try:
            future.set_result(fn(*args, **kwargs))
        except BaseException as exc:  # noqa: BLE001 - 실행기 계약대로 Future에 담는다
            future.set_exception(exc)
        return future


def _elapsed_ms(started: float) -> int:
    return round((time.perf_counter() - started) * 1000)


class MediaRunner:
    def __init__(
        self,
        store: SessionStore,
        locks: SessionLocks,
        registry: HarnessRegistry,
        assets: AssetStore,
        timings: TimingStore,
        executor: Executor,
    ) -> None:
        self._store = store
        self._locks = locks
        self._registry = registry
        self._assets = assets
        self._timings = timings
        self._executor = executor
        self._guard = threading.Lock()
        self._active: set[str] = set()

    def active_ids(self) -> frozenset[str]:
        """지금 실행기가 아는(대기·만드는 중) 작업 id. 여기에 없는데 저장된 상태가 아직 끝나지 않았으면 멈춘 작업이다."""
        with self._guard:
            return frozenset(self._active)

    def shutdown(self) -> None:
        self._executor.shutdown(wait=False, cancel_futures=True)

    def reserve(self, job_id: str) -> None:
        """곧 넘길 작업을 미리 알린다. 요청이 잠금 안에서 작업을 저장한 뒤 실행기에 넘기기 전 틈에 멈춘 작업으로 보이지 않게 한다."""
        with self._guard:
            self._active.add(job_id)

    def submit(
        self, session_id: str, owner: str, job_id: str, prompt: Prompt, redactions: dict[str, int], task_type: str
    ) -> None:
        self.reserve(job_id)
        try:
            self._executor.submit(self._run, session_id, owner, job_id, prompt, redactions, task_type)
        except Exception:
            self._forget(job_id)
            raise

    def _forget(self, job_id: str) -> None:
        with self._guard:
            self._active.discard(job_id)

    def _run(
        self, session_id: str, owner: str, job_id: str, prompt: Prompt, redactions: dict[str, int], task_type: str
    ) -> None:
        try:
            self._draw(session_id, owner, job_id, prompt, redactions, task_type)
        except Exception:
            logger.exception("이미지 만들기 실행기에서 예상하지 못한 오류가 났습니다")
        finally:
            self._forget(job_id)

    def _update(self, session_id: str, owner: str, change: Callable[[SessionState], None]) -> bool:
        """잠금 안에서 저장소에서 다시 읽어 고치고 저장한다. 세션이 없거나 남의 것이면 하지 않고 False."""
        with self._locks.hold(session_id):
            state = self._store.get(session_id)
            if state is None or state.owner_id != owner:
                return False
            change(state)
            self._store.save(state)
            return True

    def _draw(
        self, session_id: str, owner: str, job_id: str, prompt: Prompt, redactions: dict[str, int], task_type: str
    ) -> None:
        def start(state: SessionState) -> None:
            job = find_job(state.media_jobs, job_id)
            if job is not None:
                job.status = "running"
                job.started_at = utcnow()

        if not self._update(session_id, owner, start):
            return
        harness = self._registry.get(task_type)
        trace_input = {"system": prompt.system, "user": prompt.user, "redactions": redactions}
        started = time.perf_counter()
        asset_id: str | None = None
        try:
            image = harness.images.generate(task_type=task_type, prompt=prompt)
            duration_ms = _elapsed_ms(started)
            asset_id = self._assets.put(owner, image.data, image.mime)
        except Exception as exc:  # 제공자·붐빔·디스크 문제 모두 사용자에게는 같은 문구, 내부 사정은 trace에만
            self._fail(session_id, owner, job_id, harness.images.name, trace_input, redact(repr(exc))[0], _elapsed_ms(started))
            return

        def finish(state: SessionState) -> None:
            job = find_job(state.media_jobs, job_id)
            assert job is not None
            job.status = "done"
            job.asset_id = asset_id
            job.finished_at = utcnow()
            state.trace.append(
                TraceEntry(
                    stage="image",
                    input=trace_input,
                    output={"asset_id": asset_id, "mime": image.mime, "bytes": len(image.data)},
                    provider=harness.images.name,
                    model=image.model,
                    duration_ms=duration_ms,
                )
            )

        if not self._update(session_id, owner, finish):  # 그사이 세션이 지워졌다
            self._assets.delete(asset_id)
            return
        try:
            self._timings.add(
                Timing(kind="image", task_type=task_type, provider=harness.images.name, model=image.model, duration_ms=duration_ms)
            )
        except Exception:
            logger.exception("걸린 시간 기록에 실패했습니다")

    def _fail(
        self,
        session_id: str,
        owner: str,
        job_id: str,
        provider: str,
        trace_input: dict[str, Any],
        error: str,
        duration_ms: int,
    ) -> None:
        def fail(state: SessionState) -> None:
            job = find_job(state.media_jobs, job_id)
            if job is not None:
                job.status = "failed"
                job.error = MEDIA_FAILED_MESSAGE
                job.finished_at = utcnow()
            state.trace.append(
                TraceEntry(stage="image", input=trace_input, output={"error": error}, provider=provider, duration_ms=duration_ms)
            )

        self._update(session_id, owner, fail)
