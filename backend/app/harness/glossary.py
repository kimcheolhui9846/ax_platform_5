"""공통 용어 풀이. 화면 글·AI 결과에 나온 용어를 프론트가 찾아 풀이창을 띄운다(app/harness/glossary.yaml).

"써도 되지만 풀이를 붙일 말"이다. 쓰지 말아야 할 말은 plain_words.yaml이다(둘이 겹치면 테스트가 실패한다).
모르는 키는 읽을 때 거부한다. 같은 표기(용어·다른 표기)가 두 항목에 있으면 거부한다.
"""
from pathlib import Path
from typing import Annotated

import yaml
from pydantic import BaseModel, ConfigDict, Field, model_validator

GLOSSARY_PATH = Path(__file__).with_name("glossary.yaml")


class GlossaryEntry(BaseModel):
    model_config = ConfigDict(extra="forbid")

    term: str = Field(min_length=1)
    aliases: list[Annotated[str, Field(min_length=1)]] = Field(default_factory=list)  # 같은 뜻의 다른 표기(예: 밸류에이션)
    meaning: str = Field(min_length=1)  # 쉬운 풀이 한두 문장
    example: str = Field(min_length=1)


class _Glossary(BaseModel):
    model_config = ConfigDict(extra="forbid")

    terms: list[GlossaryEntry]

    @model_validator(mode="after")
    def _unique_spellings(self) -> "_Glossary":
        spellings = [s for e in self.terms for s in [e.term, *e.aliases]]
        repeated = sorted({s for s in spellings if spellings.count(s) > 1})
        if repeated:
            raise ValueError(f"같은 표기가 여러 용어에 있습니다: {', '.join(repeated)}")
        return self


def load_glossary(path: Path) -> list[GlossaryEntry]:
    return _Glossary.model_validate(yaml.safe_load(path.read_text(encoding="utf-8"))).terms
