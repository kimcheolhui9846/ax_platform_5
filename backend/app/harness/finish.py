"""과제 단위 흐름의 판단(순수): 마무리됨, 가져온 작업이 바뀜, 과제 고르기 목록."""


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
