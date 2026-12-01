# 묶음 B — 설명창·쉬운 문구 구현 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 처음 쓰는 사람도 따라올 수 있게 과제 소개 창·'왜 묻나요?' 도움말·용어 풀이를 더하고, 화면·질문·AI 결과 문구를 쉬운 말로 맞춘다.

**Architecture:** 설계 `docs/superpowers/specs/2026-11-27-usability-feedback-design.md` 3장. 설명과 문구는 코드가 아니라 YAML 데이터에 둔다(과제 폴더 `guide.yaml`, 정책 필드 `help`, 공통 `glossary.yaml`·`plain_words.yaml`). 백엔드는 읽고 검증해 응답에 실을 뿐이고, 용어 찾기·첫 방문 판단은 프론트 순수 함수다. 화면은 기본 모양(시각 디자인은 디자이너 가이드 뒤).

**Tech Stack:** FastAPI·Pydantic v2·PyYAML·Jinja2·pytest(백엔드), React·TypeScript·vitest·openapi-typescript(프론트).

## Global Constraints

- 모든 작업 TDD(실패하는 테스트 → 구현 → 통과). 비용 0: 테스트는 `MockProvider`만 쓴다. 실제 모델 측정은 이 계획에 넣지 않는다(사용자 승인·예산 상한이 필요하다).
- YAML은 모르는 키를 거부한다(`ConfigDict(extra="forbid")`).
- 응답에 실리는 새 모델은 `ContractModel`을 상속한다(모든 속성 required, `tests/test_contract.py`).
- 오류 본문은 `{"detail": "<한국어 문장>"}`. 새 경로는 낼 수 있는 오류만 `error_responses(...)`(오류가 없으면 생략).
- `plain_words.yaml`은 "쓰지 말 것", `glossary.yaml`은 "써도 되지만 풀이를 붙일 것"이다. 한 낱말이 두 파일에 다 있으면 테스트가 실패한다.
- 새 화면 문구는 `docs/WRITING.md` 규칙(해요체, 한 문장 한 뜻, 전문 용어 대신 쉬운 말)을 따른다.
- 프론트 컴포넌트는 props만 받고(대화상자·풀이창 열림 같은 부품 안 UI 상태만 가진다), 백엔드 호출은 `src/api/coaching.ts`만 거친다. `schema.d.ts`는 `npm --prefix frontend run gen:api`로만 만든다.
- 브라우저 저장소는 실패해도 화면이 정상이어야 한다(`lib/storage.ts`의 `KeyValueStore | null`, 읽기·쓰기는 try/catch).
- 디자인 원시 값은 `styles/tokens.css`에만(`tokens.test.ts`). 새 화면 상태는 `preview/frames.tsx`에 프레임을 더한다.
- 커밋 메시지에 AI 공동저자·생성 표기를 넣지 않는다. 브랜치 `task/47-explain-plain-words`, PR 하나로 squash merge.
- 명령은 저장소 루트에서: 백엔드 `uv run --directory backend pytest`, 프론트 `npm --prefix frontend test`, 빌드 `npm --prefix frontend run build`.

## 파일 구조

| 파일 | 책임 | 작업 |
|---|---|---|
| `backend/app/harness/glossary.py`(새), `glossary.yaml`(새) | 용어 목록 읽기·검증 | 1 |
| `backend/app/harness/plain_words.py`(새), `plain_words.yaml`(새) | 어려운 말 목록 읽기, `find_hard_words` | 1 |
| `backend/app/schemas/coaching.py` | `GlossaryTerm`, `TaskGuideView`, `QuestionHelpView`, `TaskSummary.guide`, `SessionView.question_help` | 1, 2, 3 |
| `backend/app/api/coaching.py`, `deps.py`, `views.py`, `app/main.py` | `GET /glossary`, 뷰 | 1, 2, 3 |
| `backend/app/harness/guide.py`(새), `tasks/*/guide.yaml`(새, 5개) | 과제 소개 | 2 |
| `backend/app/harness/policy.py`, `tasks/ir_pitch/policy.yaml` | `FieldPolicy.help` | 3 |
| `backend/app/harness/prompts/_plain_language.md`(새), `_task.md` | AI 결과 쉬운 말 지침 | 4 |
| `backend/tests/test_plain_words.py`(새) | 화면·정책·백엔드 문구 검사 | 1, 3, 4, 5 |
| `docs/WRITING.md`(새) | 쉬운 말 규칙 | 1 |
| `frontend/src/lib/terms.ts`(새), `components/TermText.tsx`(새) | 용어 찾기(순수)·풀이창 | 6 |
| `frontend/src/components/QuestionCard.tsx`, `ResultDocument.tsx` | 도움말·용어 표시 | 6 |
| `frontend/src/app/{state,view,App}.ts(x)`, `api/coaching.ts` | 용어 목록·과제 소개 본 기록 | 6, 7 |
| `frontend/src/lib/guide.ts`(새), `components/GuideDialog.tsx`(새), `screens/HomeScreen.tsx`, `RequestScreen.tsx` | 과제 소개 창 | 7 |
| 프론트 문구 파일들(작업 5 목록) | 쉬운 말로 손보기 | 5 |
| `frontend/src/preview/{frames.tsx,fixtures.ts}` | 새 프레임 | 6, 7 |
| `backend/tests/acceptance/test_tc11_explain.py`(새), `docs/test-cases.yaml`, `docs/TEST-CASES.xlsx` | TC11 | 8 |
| `CLAUDE.md`, `docs/HANDOFF.md`, `docs/WBS.xlsx`, 설계 문서 상태 줄 | 문서 | 8 |

## 결정 사항

- **질문 도움말은 저장하지 않는다(설계와 다름).** 설계는 `Question.help`였지만 `Question`은 세션에 저장되는 모델이라, 정책 문구를 고쳐도 걸려 있던 질문에는 옛 글이 남는다. 도움말은 필드의 성질이므로 `SessionView.question_help`를 뷰가 정책에서 매번 붙인다(요구사항이 자주 바뀌므로 고칠 곳이 적은 쪽). 사다리 단계(level ≥ 1)·AI 후보 제안에도 같은 필드 도움말을 보인다.
- **용어 목록 경로는 `/api/v1/coaching/glossary`.** 설계의 `/api/v1/glossary` 대신 기존 라우터 아래에 둔다(새 라우터·프록시 규칙이 필요 없다). 오류 응답은 없다.
- **용어 목록은 화면 불러오기(요청 번호)와 따로 받는다.** 결과 이미지처럼 App이 시작할 때 한 번 부르고 실패하면 빈 목록이다(알림·버튼 막힘 없음, 표시만 빠진다).
- **과제 소개의 '질문 수·걸리는 시간'은 `guide.yaml`의 글 `effort`.** 정책 상한은 실제 질문 수와 다르고(준비도 기준이 먼저 찬다), 예상 시간은 묶음 C에서 계산값으로 바꾼다. 지금은 사람이 쓴 글이다.
- **모든 과제에 `guide.yaml`이 있어야 한다.** 홈 카드마다 '이게 뭐예요?'가 있으므로 `TaskSummary.guide`는 null이 없다. 질문 도움말(`help`)과 용어 손보기는 IR부터 한다(설계 3장).
- **첫 방문 자동 열기:** 과제 요청 화면에 처음 들어오면 한 번 연다. 본 기록은 `localStorage['ax.guide-seen.{task}']`이고 창을 닫을 때 쓴다. 저장소를 못 쓰면(null·예외) 자동으로 열지 않는다(매번 열리는 것보다 낫다).
- **용어 표시 범위:** 질문 글·질문 도움말·결과 문서의 글 블록. 같은 용어는 질문 카드 하나, 결과 섹션 하나 안에서 처음 나올 때만 표시한다. 내려받는 파일(PDF·Word·HTML)에는 표시하지 않는다. 라틴 문자 용어(IR·MVP)는 앞뒤가 영문·숫자가 아닐 때만 맞는다.
- **어려운 말 검사(`plain_words.yaml`)는 백엔드 테스트 하나가 한다.** 프론트에 YAML 해석기를 더하지 않으려고 `tests/test_plain_words.py`가 프론트 소스의 문자열·JSX 글, 정책 질문 문구, 사용자에게 보이는 백엔드 문구(`messages.py`, `SOURCE_LABELS`)를 함께 검사한다. 주석·테스트·미리보기(`preview/`)·`testing/`·생성물(`schema.d.ts`)은 검사하지 않는다.
- **처음 어려운 말 목록은 작게:** 생성→만들기, 검증→확인, 미확인→확인 전, 입력값→입력한 내용. 목록을 늘리면 테스트가 고칠 곳을 알려 준다(YAML만 고치면 된다).
- **AI 결과 쉬운 말:** 공통 `_plain_language.md`를 `_task.md`가 포함해 모든 단계 system에 들어간다(과제마다 고정이라 캐시 앞부분). 질문 단계(diagnose·easier_question·propose_value)의 질문 문구도 쉬워야 하고, 세 줄이라 이미지·검토 단계에 들어가는 비용은 작다. 단계마다 넣고 빼는 분기를 두는 것보다 고칠 곳이 적다. Mock으로는 효과를 잴 수 없으므로 실제 모델 측정은 사용자 승인 뒤 따로 한다.
- **펼친 상태도 미리보기에 그린다(디자이너 왕복).** 열림은 부품 상태지만 펼친 내용은 props만 받는 부품으로 나눈다: `TermPopover`(용어 풀이창), `QuestionHelpBody`('왜 묻나요?' 내용), `GuideContent`(과제 소개 본문). 질문 카드의 도움말 처음 열림은 화면 모델 `question.helpOpen`(앱은 언제나 `false`, 미리보기만 `true`)으로 받는다. 풀이창은 `partFrame`(부품 하나를 그 자리 글과 함께 그리는 프레임)으로, 과제 소개 창은 기존 `dialogFrame`으로 그린다. 데스크톱·390px 둘 다.
- **용어 목록은 `ViewProps.glossary`로 넘긴다.** `AppView`는 화면 모델만 받으므로 화면 모델 네 곳(질문·결과·버전·저장 완료)에 같은 목록을 싣지 않고 뷰 props 하나를 더한다. 미리보기는 픽스처 목록을 넘긴다.
- **용어 조각은 풀이 항목을 함께 싣는다.** `Piece`의 용어 조각이 `entry: GlossaryTerm`을 가지므로 `TermText`는 목록 전체가 필요 없다(`findEntry` 없음).
- **용어 목록 다시 받기:** 시작할 때 한 번 부르고, 그 요청이 실패했으면 과제 목록이 온 뒤에 한 번 더 부른다(렌더가 깨어나는 동안 첫 요청이 실패하는 경우, 모두 합쳐 최대 두 번). 받는 중에는 다시 부르지 않고, 성공하면(빈 목록이어도) 다시 부르지 않는다.
- **어려운 말 검사 범위:** 사람이 쓰고 화면에 보이는 글 전부 — 프론트 소스, 정책(제목·설명·카드 문구·입력 예시·라벨·질문·선택지·사다리·도움말·보완 항목 라벨·예시·기본값), `guide.yaml`, `glossary.yaml`의 풀이·예시, `evidence.yaml`의 점검 문구, 과제 `validators.py`의 한국어 문자열(docstring과 금지어 목록 리터럴은 뺀다), `messages.py`, `SOURCE_LABELS`. AI가 만드는 글과 프롬프트는 검사하지 않는다.

