"""쓰지 말아야 할 어려운 말과 바꿔 쓸 쉬운 말(app/harness/plain_words.yaml). 화면·질문 문구 검사에 쓴다.

규칙 전체는 docs/WRITING.md다. 이 목록에 없는 말이라도 규칙을 따른다.
"""
from collections.abc import Mapping
from pathlib import Path

import yaml
from pydantic import BaseModel, ConfigDict, Field

PLAIN_WORDS_PATH = Path(__file__).with_name("plain_words.yaml")


class _PlainWords(BaseModel):
    model_config = ConfigDict(extra="forbid")

    words: dict[str, str] = Field(min_length=1)  # 어려운 말 → 쉬운 말


def load_plain_words(path: Path) -> dict[str, str]:
    return _PlainWords.model_validate(yaml.safe_load(path.read_text(encoding="utf-8"))).words


def find_hard_words(text: str, words: Mapping[str, str]) -> list[str]:
    """[순수] 글에 나온 어려운 말(목록 순서)."""
    return [w for w in words if w in text]
