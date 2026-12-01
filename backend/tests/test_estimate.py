"""예상 시간 계산(순수): 최근 기록의 75번째 백분위, 5건 미만이면 기본값."""
from app.harness.estimate import default_seconds, estimate_seconds


def test_fewer_than_five_uses_default():
    assert estimate_seconds([1000, 2000, 3000, 4000], default=60) == 60


def test_p75_nearest_rank():
    assert estimate_seconds([10000, 1000, 4000, 2000, 3000], default=60) == 4


def test_rounds_up_to_whole_seconds():
    assert estimate_seconds([1001] * 5, default=60) == 2


def test_at_least_one_second():
    assert estimate_seconds([0] * 5, default=60) == 1


def test_default_table():
    assert (default_seconds("generate", "claude"), default_seconds("refine", "claude")) == (60, 45)
    assert (default_seconds("generate", "mock"), default_seconds("refine", "mock")) == (3, 3)