---

### Task 1: 용어 목록·어려운 말 목록·쓰기 규칙(백엔드)

**Files:**
- Create: `backend/app/harness/glossary.py`, `backend/app/harness/glossary.yaml`, `backend/app/harness/plain_words.py`, `backend/app/harness/plain_words.yaml`, `docs/WRITING.md`, `backend/tests/test_plain_words.py`, `backend/tests/test_glossary.py`
- Modify: `backend/app/schemas/coaching.py`, `backend/app/api/coaching.py`, `backend/app/api/deps.py`, `backend/app/main.py`, `backend/tests/test_api_owner.py`, `backend/tests/test_api_errors.py`

**Interfaces:**
- Produces:
  - `app.harness.glossary.GlossaryEntry(term: str, aliases: list[str], meaning: str, example: str)`, `GLOSSARY_PATH: Path`, `load_glossary(path: Path) -> list[GlossaryEntry]`
  - `app.harness.plain_words.PLAIN_WORDS_PATH: Path`, `load_plain_words(path: Path) -> dict[str, str]`(어려운 말 → 쉬운 말), `find_hard_words(text: str, words: Mapping[str, str]) -> list[str]`(나온 어려운 말, 목록 순서)
  - 스키마 `GlossaryTerm(ContractModel)`: `term`, `aliases`, `meaning`, `example`
  - `GET /api/v1/coaching/glossary` → `list[GlossaryTerm]`
  - `app.state.glossary: list[GlossaryEntry]`, 의존성 `Glossary`(deps.py)

- [ ] **Step 1: 실패하는 테스트**

`backend/tests/test_glossary.py`:

```python
import pytest
from pydantic import ValidationError

from app.harness.glossary import GLOSSARY_PATH, load_glossary
from app.harness.plain_words import PLAIN_WORDS_PATH, find_hard_words, load_plain_words


def _write(tmp_path, text):
    path = tmp_path / "g.yaml"
    path.write_text(text, encoding="utf-8")
    return path


def test_glossary_loads_and_has_ir_terms():
    terms = {e.term for e in load_glossary(GLOSSARY_PATH)}
    assert {"IR", "피치덱", "기업가치"} <= terms


def test_glossary_rejects_unknown_key(tmp_path):
    path = _write(tmp_path, "terms:\n  - {term: A, meaning: 뜻, example: 예, oops: 1}\n")
    with pytest.raises(ValidationError):
        load_glossary(path)


def test_glossary_rejects_repeated_spelling(tmp_path):
    path = _write(tmp_path, "terms:\n  - {term: A, aliases: [B], meaning: 뜻, example: 예}\n  - {term: B, meaning: 뜻, example: 예}\n")
    with pytest.raises(ValidationError, match="B"):
        load_glossary(path)


def test_plain_words_and_glossary_do_not_overlap():
    words = load_plain_words(PLAIN_WORDS_PATH)
    spellings = {s for e in load_glossary(GLOSSARY_PATH) for s in [e.term, *e.aliases]}
    assert not (set(words) & spellings)


def test_find_hard_words_in_list_order():
    words = {"생성": "만들기", "검증": "확인"}
    assert find_hard_words("검증하고 생성해요", words) == ["생성", "검증"]
    assert find_hard_words("만들어요", words) == []
```

`backend/tests/test_plain_words.py`(이 작업에서는 API 한 개만, 문구 검사는 작업 3~5가 더한다. 이 파일에 테스트를 더할 때 import는 언제나 파일 맨 위에 모은다):

```python
from app.main import create_app
from app.providers.mock import MockProvider
from tests.conftest import api_client


def test_glossary_endpoint():
    client = api_client(create_app(provider=MockProvider()), client_id=None)
    body = client.get("/api/v1/coaching/glossary").json()
    first = body[0]
    assert set(first) == {"term", "aliases", "meaning", "example"}
```

(`api_client`는 `tests/conftest.py`, 앱 만드는 법은 `tests/test_api.py` 첫 부분과 같다. 용어 목록은 owner가 필요 없는 경로라 `X-Client-Id` 없이도(`client_id=None`) 200이어야 한다.)

기존 경로 표 테스트에도 더한다: `tests/test_api_owner.py::test_task_routes_are_open_without_client_id`의 열린 경로 목록에 `/api/v1/coaching/glossary`, `tests/test_api_errors.py::test_each_route_declares_only_errors_it_can_return`의 표에 이 경로(오류 응답 없음 = 200·500만).

- [ ] **Step 2: 실패 확인** — `uv run --directory backend pytest tests/test_glossary.py tests/test_plain_words.py tests/test_api_owner.py tests/test_api_errors.py -q` → ImportError/404

- [ ] **Step 3: 구현**

`backend/app/harness/glossary.py`:

```python
"""공통 용어 풀이. 화면 글·AI 결과에 나온 용어를 프론트가 찾아 풀이창을 띄운다(app/harness/glossary.yaml).

"써도 되지만 풀이를 붙일 말"이다. 쓰지 말아야 할 말은 plain_words.yaml이다(둘이 겹치면 테스트가 실패한다).
모르는 키는 읽을 때 거부한다. 같은 표기(용어·다른 표기)가 두 항목에 있으면 거부한다.
"""
from pathlib import Path

import yaml
from pydantic import BaseModel, ConfigDict, Field, model_validator

GLOSSARY_PATH = Path(__file__).with_name("glossary.yaml")


class GlossaryEntry(BaseModel):
    model_config = ConfigDict(extra="forbid")

    term: str = Field(min_length=1)
    aliases: list[str] = Field(default_factory=list)  # 같은 뜻의 다른 표기(예: 밸류에이션)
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
```

`backend/app/harness/glossary.yaml`(IR부터. 풀이는 해요체 한두 문장, 팀 검토 대상):

```yaml
# 써도 되지만 처음 보는 사람에게 풀이가 필요한 말. 화면에서 누르면 풀이창이 뜬다.
# 쓰지 말아야 할 말은 plain_words.yaml에 둔다(둘에 같은 낱말이 있으면 테스트가 실패한다).
terms:
  - term: IR
    meaning: 투자자에게 회사를 소개하고 투자를 부탁하는 활동이에요. 보통 발표 자료와 발표를 함께 준비해요.
    example: 다음 달 IR에서 5분 동안 회사를 소개해요.
  - term: 피치덱
    aliases: [피칭 자료]
    meaning: 투자자 앞에서 발표할 때 쓰는 짧은 슬라이드 묶음이에요. 문제, 해결 방법, 시장, 팀, 투자 요청을 담아요.
    example: 피치덱은 보통 10장 안팎이에요.
  - term: 기업가치
    aliases: [밸류에이션]
    meaning: 투자자가 보기에 회사 전체가 얼마짜리인지 매긴 값이에요. 투자 금액에 따라 넘겨주는 지분 비율이 이 값으로 정해져요.
    example: 기업가치 30억 원에 3억 원을 투자받으면 지분 약 10%를 넘겨요.
  - term: 시장 규모
    meaning: 우리 제품을 살 수 있는 고객이 한 해에 쓰는 돈을 모두 더한 값이에요. 근거 자료와 함께 써야 믿을 수 있어요.
    example: 국내 반려동물 간식 시장 규모는 한 해 약 1조 원이에요.
  - term: 트랙션
    meaning: 지금까지 사업이 실제로 굴러간다는 증거예요. 가입자 수, 매출, 재구매율 같은 숫자로 보여 줘요.
    example: 출시 3개월 만에 유료 고객 120명이 생겼어요.
  - term: 시드
    aliases: [시드 투자]
    meaning: 회사를 막 시작할 때 받는 첫 투자예요. 제품을 만들고 첫 고객을 찾는 데 써요.
    example: 시드 3억 원으로 첫 제품을 만들었어요.
  - term: MVP
    meaning: 고객 반응을 보려고 꼭 필요한 기능만 넣어 먼저 만든 제품이에요.
    example: 예약 기능 하나만 있는 앱을 MVP로 내놓았어요.
  - term: 지분
    meaning: 회사를 나눠 가진 몫이에요. 투자를 받으면 투자자에게 지분 일부를 넘겨요.
    example: 창업자 둘이 지분을 절반씩 나눠 가졌어요.
  - term: 수익 구조
    aliases: [비즈니스 모델]
    meaning: 누가, 언제, 무엇에 돈을 내는지 정리한 것이에요.
    example: 매달 구독료를 받는 수익 구조예요.
```

