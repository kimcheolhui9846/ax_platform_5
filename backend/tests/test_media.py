"""이미지 작업 기록의 순수 함수: 하루 한도 세기(한국 시간), 멈춘 작업 알아보기, 작업 찾기."""
from datetime import datetime, timezone

from app.core.media import MediaJob, find_job, shown_job, used_today
from app.core.messages import MEDIA_STALLED_MESSAGE
from app.core.state import SessionState

UTC = timezone.utc


def job(created: datetime, status: str = "done") -> MediaJob:
    return MediaJob(version=1, status=status, created_at=created)


def state_with(*jobs: MediaJob) -> SessionState:
    return SessionState(task_type="branding", media_jobs=list(jobs))


def test_used_today_counts_jobs_made_on_the_same_korean_day_across_sessions():
    now = datetime(2026, 12, 2, 10, 0, tzinfo=UTC)  # 한국 19시
    a = state_with(job(datetime(2026, 12, 1, 15, 30, tzinfo=UTC)), job(datetime(2026, 12, 2, 1, 0, tzinfo=UTC)))
    b = state_with(job(datetime(2026, 12, 2, 9, 0, tzinfo=UTC), "failed"))
    assert used_today([a, b], "image", now) == 3  # 한국 시간 12/2 00:30 · 10:00 · 18:00(실패도 센다)


def test_used_today_does_not_count_yesterday_in_korea():
    now = datetime(2026, 12, 2, 10, 0, tzinfo=UTC)
    old = state_with(job(datetime(2026, 12, 1, 14, 59, tzinfo=UTC)))  # 한국 12/1 23:59
    assert used_today([old], "image", now) == 0


def test_used_today_rolls_over_at_korean_midnight_not_utc_midnight():
    created = datetime(2026, 12, 1, 16, 0, tzinfo=UTC)  # 한국 12/2 01:00
    state = state_with(job(created))
    assert used_today([state], "image", datetime(2026, 12, 1, 20, 0, tzinfo=UTC)) == 1  # 한국 12/2 05:00
    assert used_today([state], "image", datetime(2026, 12, 1, 12, 0, tzinfo=UTC)) == 0  # 한국 12/1 21:00


def test_shown_job_turns_an_unknown_unfinished_job_into_a_stalled_failure():
    stuck = MediaJob(version=1, status="running")
    shown = shown_job(stuck, set())
    assert (shown.status, shown.error) == ("failed", MEDIA_STALLED_MESSAGE)
    assert stuck.status == "running"  # 저장값은 그대로(복사본)


def test_shown_job_keeps_known_and_finished_jobs():
    running = MediaJob(version=1, status="running")
    assert shown_job(running, {running.id}) == running
    done = MediaJob(version=1, status="done", asset_id="a")
    assert shown_job(done, set()) == done
    failed = MediaJob(version=1, status="failed", error="x")
    assert shown_job(failed, set()) == failed


def test_find_job_returns_none_for_an_unknown_id():
    first = MediaJob(version=1)
    assert find_job([first], first.id) is first
    assert find_job([first], "media_none") is None


def test_job_error_messages_give_only_the_reason_because_the_card_title_already_says_it_failed():
    """화면 카드 제목이 '이미지를 만들지 못했어요'라 작업 문구는 같은 말을 되풀이하지 않는다."""
    from app.core.messages import MEDIA_FAILED_MESSAGE, MEDIA_STALLED_MESSAGE

    for message in (MEDIA_FAILED_MESSAGE, MEDIA_STALLED_MESSAGE):
        assert "만들지 못했어요" not in message
