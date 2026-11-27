"""과제 단위 흐름의 판단(순수): 마무리됨, 가져온 작업이 바뀜, 과제 고르기 목록."""

from collections.abc import Sequence

from app.core.state import SessionState


def is_finished(finished_version: int | None, latest_version: int | None, result_stale: bool, has_question: bool) -> bool:
    """[순수] 마무리한 그 버전이 지금 마지막 버전이고, 결과가 최신이며, 걸린 질문이 없을 때만 마무리됨이다.

    보완(새 버전·새 질문·낡은 결과)이 생기면 따로 풀지 않아도 마무리가 풀린다.
    """
    return (
        finished_version is not None
        and finished_version == latest_version
        and not result_stale
        and not has_question
    )


def context_outdated(carried_version: int, source_latest: int | None) -> bool:
    """[순수] 가져온 출처 세션에 가져온 버전보다 새 버전이 있는지. 출처가 없으면(지워짐·남의 것) False."""
    return source_latest is not None and source_latest > carried_version


def started_from(states: Sequence[SessionState], source_id: str, task_type: str) -> str | None:
    """[순수] 그 출처에서 이어 온 그 과제의 내 세션 중 가장 최근에 바뀐 것의 id. 없으면 None.

    가져온 기준을 뺀 세션(context가 None)은 이어 온 기록이 없으므로 세지 않는다.
    """
    matches = [
        s for s in states if s.task_type == task_type and s.context is not None and s.context.session_id == source_id
    ]
    return max(matches, key=lambda s: s.updated_at).session_id if matches else None