`backend/app/harness/plain_words.py`:

```python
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
```

`backend/app/harness/plain_words.yaml`:

```yaml
# 화면·질문 문구에 쓰지 않는 어려운 말 → 바꿔 쓸 쉬운 말. 규칙은 docs/WRITING.md.
# 써도 되지만 풀이가 필요한 말은 glossary.yaml에 둔다.
words:
  생성: 만들기
  검증: 확인
  미확인: 확인 전
  입력값: 입력한 내용
```

`docs/WRITING.md`(쉬운 말 규칙. 짧게):

```markdown
# 화면 문구 쓰는 법

처음 쓰는 사람이 설명 없이 따라올 수 있게 쓴다. 화면 고정 문구, 정책의 질문·도움말, 과제 소개(`guide.yaml`), 용어 풀이(`glossary.yaml`)에 모두 적용한다.

1. 해요체로 쓴다. ("저장했어요", "골라 주세요")
2. 한 문장에는 한 가지 뜻만 담는다. 길어지면 나눈다.
3. 전문 용어 대신 쉬운 말을 쓴다. 바꿀 말 목록은 `backend/app/harness/plain_words.yaml`이고 테스트가 검사한다.
4. 꼭 써야 하는 용어(IR, 피치덱 등)는 `backend/app/harness/glossary.yaml`에 풀이를 둔다. 화면이 처음 나온 곳에 풀이 표시를 붙인다.
5. 버튼은 하는 일을 동사로 쓴다. ("결과 보기", "다시 만들기")
6. 사용자를 탓하지 않는다. 실패 문구는 무엇이 남아 있고 다음에 무엇을 하면 되는지 쓴다.

오류 응답 문구(`backend/app/core/messages.py`)는 지금 합니다체로 두고, 고칠 때 3번(어려운 말)만 지킨다.
```

스키마(`app/schemas/coaching.py`, `TaskSummary` 근처):

```python
class GlossaryTerm(ContractModel):
    term: str
    aliases: list[str]
    meaning: str
    example: str
```

`app/main.py`의 `create_app`에서 `app.state.registry` 줄 다음에:

```python
    app.state.glossary = load_glossary(GLOSSARY_PATH)  # 공통 용어 풀이(시작할 때 한 번 읽는다. 틀리면 시작 실패)
```

`app/api/deps.py`:

```python
def get_glossary(request: Request) -> list[GlossaryEntry]:
    return request.app.state.glossary

Glossary = Annotated[list[GlossaryEntry], Depends(get_glossary)]
```

`app/api/coaching.py`(`list_tasks` 바로 아래):

```python
@router.get("/glossary", response_model=list[GlossaryTerm])
def list_glossary(glossary: Glossary) -> list[GlossaryTerm]:
    """용어 풀이. 화면이 글 속 용어를 찾아 풀이창을 띄운다(순서는 glossary.yaml 그대로)."""
    return [GlossaryTerm(term=e.term, aliases=e.aliases, meaning=e.meaning, example=e.example) for e in glossary]
```

- [ ] **Step 4: 통과 확인** — 위 두 파일 + `tests/test_contract.py` 통과, 그다음 전체 `uv run --directory backend pytest -q`
- [ ] **Step 5: 커밋** — `git commit -m "용어 풀이·어려운 말 목록과 GET /glossary"`

---

### Task 2: 과제 소개(`guide.yaml`, 백엔드)

**Files:**
- Create: `backend/app/harness/guide.py`, `backend/app/harness/tasks/{business_plan,product_planning,branding,marketing_content,ir_pitch}/guide.yaml`, `backend/tests/fixtures/sample_task/guide.yaml`(테스트용 과제 폴더. 없으면 그 폴더로 하네스를 만드는 테스트 36곳이 실패한다), `backend/tests/test_guide.py`
- Modify: `backend/app/harness/base.py:315`, `backend/app/schemas/coaching.py`(`TaskSummary`), `backend/app/api/views.py`(`to_task_summary`), `backend/app/api/coaching.py`(`list_tasks`), `backend/tests/test_tasks.py`, `backend/tests/test_api_views.py`(`test_task_views_take_only_the_policy`가 `to_task_summary(policy, 2)`의 dict 전체를 비교한다 → `TaskGuide` 인자와 `guide` 키를 더한다)

**Interfaces:**
- Produces:
  - `app.harness.guide.TaskGuide(summary: str, when: list[str], receive: list[str], effort: str, prepare: list[str])`, `load_guide(path: Path) -> TaskGuide`(파일이 없으면 `FileNotFoundError` — 모든 과제에 있어야 한다)
  - `BaseHarness.guide: TaskGuide`
  - 스키마 `TaskGuideView(ContractModel)`: 같은 다섯 필드. `TaskSummary.guide: TaskGuideView`
  - `to_task_summary(policy: TaskPolicy, evidence_sources: int, guide: TaskGuide) -> TaskSummary`

- [ ] **Step 1: 실패하는 테스트**

`backend/tests/test_guide.py`:

```python
import pytest
from pydantic import ValidationError

from app.harness.guide import load_guide
from app.harness.registry import TASK_TYPES, TASKS_DIR
from app.main import create_app
from app.providers.mock import MockProvider
from tests.conftest import api_client


@pytest.mark.parametrize("task_type", TASK_TYPES)
def test_every_task_has_guide(task_type):
    guide = load_guide(TASKS_DIR / task_type / "guide.yaml")
    assert guide.summary and guide.when and guide.receive and guide.effort and guide.prepare


def test_guide_rejects_unknown_key(tmp_path):
    path = tmp_path / "guide.yaml"
    path.write_text("summary: a\nwhen: [b]\nreceive: [c]\neffort: d\nprepare: [e]\noops: 1\n", encoding="utf-8")
    with pytest.raises(ValidationError):
        load_guide(path)


def test_tasks_endpoint_carries_guide():
    tasks = api_client(create_app(provider=MockProvider())).get("/api/v1/coaching/tasks").json()
    ir = next(t for t in tasks if t["task_type"] == "ir_pitch")
    assert set(ir["guide"]) == {"summary", "when", "receive", "effort", "prepare"}
```

- [ ] **Step 2: 실패 확인** — `uv run --directory backend pytest tests/test_guide.py -q`

- [ ] **Step 3: 구현**

`backend/app/harness/guide.py`:

```python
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
```

`base.py` `__init__`의 `self.evidence = …` 다음 줄:

```python
        self.guide = load_guide(task_dir / "guide.yaml")  # 과제 소개(모든 과제에 있다)
```

스키마:

```python
class TaskGuideView(ContractModel):
    summary: str
    when: list[str]
    receive: list[str]
    effort: str
    prepare: list[str]
```

`TaskSummary`에 `guide: TaskGuideView  # '이게 뭐예요?' 과제 소개` 추가. `to_task_summary`에 `guide` 인자를 더하고 `guide=TaskGuideView(**guide.model_dump())`. `list_tasks`는 `to_task_summary(h.policy, len(h.evidence), h.guide)`.

`guide.yaml` 다섯 개(각 과제의 `policy.yaml`의 title·description·deliverable·fields를 읽고 그 과제에 맞게 쓴다. `docs/WRITING.md`와 `plain_words.yaml`을 지킨다). IR 예시:

```yaml
# 홈 카드·요청 화면의 '이게 뭐예요?' 창. 문구 규칙은 docs/WRITING.md.
summary: 투자자 앞에서 발표할 슬라이드별 원고를 함께 만들어요.
when:
  - 투자자나 심사위원 앞에서 회사를 처음 소개해야 할 때
  - 사업계획은 있는데 발표용으로 짧게 줄여야 할 때
receive:
  - 슬라이드 5~12장의 제목과 말할 원고
  - 한 줄 소개와 투자 요청 문장
  - 투자자가 물어볼 만한 질문과 답 준비
effort: 질문 3~5개에 답하면 돼요. 보통 5분 안팎 걸려요.
prepare:
  - 사업을 한 문장으로 소개한 글
  - 지금까지의 성과(고객 수, 매출 등)
  - 투자받고 싶은 금액과 쓸 곳
```

질문 수는 HANDOFF의 실제 질문 수(빠른/스탠다드/정밀: 사업계획·상품기획 3/4/4, 브랜딩·마케팅 3/3/3, IR 3/5/5)를 근거로 쓴다.

`tests/test_tasks.py`의 `test_policy_is_complete`에 한 줄: `assert registry.get(task_type).guide.summary`

