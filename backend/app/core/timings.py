"""걸린 시간 기록 저장소. 초안 생성·고쳐 쓰기가 성공할 때마다 한 건씩 남기고, 예상 시간 계산이 최근 기록을 읽는다.

계약은 tests/test_timing_store_contract.py가 모든 구현(메모리·SQLite·Postgres)에 대해 확인한다.
- add는 한 건을 덧붙인다.
- recent는 같은 종류·과제·제공자의 duration_ms를 at이 최근인 것부터 limit개 돌려준다(같은 시각이면 나중에 넣은 것이 먼저).
Postgres 구현(PostgresTimingStore)은 app/core/postgres.py에 있다.
"""
import sqlite3
from collections.abc import Iterator
from contextlib import closing, contextmanager
from datetime import datetime
from pathlib import Path
from typing import Literal, Protocol

from pydantic import BaseModel, Field

from app.core.results import utcnow

TimingKind = Literal["generate", "refine", "image"]
RECENT_LIMIT = 20


class Timing(BaseModel):
    kind: TimingKind
    task_type: str
    provider: str
    model: str | None = None
    duration_ms: int = Field(ge=0)
    at: datetime = Field(default_factory=utcnow)


class TimingStore(Protocol):
    def add(self, timing: Timing) -> None: ...

    def recent(self, kind: str, task_type: str, provider: str, limit: int = RECENT_LIMIT) -> list[int]: ...


class InMemoryTimingStore:
    def __init__(self) -> None:
        self._timings: list[Timing] = []

    def add(self, timing: Timing) -> None:
        self._timings.append(timing.model_copy())

    def recent(self, kind: str, task_type: str, provider: str, limit: int = RECENT_LIMIT) -> list[int]:
        matching = [
            (t.at, index, t.duration_ms)
            for index, t in enumerate(self._timings)
            if (t.kind, t.task_type, t.provider) == (kind, task_type, provider)
        ]
        return [ms for _, _, ms in sorted(matching, reverse=True)[:limit]]


_SQLITE_SCHEMA = """
CREATE TABLE IF NOT EXISTS timings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL,
    task_type TEXT NOT NULL,
    provider TEXT NOT NULL,
    model TEXT,
    duration_ms INTEGER NOT NULL,
    at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS timings_by_kind ON timings (kind, task_type, provider, at);
"""


class SqliteTimingStore:
    """세션과 같은 SQLite 파일(DATABASE_PATH)의 timings 표. 요청마다 연결을 열고 닫는다."""

    def __init__(self, path: Path) -> None:
        path.parent.mkdir(parents=True, exist_ok=True)
        self._path = path
        with self._connect() as conn:
            conn.executescript(_SQLITE_SCHEMA)

    @contextmanager
    def _connect(self) -> Iterator[sqlite3.Connection]:
        with closing(sqlite3.connect(self._path)) as conn:
            with conn:
                yield conn

    def add(self, timing: Timing) -> None:
        with self._connect() as conn:
            conn.execute(
                "INSERT INTO timings (kind, task_type, provider, model, duration_ms, at) VALUES (?, ?, ?, ?, ?, ?)",
                (timing.kind, timing.task_type, timing.provider, timing.model, timing.duration_ms, timing.at.isoformat()),
            )

    def recent(self, kind: str, task_type: str, provider: str, limit: int = RECENT_LIMIT) -> list[int]:
        with self._connect() as conn:
            rows = conn.execute(
                "SELECT duration_ms FROM timings WHERE kind = ? AND task_type = ? AND provider = ? "
                "ORDER BY at DESC, id DESC LIMIT ?",
                (kind, task_type, provider, limit),
            ).fetchall()
        return [row[0] for row in rows]
