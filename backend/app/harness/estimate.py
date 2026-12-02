"""예상 소요 시간(순수). 실제로 걸린 시간 기록에서 계산하고, 기록이 적으면 기본값을 쓴다."""
import math
from collections.abc import Sequence

MIN_SAMPLES = 5  # 이보다 적으면 기록을 믿지 않는다
_PERCENTILE = 0.75
_REAL_DEFAULTS = {"generate": 60, "refine": 45, "image": 40}
_MOCK_SECONDS = 3
MOCK_PROVIDER = "mock"


def default_seconds(kind: str, provider: str) -> int:
    """기록이 모자랄 때의 예상 초. Mock(제공자 이름 mock)은 어느 종류든 3초다."""
    return _MOCK_SECONDS if provider == MOCK_PROVIDER else _REAL_DEFAULTS[kind]


def estimate_seconds(recent_ms: Sequence[int], default: int) -> int:
    """최근 기록(ms)의 75번째 백분위(nearest-rank)를 초로 올림한다. 5건 미만이면 기본값."""
    if len(recent_ms) < MIN_SAMPLES:
        return default
    ranked = sorted(recent_ms)
    rank = math.ceil(_PERCENTILE * len(ranked))
    return max(1, math.ceil(ranked[rank - 1] / 1000))