`tests/fixtures/sample_task/guide.yaml`은 다섯 키를 가진 짧은 샘플(예: `summary: 테스트 과제예요.`, 목록은 한 줄씩).

- [ ] **Step 4: 통과 확인** — `uv run --directory backend pytest -q`(`test_contract.py` 포함)
- [ ] **Step 5: 커밋** — `git commit -m "과제 소개 guide.yaml과 TaskSummary.guide"`

---

### Task 3: 질문 도움말(`help`, 백엔드)과 정책 문구 검사

**Files:**
- Modify: `backend/app/harness/policy.py`(`FieldPolicy`), `backend/app/harness/tasks/ir_pitch/policy.yaml`, `backend/app/harness/tasks/business_plan/policy.yaml`(라벨 '검증 방법'), `backend/app/schemas/coaching.py`(`SessionView`), `backend/app/api/views.py`(`to_session_view`), `backend/tests/test_plain_words.py`, `backend/tests/test_api_views.py`
- 프론트: `schema.d.ts`는 `gen:api`를 돌려야 바뀌므로 작업 2~5 동안 프론트 빌드는 그대로 통과한다. 타입 생성과 픽스처는 작업 6이 한다(이 작업은 백엔드만).

**Interfaces:**
- Produces:
  - `app.harness.policy.FieldHelp(why: str, example: str)`, `FieldPolicy.help: FieldHelp | None = None`
  - 스키마 `QuestionHelpView(ContractModel)`: `why: str`, `example: str`
  - `SessionView.question_help: QuestionHelpView | None` — 걸린 질문 필드의 도움말(질문이 없거나 도움말이 없으면 null)
  - 순수 함수 `question_help(fields: Sequence[FieldPolicy], field_name: str | None) -> QuestionHelpView | None`(views.py). 정책에 없는 필드(정책에서 지운 뒤의 옛 세션)는 None

- [ ] **Step 1: 실패하는 테스트**

`backend/tests/test_api_views.py`에 더한다(`registry` 픽스처가 없으면 `test_tasks.py`처럼 `HarnessRegistry(MockProvider())`를 모듈 픽스처로 둔다):

```python
from app.api.views import question_help
from app.harness.policy import FieldHelp


def test_question_help_comes_from_policy(registry):
    harness = registry.get("ir_pitch")
    state = harness.start("반려동물 간식 구독")  # 첫 질문이 걸린다(Mock)
    field = harness.policy.field(state.pending_question.field)
    assert question_help(harness.policy.fields, field.name).why == field.help.why


def test_question_help_none_without_question(registry):
    assert question_help(registry.get("ir_pitch").policy.fields, None) is None


def test_question_help_none_for_removed_field(registry):
    assert question_help(registry.get("ir_pitch").policy.fields, "no_such_field") is None
```

(`harness.start`의 실제 시그니처와 첫 질문이 걸리는 방법은 `tests/test_tasks.py`·`tests/conftest.py`의 기존 사용을 따른다. 시작만으로 질문이 걸리지 않으면 기존 테스트가 쓰는 진단 단계 호출을 따라 한다.)

`tests/test_plain_words.py`에 더한다:

```python
import pytest

from app.harness.plain_words import PLAIN_WORDS_PATH, find_hard_words, load_plain_words
from app.harness.registry import TASK_TYPES, HarnessRegistry
from app.providers.mock import MockProvider

WORDS = load_plain_words(PLAIN_WORDS_PATH)


def _policy_texts(policy):
    for key in ("title", "description", "heading", "deliverable", "input_placeholder"):
        yield key, getattr(policy, key)
    yield from (("input_examples", e) for e in policy.input_examples)
    for f in policy.fields:
        if f.default:
            yield f.name, f.default
        yield f.name, f.label
        yield f.name, f.question
        for step in f.easier_questions:
            yield f.name, step.question
            yield from ((f.name, o) for o in step.options)
        yield from ((f.name, o) for o in f.options)
        if f.help:
            yield f.name, f.help.why
            yield f.name, f.help.example
    for s in policy.supplement_fields:
        yield s.name, s.label
        yield s.name, s.example


@pytest.mark.parametrize("task_type", TASK_TYPES)
def test_policy_texts_use_plain_words(task_type):
    policy = HarnessRegistry(MockProvider()).get(task_type).policy
    found = [(name, w, WORDS[w]) for name, text in _policy_texts(policy) for w in find_hard_words(text, WORDS)]
    assert not found, f"쉬운 말로 바꿔 주세요(어려운 말 → 쉬운 말): {found}"


def test_ir_fields_all_have_help():
    policy = HarnessRegistry(MockProvider()).get("ir_pitch").policy
    assert [f.name for f in policy.fields if f.kind.value != "default" and f.help is None] == []
```

- [ ] **Step 2: 실패 확인** — `uv run --directory backend pytest tests/test_plain_words.py -q` (business_plan '검증 방법'과 IR help 없음으로 실패)

- [ ] **Step 3: 구현**

`policy.py`(`FieldPolicy` 위):

```python
class FieldHelp(BaseModel):
    """질문 카드의 '왜 묻나요?'. 모르면 '아직 모르겠어요'를 눌러도 된다는 안내는 화면이 붙인다."""

    model_config = ConfigDict(extra="forbid")

    why: str = Field(min_length=1)  # 왜 묻는지
    example: str = Field(min_length=1)  # 답 예시 하나
```

`FieldPolicy`에 `help: FieldHelp | None = None  # '왜 묻나요?'(선택. IR부터 채운다)`.

`views.py`:

```python
def question_help(fields: Sequence[FieldPolicy], field_name: str | None) -> QuestionHelpView | None:
    """[순수] 걸린 질문 필드의 '왜 묻나요?'. 저장하지 않고 정책에서 매번 붙인다(정책을 고치면 바로 바뀐다).

    정책에서 지운 필드의 옛 질문이면 None(500이 되지 않게).
    """
    field = next((f for f in fields if f.name == field_name), None)
    if field is None or field.help is None:
        return None
    return QuestionHelpView(why=field.help.why, example=field.help.example)
```

`to_session_view`에 `question_help=question_help(harness.policy.fields, state.pending_question.field if state.pending_question else None)`, `SessionView`에 `question_help: QuestionHelpView | None  # 지금 질문의 '왜 묻나요?'`(`next_question` 바로 아래).

IR `policy.yaml`: 물을 수 있는 필드 9개 모두에 `help`(why 한두 문장 + example 한 줄, 해요체). 예:

```yaml
    help:
      why: 투자자는 첫 30초 안에 무슨 사업인지 알아야 다음 이야기를 들어요. 이 문장이 발표의 첫 슬라이드가 돼요.
      example: 바쁜 직장인에게 반려견 수제 간식을 매달 보내 주는 구독 서비스예요.
```

같은 파일의 질문·사다리 문구도 `docs/WRITING.md`로 다시 읽고, 어려운 말이 있으면 쉬운 말로 바꾼다(용어집에 있는 말은 그대로 써도 된다). business_plan 라벨 `검증 방법` → `확인 방법`. 라벨을 바꿔도 필드 `name`은 그대로라 시나리오·이어가기에 영향이 없다(라벨 문자열을 단언하는 테스트가 있으면 함께 고친다).

- [ ] **Step 4: 통과 확인** — `uv run --directory backend pytest -q`
- [ ] **Step 5: 커밋** — `git commit -m "질문 도움말 help와 정책 문구 쉬운 말 검사"`

---

### Task 4: AI 결과 쉬운 말 지침과 백엔드 화면 문구

**Files:**
- Create: `backend/app/harness/prompts/_plain_language.md`
- Modify: `backend/app/harness/prompts/_task.md`, `backend/app/core/messages.py`, `backend/app/core/state.py`(`SOURCE_LABELS`), `backend/app/harness/base.py:672`(`HarnessError("아직 생성된 결과가 없습니다.")` → `HarnessError(RESULT_NOT_READY_MESSAGE)`, 같은 뜻의 문구를 하나로), 검사가 가리키는 `tasks/*/evidence.yaml`·`tasks/*/validators.py`·`guide.yaml`·`glossary.yaml`(지금 알려진 곳: product_planning `evidence.yaml`의 '검증된'), `backend/tests/test_plain_words.py`, `backend/tests/test_tasks.py`

**Interfaces:**
- Consumes: `load_plain_words`, `find_hard_words`(작업 1)
- Produces: 모든 단계 system에 `## 쉽게 쓰기` 절

- [ ] **Step 1: 실패하는 테스트**

`tests/test_tasks.py`의 `test_every_stage_template_renders` 안(system 렌더 결과를 단언하는 곳)에 한 줄:

```python
    assert "## 쉽게 쓰기" in prompt.system
```

`tests/test_plain_words.py`에 더한다:

