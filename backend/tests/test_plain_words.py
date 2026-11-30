from app.main import create_app
from app.providers.mock import MockProvider
from tests.conftest import api_client


def test_glossary_endpoint():
    client = api_client(create_app(provider=MockProvider()), client_id=None)
    body = client.get("/api/v1/coaching/glossary").json()
    first = body[0]
    assert set(first) == {"term", "aliases", "meaning", "example"}
