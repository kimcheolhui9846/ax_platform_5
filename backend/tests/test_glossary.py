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


def test_glossary_rejects_empty_alias(tmp_path):
    path = _write(tmp_path, 'terms:\n  - {term: A, aliases: [""], meaning: 뜻, example: 예}\n')
    with pytest.raises(ValidationError):
        load_glossary(path)


def test_glossary_rejects_empty_term(tmp_path):
    path = _write(tmp_path, 'terms:\n  - {term: "", meaning: 뜻, example: 예}\n')
    with pytest.raises(ValidationError):
        load_glossary(path)