```python
from app.core import messages
from app.core.state import SOURCE_LABELS


def test_backend_visible_texts_use_plain_words():
    texts = [v for k, v in vars(messages).items() if k.isupper() and isinstance(v, str)]
    texts += list(SOURCE_LABELS.values())
    found = [(t, w) for t in texts for w in find_hard_words(t, WORDS)]
    assert not found, f"쉬운 말로 바꿔 주세요: {found}"


_KOREAN = re.compile(r"[가-힣]")


def validator_messages(source: str) -> list[str]:
    """validators.py에서 화면에 보이는 한국어 문자열(경고 문구·문구 틀, f-string의 고정 조각 포함).

    docstring(모듈·클래스·함수)과 리스트·튜플·집합 리터럴 안의 문자열(term_rule에 넘기는 금지어 목록 —
    AI 출력에서 찾을 말이지 화면 문구가 아니다)은 뺀다.
    """
    tree = ast.parse(source)
    skipped: set[int] = set()
    for node in ast.walk(tree):
        if isinstance(node, (ast.Module, ast.ClassDef, ast.FunctionDef, ast.AsyncFunctionDef)) and ast.get_docstring(node) is not None:
            skipped.add(id(node.body[0].value))
        if isinstance(node, (ast.List, ast.Tuple, ast.Set)):
            skipped.update(id(e) for e in node.elts)
    return [
        n.value
        for n in ast.walk(tree)
        if isinstance(n, ast.Constant) and isinstance(n.value, str) and id(n) not in skipped and _KOREAN.search(n.value)
    ]


def test_validator_messages_skip_docstrings_and_term_lists():
    source = 'def f():\n    """검증 규칙"""\n    terms = ["검증된"]\n    return f"확인해 주세요 {x}"\n'
    assert validator_messages(source) == ["확인해 주세요 "]


@pytest.mark.parametrize("task_type", TASK_TYPES)
def test_task_data_texts_use_plain_words(task_type):
    """과제 소개·근거 자료 점검 문구·검증 경고 문구(사람이 쓰고 화면에 보이는 글)."""
    harness = HarnessRegistry(MockProvider()).get(task_type)
    guide = harness.guide
    texts = [guide.summary, guide.effort, *guide.when, *guide.receive, *guide.prepare]
    for source in harness.evidence:
        if source.record:
            texts += [source.record.title, source.record.text, source.record.note, source.record.caution]
    validators = TASKS_DIR / task_type / "validators.py"
    if validators.exists():
        texts += validator_messages(validators.read_text(encoding="utf-8"))
    found = [(t, w) for t in texts for w in find_hard_words(t, WORDS)]
    assert not found, f"쉬운 말로 바꿔 주세요: {found}"


def test_glossary_texts_use_plain_words():
    texts = [t for e in load_glossary(GLOSSARY_PATH) for t in (e.meaning, e.example)]
    found = [(t, w) for t in texts for w in find_hard_words(t, WORDS)]
    assert not found, f"쉬운 말로 바꿔 주세요: {found}"
```

- [ ] **Step 2: 실패 확인** — `uv run --directory backend pytest tests/test_plain_words.py tests/test_tasks.py -q`

- [ ] **Step 3: 구현**

`_plain_language.md`:

```markdown
## 쉽게 쓰기
- 이 결과는 이 분야를 처음 해 보는 사람이 읽는다. 짧은 문장으로 쓰고 한 문장에는 한 가지 뜻만 담는다.
- 쉬운 말로 바꿀 수 있는 전문 용어는 쉬운 말로 쓴다. 꼭 써야 하는 전문 용어는 처음 쓸 때 괄호 안에 짧은 풀이를 붙인다.
- 숫자와 예시로 구체적으로 쓴다.
```

`_task.md` 끝(`{% include "_untrusted.md" %}` 다음 줄 사이에 빈 줄 하나, 빈 줄 두 개 연속 금지):

```
{% include "_plain_language.md" %}
```

(이 작업에서 `test_plain_words.py` 맨 위 import에 `ast`, `re`, `TASKS_DIR`, `GLOSSARY_PATH`·`load_glossary`, `messages`, `SOURCE_LABELS`를 더한다.)

`messages.py` `RESULT_NOT_READY_MESSAGE = "아직 만든 결과가 없습니다."`(`base.py:672`도 이 상수를 쓴다), `SOURCE_LABELS[InfoSource.USER_SUPPLEMENT] = "사용자 입력 · 확인 전"`. 이 두 문자열을 그대로 단언하는 테스트·프론트 픽스처가 있으면 `grep -rn "검증 전\|생성된 결과" backend frontend/src`로 찾아 함께 고친다. 프롬프트의 system 줄이 출력에 그대로 나오면 막는 검사(`leaked_lines`, 20자 이상)는 바뀐 지침 줄에도 그대로 적용된다.

- [ ] **Step 4: 통과 확인** — `uv run --directory backend pytest -q`
- [ ] **Step 5: 커밋** — `git commit -m "AI 결과 쉬운 말 지침과 백엔드 문구"`

---

### Task 5: 프론트 화면 문구 검사와 손보기

**Files:**
- Modify: `backend/tests/test_plain_words.py`, 그리고 검사가 가리키는 프론트 파일(지금 알려진 곳: `frontend/src/components/SupplementForm.tsx`, `SupplementPanel.tsx`, `ResultDocument.tsx`, `lib/supplements.ts`, `lib/documentHtml.ts`, `lib/documentDocx.ts`, `screens/GenerationScreens.tsx`, `screens/EvidenceScreen.tsx`), 그 문구를 단언하는 프론트 테스트

**Interfaces:**
- Consumes: `load_plain_words`, `find_hard_words`(작업 1)
- Produces: `visible_strings(source: str) -> list[str]`(테스트 파일 안의 도우미)

- [ ] **Step 1: 실패하는 테스트** — `tests/test_plain_words.py`에 더한다(맨 위 import에는 `from pathlib import Path`만 더한다. `re`는 작업 4가 이미 넣었다):

