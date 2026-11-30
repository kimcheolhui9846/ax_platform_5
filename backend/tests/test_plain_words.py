import ast
import re
from pathlib import Path

import pytest

from app.core import messages
from app.core.state import SOURCE_LABELS
from app.harness.glossary import GLOSSARY_PATH, load_glossary
from app.harness.plain_words import PLAIN_WORDS_PATH, find_hard_words, load_plain_words
from app.harness.registry import TASK_TYPES, TASKS_DIR, HarnessRegistry
from app.main import create_app
from app.providers.mock import MockProvider
from tests.conftest import api_client

WORDS = load_plain_words(PLAIN_WORDS_PATH)


def test_glossary_endpoint():
    client = api_client(create_app(provider=MockProvider()), client_id=None)
    body = client.get("/api/v1/coaching/glossary").json()
    first = body[0]
    assert set(first) == {"term", "aliases", "meaning", "example"}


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


FRONTEND_SRC = Path(__file__).resolve().parents[2] / "frontend" / "src"
SKIP_DIRS = {"preview", "testing", "acceptance"}  # src 바로 아래 첫 폴더 이름만 본다(더 깊은 같은 이름 폴더는 건너뛰지 않는다)
_COMMENT = re.compile(r"/\*.*?\*/|//[^\n]*", re.S)
_STRING = re.compile(r"\"([^\"\n]*)\"|'([^'\n]*)'|`([^`]*)`|[>}]([^<>{}]+)[<{]")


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
    assert visible_strings('// "생성"\nconst a = "만들기"; const b = \'고르기\'; /* `검증` */ <p>확인</p>') == ["만들기", "고르기", "확인"]
    assert "결과 " in visible_strings("<p>결과 {n}개</p>")


def test_frontend_texts_use_plain_words():
    found = [
        (str(rel), text, w, WORDS[w])
        for rel, source in _frontend_sources()
        for text in visible_strings(source)
        for w in find_hard_words(text, WORDS)
    ]
    assert not found, "쉬운 말로 바꿔 주세요(파일, 글, 어려운 말, 쉬운 말):\n" + "\n".join(map(str, found))
