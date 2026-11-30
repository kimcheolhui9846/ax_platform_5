import pytest

from app.harness.plain_words import PLAIN_WORDS_PATH, find_hard_words, load_plain_words
from app.harness.registry import TASK_TYPES, HarnessRegistry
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
