"""TC12 남은 시간 표시: 걸린 시간 기록으로 예상 시간이 바뀐다."""
from app.core.timings import Timing
from app.main import create_app
from app.providers.mock import MockProvider
from tests.acceptance.flow import BASE, finished
from tests.conftest import api_client

TASK = "product_planning"


def test_tc12_1_기록이_쌓이면_예상이_기본값에서_기록_기반_값으로_바뀐다():
    app = create_app(provider=MockProvider())
    client = api_client(app)
    assert client.get(f"{BASE}/estimates", params={"task": TASK}).json() == {"generate": 3, "refine": 3, "image": 3}

    for _ in range(5):  # 결과를 다섯 번 만든다(Mock이라 실제 시간은 0에 가깝다)
        finished(client, TASK)
    assert len(app.state.timings.recent("generate", TASK, "mock")) == 5

    for _ in range(5):  # 실제로 오래 걸린 기록을 더하면 예상이 그 값을 따라간다
        app.state.timings.add(Timing(kind="generate", task_type=TASK, provider="mock", model=None, duration_ms=20000))
    assert client.get(f"{BASE}/estimates", params={"task": TASK}).json() == {"generate": 20, "refine": 3, "image": 3}