```python
FRONTEND_SRC = Path(__file__).resolve().parents[2] / "frontend" / "src"
SKIP_DIRS = {"preview", "testing", "acceptance"}
_COMMENT = re.compile(r"/\*.*?\*/|//[^\n]*", re.S)
_STRING = re.compile(r'"([^"\n]*)"|`([^`]*)`|[>}]([^<>{}]+)[<{]')


def visible_strings(source: str) -> list[str]:
    """주석을 뺀 소스의 문자열·템플릿 문자열·JSX 글(사용자에게 보일 수 있는 글)."""
    code = _COMMENT.sub("", source)
    return [next(g for g in m.groups() if g is not None) for m in _STRING.finditer(code)]


def _frontend_sources():
    for path in sorted(FRONTEND_SRC.rglob("*.ts*")):
        rel = path.relative_to(FRONTEND_SRC)
        if rel.parts[0] in SKIP_DIRS or ".test." in path.name or path.name == "schema.d.ts":
            continue
        yield rel, path.read_text(encoding="utf-8")


def test_visible_strings_skips_comments():
    assert visible_strings('// "생성"\nconst a = "만들기"; /* `검증` */ <p>확인</p>') == ["만들기", "확인"]
    assert "결과 " in visible_strings("<p>결과 {n}개</p>")


def test_frontend_texts_use_plain_words():
    found = [
        (str(rel), text, w, WORDS[w])
        for rel, source in _frontend_sources()
        for text in visible_strings(source)
        for w in find_hard_words(text, WORDS)
    ]
    assert not found, "쉬운 말로 바꿔 주세요(파일, 글, 어려운 말, 쉬운 말):\n" + "\n".join(map(str, found))
```

주석 제거 정규식은 문자열 안의 `//`(예: `"https://…"`)도 지울 수 있다. 그 경우 그 문자열은 검사에서 빠질 뿐이므로(오탐이 아니라 놓침) 그대로 둔다. 오탐(식별자·CSS 클래스가 걸림)이 나면 정규식이 아니라 그 문자열이 정말 화면에 보이는지 확인하고, 보이지 않으면 목록에 예외를 두지 말고 이유를 보고한다.

- [ ] **Step 2: 실패 확인** — `uv run --directory backend pytest tests/test_plain_words.py -q` → 고칠 곳 목록이 나온다

- [ ] **Step 3: 손보기** — 목록의 글을 `docs/WRITING.md`에 맞게 고친다(뜻은 그대로). 예:
  - '초안 생성 중' → '초안 만드는 중', '초안 생성 실패' → '초안을 만들지 못했어요', '생성을 완료하지 못했어요…' → '초안을 끝까지 만들지 못했어요. 입력한 내용은 그대로 있으니 다시 시도해 주세요.'
  - '미확인 정보 채우기' → '확인 전 정보 채우기', placeholder '미확인' → '확인 전', 버튼 '미확인으로' → '확인 전으로'
  - '보완 정보 · 사용자 입력 / 검증 전'(화면·HTML·Word 세 곳) → '보완 정보 · 사용자 입력 / 확인 전'
  - '입력값은 사용자 제공 정보입니다…' → '직접 입력한 정보예요. 예시를 골라도 사실인지 확인한 것은 아니에요.'
  - `ALL_FILLED_NOTE` → '모든 항목을 채웠어요. 사실인지 확인한 것은 아니에요.', `미확인: …` → `확인 전: …`
  - 근거 자료 화면 '…이 결과의 검증은 구분합니다' → '…이 결과를 확인한 것은 아니에요'
  그 문구를 단언하는 프론트 테스트(`grep -rn` 으로 찾는다)를 같이 고친다. 미리보기 프레임 이름(`preview/frames.tsx`)은 디자이너용이라 검사 밖이지만 같은 말로 맞춰도 된다.

- [ ] **Step 4: 통과 확인** — `uv run --directory backend pytest -q`, `npm --prefix frontend test`, `npm --prefix frontend run build`
- [ ] **Step 5: 커밋** — `git commit -m "화면 문구 쉬운 말 검사와 손보기"`

---

### Task 6: 용어 풀이·'왜 묻나요?'(프론트)

**Files:**
- Create: `frontend/src/lib/terms.ts`, `frontend/src/lib/terms.test.ts`, `frontend/src/components/TermText.tsx`(`TermText`·`TermPopover`), `frontend/src/components/QuestionHelp.tsx`(`QuestionHelpBody`)
- Modify: `frontend/src/api/schema.d.ts`(생성), `frontend/src/api/types.ts`(`GlossaryTerm`, `QuestionHelpView`, `TaskGuideView` 내보내기 — 기존 내보내기 방식을 따른다), `frontend/src/api/coaching.ts`, `frontend/src/app/state.ts`, `frontend/src/app/screenModel.ts`(질문 모델 `helpOpen`), `frontend/src/app/App.tsx`, `frontend/src/app/view.tsx`(`ViewProps.glossary`), `frontend/src/components/QuestionCard.tsx`, `frontend/src/components/ResultDocument.tsx`, `ResultDocument`를 쓰는 화면(`screens/ResultScreen.tsx`, `VersionScreen.tsx`, `SavedScreen.tsx` 중 쓰는 곳), `frontend/src/app/view.test.tsx`, `frontend/src/testing/factories.ts`, `frontend/src/preview/{fixtures.ts,frames.tsx}`, `frontend/src/styles/*.css`(기본 모양, 값은 토큰)

**Interfaces:**
- Consumes: `GET /api/v1/coaching/glossary`(작업 1), `SessionView.question_help`(작업 3), `TaskSummary.guide`(작업 2, 이 작업에서는 픽스처만 채운다)
- Produces:
  - `lib/terms.ts`: `type Piece = { kind: "text"; text: string } | { kind: "term"; text: string; entry: GlossaryTerm }`; `markTerms(text: string, glossary: GlossaryTerm[], skip?: ReadonlySet<string>): Piece[]`(skip은 대표 용어 `term`); `markSection(texts: string[], glossary: GlossaryTerm[]): Piece[][]`(섹션 안 여러 글에서 같은 용어는 처음 한 번만)
  - `api/coaching.ts`: `getGlossary(): Promise<ApiResult<GlossaryTerm[]>>`
  - 상태: `AppState.glossary: GlossaryTerm[]`(처음 `[]`), 액션 `{ type: "glossaryLoaded"; glossary: GlossaryTerm[] }`
  - 부품(모두 props만): `TermText({ pieces }: { pieces: Piece[] })`(풀이창 열림만 부품 상태), `TermPopover({ entry }: { entry: GlossaryTerm })`, `QuestionHelpBody({ help, whyPieces }: { help: QuestionHelpView; whyPieces: Piece[] })`(why는 용어 표시한 조각으로 받는다)
  - 화면 모델 `question`에 `helpOpen: boolean`(screenModel은 언제나 `false`, 미리보기만 `true`)
  - `QuestionCard` props 추가: `help: QuestionHelpView | null`, `helpOpen: boolean`(처음 열림), `glossary: GlossaryTerm[]`
  - `ResultDocument` props 추가(`DocumentContent` 밖, 따로): `glossary: GlossaryTerm[]`
  - `ViewProps`에 `glossary: GlossaryTerm[]`(App은 `state.glossary`, 미리보기는 `PREVIEW_GLOSSARY`)
  - `renderScreen(model: ScreenModel, busy: boolean, on: Handlers, glossary: GlossaryTerm[])`(네 번째 인자 추가, 기본값 없음. `app/view.test.tsx`에서 인자 셋으로 부르는 곳 12곳을 모두 `[]`를 넘기게 고친다)

- [ ] **Step 1: 실패하는 테스트** — `lib/terms.test.ts`:

```ts
import { describe, expect, it } from "vitest";

import type { GlossaryTerm } from "../api/types";
import { markSection, markTerms } from "./terms";

const IR: GlossaryTerm = { term: "IR", aliases: [], meaning: "투자 설명", example: "예" };
const VALUE: GlossaryTerm = { term: "기업가치", aliases: ["밸류에이션"], meaning: "회사 값", example: "예" };
const MARKET: GlossaryTerm = { term: "시장", aliases: [], meaning: "짧은 용어", example: "예" };
const SIZE: GlossaryTerm = { term: "시장 규모", aliases: [], meaning: "긴 용어", example: "예" };
const G = [IR, VALUE, MARKET, SIZE];

describe("markTerms", () => {
  it("용어를 조각으로 나눈다", () => {
    expect(markTerms("다음 IR 준비", G)).toEqual([
      { kind: "text", text: "다음 " },
      { kind: "term", text: "IR", entry: IR },
      { kind: "text", text: " 준비" },
    ]);
  });
  it("다른 표기도 대표 용어로 묶는다", () => {
    expect(markTerms("밸류에이션", G)).toEqual([{ kind: "term", text: "밸류에이션", entry: VALUE }]);
  });
  it("긴 용어가 먼저다", () => {
    expect(markTerms("시장 규모", G)).toEqual([{ kind: "term", text: "시장 규모", entry: SIZE }]);
  });
  it("같은 용어는 처음 한 번만", () => {
    expect(markTerms("IR 그리고 IR", G).filter((p) => p.kind === "term")).toHaveLength(1);
  });
  it("라틴 문자 용어는 단어 안에서 맞지 않는다", () => {
    expect(markTerms("FIRST", G)).toEqual([{ kind: "text", text: "FIRST" }]);
  });
  it("skip에 있는 용어는 표시하지 않는다", () => {
    expect(markTerms("IR", G, new Set(["IR"]))).toEqual([{ kind: "text", text: "IR" }]);
  });
  it("용어가 없으면 글 하나", () => {
    expect(markTerms("그냥 글", [])).toEqual([{ kind: "text", text: "그냥 글" }]);
  });
});

describe("markSection", () => {
  it("섹션 안 여러 글에서 처음 한 번만", () => {
    const [first, second] = markSection(["IR 첫 글", "IR 둘째 글"], G);
    expect(first.some((p) => p.kind === "term")).toBe(true);
    expect(second.some((p) => p.kind === "term")).toBe(false);
  });
});
```

그 밖의 테스트:
- `app/state.test.ts`: `glossaryLoaded`가 `glossary`를 바꾼다.
- `app/screenModel.test.ts`: 질문 화면 모델의 `helpOpen`은 `false`.
- `components/components.test.tsx`(기존 문자열 렌더 방식): `QuestionCard`가 `help`가 있으면 '왜 묻나요?' 버튼(`aria-expanded="false"`)을 그리고 없으면 그리지 않는다, `helpOpen: true`면 `QuestionHelpBody` 내용(why·예시·'아직 모르겠어요' 안내)이 보인다. `TermText`는 용어 조각을 버튼(`aria-expanded="false"`)으로 그린다. `TermPopover`는 용어·풀이·예시를 그린다.
- `app/view.test.tsx`: `AppView`에 `glossary`를 넘겨도 기존 단언이 그대로 통과하도록 호출부를 고친다.

- [ ] **Step 2: 실패 확인** — `npm --prefix frontend test`

- [ ] **Step 3: 구현**

먼저 `npm --prefix frontend run gen:api`. 빌드가 내는 타입 오류(픽스처·팩토리의 `question_help`·`guide` 빠짐)를 채운다: `testing/factories.ts`·`preview/fixtures.ts`의 `SessionView`에 `question_help: null`(IR 질문 픽스처는 값), `TaskSummary`에 `guide`(과제마다 짧은 샘플), `fixtures.ts`에 `PREVIEW_GLOSSARY`(IR·피치덱·기업가치 세 항목).

`lib/terms.ts`:

```ts
import type { GlossaryTerm } from "../api/types";

export type Piece = { kind: "text"; text: string } | { kind: "term"; text: string; entry: GlossaryTerm };

const LATIN = /^[A-Za-z0-9]+$/;
const WORD_CHAR = /[A-Za-z0-9]/;

function spellings(glossary: GlossaryTerm[]): { spelling: string; entry: GlossaryTerm }[] {
  return glossary
    .flatMap((entry) => [entry.term, ...entry.aliases].map((spelling) => ({ spelling, entry })))
    .sort((a, b) => b.spelling.length - a.spelling.length); // 긴 표기가 먼저(시장 규모 > 시장)
}

function isWholeWord(text: string, at: number, spelling: string): boolean {
  if (!LATIN.test(spelling)) return true;
  const before = text[at - 1] ?? "";
  const after = text[at + spelling.length] ?? "";
  return !WORD_CHAR.test(before) && !WORD_CHAR.test(after);
}

/** [순수] 글을 글 조각·용어 조각으로 나눈다. 같은 용어는 처음 한 번만, skip에 있는 용어(대표 이름)는 표시하지 않는다. */
export function markTerms(text: string, glossary: GlossaryTerm[], skip: ReadonlySet<string> = new Set()): Piece[] {
  const candidates = spellings(glossary);
  const seen = new Set(skip);
  const pieces: Piece[] = [];
  let plain = "";
  let i = 0;
  while (i < text.length) {
    const hit = candidates.find((c) => !seen.has(c.entry.term) && text.startsWith(c.spelling, i) && isWholeWord(text, i, c.spelling));
    if (hit) {
      if (plain) pieces.push({ kind: "text", text: plain });
      plain = "";
      pieces.push({ kind: "term", text: hit.spelling, entry: hit.entry });
      seen.add(hit.entry.term);
      i += hit.spelling.length;
    } else {
      plain += text[i];
      i += 1;
    }
  }
  if (plain || pieces.length === 0) pieces.push({ kind: "text", text: plain });
  return pieces;
}

/** [순수] 한 섹션의 여러 글. 앞 글에서 표시한 용어는 뒤 글에서 표시하지 않는다. */
export function markSection(texts: string[], glossary: GlossaryTerm[]): Piece[][] {
  const seen = new Set<string>();
  return texts.map((text) => {
    const pieces = markTerms(text, glossary, seen);
    for (const p of pieces) if (p.kind === "term") seen.add(p.entry.term);
    return pieces;
  });
}
```

`components/TermText.tsx`(풀이창 열림은 부품 상태. 모바일은 탭 = 클릭이라 같은 버튼. 펼친 내용은 `TermPopover`로 나눠 미리보기가 직접 그린다):

```tsx
import { useState } from "react";

import type { GlossaryTerm } from "../api/types";
import type { Piece } from "../lib/terms";

/** 용어 풀이창 내용. */
export function TermPopover({ entry }: { entry: GlossaryTerm }) {
  return (
    <span className="term-pop" role="note">
      <strong>{entry.term}</strong> {entry.meaning} <span className="muted">{`예: ${entry.example}`}</span>
    </span>
  );
}

/** 용어 조각은 누르면 풀이창이 열리는 버튼이다. 같은 글 안에서는 풀이창 하나만 연다. */
export function TermText({ pieces }: { pieces: Piece[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      {pieces.map((piece, i) => {
        if (piece.kind === "text") return <span key={i}>{piece.text}</span>;
        const expanded = open === i;
        return (
          <span key={i} className="term-wrap">
            <button type="button" className="term" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : i)}>
              {piece.text}
            </button>
            {expanded && <TermPopover entry={piece.entry} />}
          </span>
        );
      })}
    </>
  );
}
```

`components/QuestionHelp.tsx`의 `QuestionHelpBody({ help, whyPieces })`: why(`<TermText pieces={whyPieces} />`), `예: {help.example}`, "잘 모르겠으면 '아직 모르겠어요'를 눌러도 돼요."

`QuestionCard`:
- `const [textPieces, whyPieces] = markSection([question.text, help?.why ?? ""], glossary)` — 질문 글에서 표시한 용어는 도움말에서 다시 표시하지 않는다.
- `<h1><TermText pieces={textPieces} /></h1>`
- `help`가 있으면 `questionHint` 문단 아래에 '왜 묻나요?' 버튼(`aria-expanded`, 처음 값 `helpOpen`, `useState(helpOpen)`)과 펼친 `QuestionHelpBody`.

`ResultDocument`: 섹션마다 글 블록의 `text`를 모아 `markSection`, `Blocks`의 `<p>`를 `<p><TermText pieces={…} /></p>`로. 이미지 블록·근거 기록·가정 표는 바꾸지 않는다. 결과 문서를 그리는 화면에 `glossary` prop을 더한다.

`view.tsx`: `ViewProps`에 `glossary: GlossaryTerm[]`, `renderScreen(model, busy, on, glossary)`이 질문 카드·결과 문서를 그리는 화면에만 넘긴다. 질문 화면은 `QuestionCard`에 `help={model.session.question_help}`, `helpOpen={model.helpOpen}`. `App.tsx`는 `glossary={state.glossary}`, `preview/frames.tsx`의 `frame`·`dialogFrame`은 `PREVIEW_GLOSSARY`.

`api/coaching.ts`: `export function getGlossary(): Promise<ApiResult<GlossaryTerm[]>> { return api.GET(\`${BASE}/glossary\`); }`.

`state.ts`: `glossary: GlossaryTerm[]`(초기 `[]`), `case "glossaryLoaded": return { ...state, glossary: action.glossary };`(요청 번호 없이 받는다).

`App.tsx`(시작할 때 한 번 부르고, 실패했으면 과제 목록이 온 뒤 한 번 더. 모두 실패해도 알림 없이 표시만 빠진다):

```tsx
  // 용어 풀이는 화면 불러오기와 따로 받는다. 실패하면 표시만 빠진다(알림 없음).
  // 렌더가 깨어나는 동안 첫 요청이 실패할 수 있어, 실패했으면 과제 목록이 온 뒤에 한 번 더 받는다(모두 합쳐 최대 두 번).
  const glossaryPending = useRef(false); // 받는 중(StrictMode의 effect 두 번 실행에도 한 번만 부른다)
  const [glossaryFailures, setGlossaryFailures] = useState(0); // 실패하면 늘려 effect를 다시 돌린다
  const [glossaryDone, setGlossaryDone] = useState(false); // 성공했다(빈 목록이어도 다시 부르지 않는다)
  const tasksArrived = state.tasks !== null;
  useEffect(() => {
    if (glossaryDone || glossaryPending.current || glossaryFailures >= (tasksArrived ? 2 : 1)) return;
    glossaryPending.current = true;
    void getGlossary()
      .then(toOutcome)
      .then((outcome) => {
        if (outcome.ok) dispatch({ type: "glossaryLoaded", glossary: outcome.data });
        return outcome.ok;
      })
      .catch(() => false)
      .then((ok) => {
        glossaryPending.current = false;
        if (ok) setGlossaryDone(true);
        else setGlossaryFailures((n) => n + 1);
      });
  }, [glossaryDone, glossaryFailures, tasksArrived]);
```

(`toOutcome`은 `api/client.ts`. 연결 예외도 삼킨다. 첫 요청이 끝나기 전에 과제 목록이 와도 `glossaryPending`이 두 번째 요청을 막는다. 과제 목록이 오기 전에 실패하면 실패 1이라 멈췄다가, 과제 목록이 오면 한 번 더 부른다. 과제 목록이 온 뒤 첫 요청이 실패해도 실패 1 < 2라 한 번 더 부른다.)

CSS(공통 부품 CSS 파일): `.term`은 점선 밑줄 글자 버튼(배경 없음, 글자색 상속), `.term-pop`은 아래에 뜨는 작은 상자(배경·테두리·모서리·글자 크기는 `var(--…)`), 좁은 폭에서 가로 넘침 없게 `max-width: 100%`.

미리보기(`frames.tsx`, 데스크톱·390px 모두 보이게 기존 프레임 규칙을 따른다):
- `question-help`: IR 질문, 화면 모델 `helpOpen: true`(도움말 펼침).
- `result-terms`: IR 결과, 용어 표시(풀이창 닫힘).
- `term-popover`: 새 도우미 `partFrame(id, title, content: JSX.Element)` — 프레임 안에 부품 하나를 그린다. 내용은 용어 표시가 있는 문장 한 줄과 그 아래 `<TermPopover entry={PREVIEW_GLOSSARY[0]} />`.

- [ ] **Step 4: 통과 확인** — `npm --prefix frontend test`, `npm --prefix frontend run build`, `uv run --directory backend pytest -q`(작업 5 검사가 새 문구도 본다)
- [ ] **Step 5: 커밋** — `git commit -m "용어 풀이창과 질문 '왜 묻나요?'"`

---

### Task 7: 과제 소개 창(프론트)

**Files:**
- Create: `frontend/src/lib/guide.ts`, `frontend/src/lib/guide.test.ts`, `frontend/src/components/GuideDialog.tsx`(`GuideDialog`·`GuideContent`)
- Modify: `frontend/src/screens/HomeScreen.tsx`, `frontend/src/screens/RequestScreen.tsx`, `frontend/src/app/{state.ts,screenModel.ts,view.tsx,App.tsx,handlers.ts}`, 각 테스트, `frontend/src/preview/frames.tsx`, CSS

**Interfaces:**
- Consumes: `TaskSummary.guide`(작업 2), `KeyValueStore`(`lib/storage.ts`)
- Produces:
  - `lib/guide.ts`: `guideSeenKey(task: string): string`(= `ax.guide-seen.${task}`), `readGuideSeen(storage: KeyValueStore | null, task: string): boolean`(저장소가 없거나 예외면 `true` — 자동으로 열지 않는다), `writeGuideSeen(storage: KeyValueStore | null, task: string): void`(예외 무시)
  - 상태: `AppState.guideSeen: Record<string, boolean>`(처음 `{}`), 액션 `{ type: "guideSeenLoaded"; task: string; seen: boolean }`, `{ type: "guideClosed"; task: string }`(→ `seen: true`)
  - 화면 모델 `request`에 `guideAutoOpen: boolean`(= `state.guideSeen[task] === false`)
  - `GuideContent({ title, guide, titleId }: { title: string; guide: TaskGuideView; titleId: string })`(본문만, 미리보기 `dialogFrame`이 직접 그린다), `GuideDialog({ title, guide, open, onClose }: { title: string; guide: TaskGuideView; open: boolean; onClose: () => void })`
  - `RequestScreen` props 추가: `guideAutoOpen: boolean`, `onGuideClosed: () => void`
  - handlers 의존성에 `markGuideSeen: (task: string) => void`를 주입(App: `(task) => writeGuideSeen(storage, task)`, 기존 `saveDraft` 주입과 같은 모양). `on.guideClosed(task)`는 `markGuideSeen(task)`를 부르고 `{ type: "guideClosed", task }`를 보낸다.

- [ ] **Step 1: 실패하는 테스트** — `lib/guide.test.ts`:

```ts
import { describe, expect, it } from "vitest";

import { guideSeenKey, readGuideSeen, writeGuideSeen } from "./guide";

function memory(): Storage {
  const map = new Map<string, string>();
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => void map.set(k, v), removeItem: (k) => void map.delete(k) } as Storage;
}

describe("guide seen", () => {
  it("처음에는 보지 않았다", () => expect(readGuideSeen(memory(), "ir_pitch")).toBe(false));
  it("쓰면 본 것이다", () => {
    const s = memory();
    writeGuideSeen(s, "ir_pitch");
    expect(readGuideSeen(s, "ir_pitch")).toBe(true);
    expect(readGuideSeen(s, "branding")).toBe(false);
  });
  it("저장소가 없으면 자동으로 열지 않는다", () => expect(readGuideSeen(null, "ir_pitch")).toBe(true));
  it("읽기 예외도 자동으로 열지 않는다", () => {
    const broken = { getItem: () => { throw new Error("x"); } } as unknown as Storage;
    expect(readGuideSeen(broken, "ir_pitch")).toBe(true);
  });
  it("쓰기 예외는 삼킨다", () => {
    const broken = { setItem: () => { throw new Error("x"); } } as unknown as Storage;
    expect(() => writeGuideSeen(broken, "ir_pitch")).not.toThrow();
  });
  it("키", () => expect(guideSeenKey("ir_pitch")).toBe("ax.guide-seen.ir_pitch"));
});
```

그 밖의 테스트:
- `state.test.ts`: `guideSeenLoaded`·`guideClosed`.
- `screenModel.test.ts`: 요청 화면의 `guideAutoOpen`은 `guideSeen[task] === false`일 때만 참(값이 없으면 거짓).
- `components.test.tsx`: `HomeScreen`이 과제 카드마다 '이게 뭐예요?' 버튼을 그린다. `GuideContent`가 `summary`·`effort`와 목록 세 개, 제목 '이런 작업이에요 · {title}'을 그린다.
- `handlers.test.ts`: `guideClosed("ir_pitch")`가 주입한 `markGuideSeen`을 `"ir_pitch"`로 부르고 `guideClosed` 액션을 보낸다.

- [ ] **Step 2: 실패 확인** — `npm --prefix frontend test`

- [ ] **Step 3: 구현**

`lib/guide.ts`:

```ts
import type { KeyValueStore } from "./storage";

export function guideSeenKey(task: string): string {
  return `ax.guide-seen.${task}`;
}

/** 과제 소개를 본 적이 있나. 저장소를 못 쓰면 본 것으로 친다(매번 자동으로 열리지 않게). */
export function readGuideSeen(storage: KeyValueStore | null, task: string): boolean {
  if (storage === null) return true;
  try {
    return storage.getItem(guideSeenKey(task)) !== null;
  } catch {
    return true;
  }
}

export function writeGuideSeen(storage: KeyValueStore | null, task: string): void {
  try {
    storage?.setItem(guideSeenKey(task), "1");
  } catch {
    // 저장하지 못해도 화면은 그대로다(다음 방문에 한 번 더 열릴 수 있다)
  }
}
```

`GuideContent`: 제목 `이런 작업이에요 · {title}`(조사가 필요 없는 문구, `id={titleId}`), `summary`, '이럴 때 써요'(`when`), '이런 걸 받아요'(`receive`), `effort`, '준비하면 좋아요'(`prepare`). `GuideDialog`는 `SupplementPanel.tsx`·`WorkItemDialogs.tsx`의 `<dialog>` 여닫기 방식(ref·`showModal`·닫을 때 콜백·포커스 복귀)을 그대로 따르고, 안에 `GuideContent`와 닫기 버튼 '알겠어요'.

`HomeScreen`: 카드마다 '이게 뭐예요?' 글자 버튼, 연 과제는 부품 상태(`useState<string | null>(null)`), 창 하나를 `GuideDialog`로. 홈에서 연 것은 첫 방문 기록과 상관없다.

`RequestScreen`: 제목 옆 '이게 뭐예요?' 버튼. `const [manual, setManual] = useState(false); const open = guideAutoOpen || manual;` 닫으면 `setManual(false); onGuideClosed();`. `view.tsx`가 `onGuideClosed={() => on.guideClosed(model.task.task_type)}`, `guideAutoOpen={model.guideAutoOpen}`.

`App.tsx`: 과제 화면에 들어오면 아직 읽지 않은 과제의 본 기록을 읽는다(`drafts` 읽는 effect와 같은 모양), 그리고 `makeHandlers`에 `markGuideSeen: (task) => writeGuideSeen(storage, task)`를 넘긴다:

```tsx
  useEffect(() => {
    if (task !== null && !(task in state.guideSeen)) {
      dispatch({ type: "guideSeenLoaded", task, seen: readGuideSeen(storage, task) });
    }
  }, [task, state.guideSeen, storage]);
```

미리보기의 `NOOP_HANDLERS`에도 `guideClosed`를 더한다. 프레임: `guide-home`(홈, 창 닫힘), `guide-dialog`(IR 소개 창 열림, `dialogFrame(…, (titleId) => <GuideContent title=… guide=… titleId={titleId} />)`). 기존 요청 화면 프레임은 `guideAutoOpen: false`. 데스크톱·390px 모두 기존 프레임 규칙대로 보인다.

- [ ] **Step 4: 통과 확인** — `npm --prefix frontend test`, `npm --prefix frontend run build`, `uv run --directory backend pytest -q`(새 문구 검사)
- [ ] **Step 5: 커밋** — `git commit -m "과제 소개 창(첫 방문 자동 열기)"`

---

### Task 8: 인수 테스트 TC11과 문서

**Files:**
- Create: `backend/tests/acceptance/test_tc11_explain.py`
- Modify: `docs/test-cases.yaml`, `docs/TEST-CASES.xlsx`(스크립트로), `CLAUDE.md`, `docs/HANDOFF.md`, `docs/WBS.xlsx`(스크립트로), `docs/superpowers/specs/2026-11-27-usability-feedback-design.md`(상태 줄)

**Interfaces:**
- Consumes: 작업 1~7 전부. 공통 흐름은 `backend/tests/acceptance/flow.py`

- [ ] **Step 1: 인수 테스트** — 사용자가 API로 하는 순서대로(기존 `test_tc10_*.py`의 모양을 따른다):
  - TC11-1 홈: `GET /tasks`의 과제마다 `guide`(summary·when·receive·effort·prepare)가 비어 있지 않다.
  - TC11-2 IR 질문: IR 세션을 만들면 첫 질문의 `question_help`가 있고 그 필드 정책의 `help.why`와 같다. 답한 뒤 다음 질문도 도움말이 있다.
  - TC11-3 용어: `GET /glossary`에 IR·피치덱·기업가치가 있고, 표기(용어·다른 표기)가 겹치지 않는다.
  - TC11-4 쉬운 말: IR 세션 생성 단계 trace(`DEBUG=true` 앱)의 system에 '## 쉽게 쓰기'가 있다.
  - TC11-5 문구: 정책 질문 문구·화면 문구에 `plain_words.yaml`의 어려운 말이 없다(`tests/test_plain_words.py`를 가리킨다).

- [ ] **Step 2: 실행** — `uv run --directory backend pytest tests/acceptance/test_tc11_explain.py -q`

- [ ] **Step 3: 테스트 케이스 문서** — `docs/test-cases.yaml`에 TC11(설명창·쉬운 문구) 묶음과 다섯 행(`tests:`가 위 테스트를 가리킨다), 그리고 수동 행 TC11-6 '과제 소개 창이 첫 방문에 한 번 열리고 다시 들어가면 열리지 않는다(실제 브라우저)'(결과 칸은 비워 두고 HANDOFF에 남긴다). `uv run --directory backend python ../scripts/test_cases.py run` → 실패 0.

- [ ] **Step 4: 문서**
  - `CLAUDE.md`: 구조 절에 `glossary.py`·`plain_words.py`·`guide.py`·`guide.yaml`·`docs/WRITING.md`, `SessionView.question_help`, 프론트 `lib/terms.ts`·`TermText`·`GuideDialog`·`lib/guide.ts`·`state.glossary`·`state.guideSeen`. "과제 하네스를 고칠 때" 2번에 `help`, 새 항목 `guide.yaml`. 하네스 원칙에 "문구는 `docs/WRITING.md`, 어려운 말은 `plain_words.yaml`, 용어 풀이는 `glossary.yaml`(둘이 겹치면 실패)".
  - `docs/HANDOFF.md`: 머리말(기준일 오늘, main 해시, #46 머지됨으로 고치기, 테스트 수), "지금 상태" 표에 묶음 B 행(PR 번호), "다음 할 일"을 묶음 C로, 알려진 한계에 "AI 결과 쉬운 말은 실제 모델 측정 전(승인 필요)", "질문 도움말·용어는 IR만", "문구 초안 팀 검토 필요", TC11-6 수동 확인.
  - WBS: `uv run --no-project --with openpyxl python scripts/wbs.py list`로 묶음 B 행을 찾아 `set`(진행 중→완료·완료일·진척률 1·PR 번호), 없으면 `add`, `date`로 기준일.
  - 설계 문서 상태 줄: "묶음 A·B 구현, C~D 계획 전".

- [ ] **Step 5: 전체 확인과 커밋** — `uv run --directory backend pytest -q`, `npm --prefix frontend test`, `npm --prefix frontend run build` 모두 통과 → `git commit -m "TC11 인수 테스트와 문서"`
