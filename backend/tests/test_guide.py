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
