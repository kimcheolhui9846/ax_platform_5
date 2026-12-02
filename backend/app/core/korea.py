"""한국 시간. 사용자는 한국에 있고 서머타임이 없어 고정 시차로 충분하다(tzdata 불필요)."""
from datetime import timedelta, timezone

KST = timezone(timedelta(hours=9))
