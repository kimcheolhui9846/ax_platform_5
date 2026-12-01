"""TimingStore 계약. 새 저장소는 store 픽스처에 넣고 이 테스트를 그대로 통과해야 한다."""
from datetime import datetime, timedelta, timezone

import pytest

from app.core.postgres import PostgresTimingStore
from app.core.timings import InMemoryTimingStore, SqliteTimingStore, Timing

T0 = datetime(2026, 1, 1, tzinfo=timezone.utc)


@pytest.fixture(params=["memory", "sqlite", "postgres"])
def store(request, tmp_path):
    if request.param == "memory":
        return InMemoryTimingStore()
    if request.param == "sqlite":
        return SqliteTimingStore(tmp_path / "sessions.db")
    return PostgresTimingStore(request.getfixturevalue("postgres_pool"))


def _timing(ms: int, minutes: int = 0, kind="generate", task="product_planning", provider="mock") -> Timing:
    return Timing(kind=kind, task_type=task, provider=provider, model=None, duration_ms=ms, at=T0 + timedelta(minutes=minutes))


def test_empty_store_returns_nothing(store):
    assert store.recent("generate", "product_planning", "mock") == []


def test_recent_is_newest_first_regardless_of_insert_order(store):
    store.add(_timing(2, minutes=2))
    store.add(_timing(1, minutes=1))
    store.add(_timing(3, minutes=3))
    assert store.recent("generate", "product_planning", "mock") == [3, 2, 1]


def test_recent_respects_limit(store):
    for i in range(5):
        store.add(_timing(i, minutes=i))
    assert store.recent("generate", "product_planning", "mock", limit=2) == [4, 3]


def test_kind_task_and_provider_do_not_mix(store):
    store.add(_timing(1))
    store.add(_timing(2, kind="refine"))
    store.add(_timing(3, task="ir_pitch"))
    store.add(_timing(4, provider="claude"))
    assert store.recent("generate", "product_planning", "mock") == [1]
    assert store.recent("refine", "product_planning", "mock") == [2]


def test_model_is_optional(store):
    store.add(Timing(kind="refine", task_type="ir_pitch", provider="claude", model="claude-x", duration_ms=5, at=T0))
    assert store.recent("refine", "ir_pitch", "claude") == [5]


def test_sqlite_survives_reopen(tmp_path):
    SqliteTimingStore(tmp_path / "t.db").add(_timing(7))
    assert SqliteTimingStore(tmp_path / "t.db").recent("generate", "product_planning", "mock") == [7]
