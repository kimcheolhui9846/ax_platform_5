"""과제 소개(과제 폴더 guide.yaml). 홈 카드·요청 화면의 '이게 뭐예요?' 창에 그대로 보인다.

모든 과제에 있어야 한다(없으면 하네스를 만들 때 실패). 모르는 키는 거부한다. 문구 규칙은 docs/WRITING.md.
"""
from pathlib import Path

import yaml
from pydantic import BaseModel, ConfigDict, Field


class TaskGuide(BaseModel):
    model_config = ConfigDict(extra="forbid")

    summary: str = Field(min_length=1)  # 한 줄 정의
    when: list[str] = Field(min_length=1)  # 언제 쓰나
    receive: list[str] = Field(min_length=1)  # 무엇을 받나(결과 예시)
    effort: str = Field(min_length=1)  # 질문 수·걸리는 시간(묶음 C에서 예상 시간 계산값으로 바꾼다)
    prepare: list[str] = Field(min_length=1)  # 준비하면 좋은 것


def load_guide(path: Path) -> TaskGuide:
    return TaskGuide.model_validate(yaml.safe_load(path.read_text(encoding="utf-8")))
