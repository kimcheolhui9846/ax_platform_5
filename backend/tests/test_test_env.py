"""테스트는 개발자 backend/.env(PROVIDER=claude 등)와 상관없이 비용 0인 Mock만 쓴다."""
from app.main import create_app


def test_default_app_in_tests_never_uses_a_real_provider():
    app = create_app()
    assert app.state.llm.name == "mock"
    assert app.state.registry is not None
