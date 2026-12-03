import base64

import httpx
import pytest
from pydantic import ValidationError

from app.config import Settings, image_provider_options
from app.providers.base import Prompt, ProviderError
from app.providers.baze_image import MAX_IMAGE_BYTES, BazeImageProvider, decode_data_url, image_url_from_response
from app.providers.image import get_image_provider

PNG = b"\x89PNG\r\n\x1a\nxxxx"
DATA_URL = "data:image/png;base64," + base64.b64encode(PNG).decode()
PROMPT = Prompt(system="규칙", user="그려 줘")


def provider(handler, **kw) -> BazeImageProvider:
    client = httpx.Client(transport=httpx.MockTransport(handler))
    args = dict(base_url="https://x.test/v1/gateway", api_key="SECRET-KEY", model="m1", options={"n": 1}, timeout=5.0, client=client)
    args.update(kw)
    return BazeImageProvider(**args)


def ok(url=DATA_URL, model="real-model"):
    return httpx.Response(200, json={"model": model, "data": [{"url": url}]})


def test_decode_data_url():
    assert decode_data_url(DATA_URL) == (PNG, "image/png")


@pytest.mark.parametrize("bad", ["data:image/png,abc", "data:image/png;base64,@@@", "data:text/plain;base64,YWJj", "ftp://x"])
def test_decode_data_url_rejects(bad):
    with pytest.raises(ProviderError):
        decode_data_url(bad)


def test_image_url_from_response():
    assert image_url_from_response({"data": [{"url": "u"}]}) == "u"
    for bad in [[], {}, {"data": []}, {"data": [{}]}, {"data": [{"url": 3}]}, {"data": "x"}]:
        with pytest.raises(ProviderError):
            image_url_from_response(bad)


def test_generate_sends_request_and_decodes():
    seen = {}

    def handler(req: httpx.Request) -> httpx.Response:
        seen["url"] = str(req.url)
        seen["auth"] = req.headers["authorization"]
        seen["body"] = req.read()
        return ok()

    img = provider(handler).generate(task_type="branding", prompt=PROMPT)
    assert img.data == PNG and img.mime == "image/png" and img.model == "real-model"
    assert seen["url"] == "https://x.test/v1/gateway/images/generate/"
    assert seen["auth"] == "Bearer SECRET-KEY"
    import json

    body = json.loads(seen["body"])
    assert body == {"model": "m1", "prompt": "규칙\n\n그려 줘", "n": 1}


def test_model_falls_back_to_setting():
    resp = httpx.Response(200, json={"data": [{"url": DATA_URL}]})
    assert provider(lambda r: resp).generate(task_type="t", prompt=PROMPT).model == "m1"


def test_http_url_is_downloaded_without_key():
    calls = []

    def handler(req: httpx.Request) -> httpx.Response:
        calls.append(req)
        if req.url.host == "cdn.test":
            return httpx.Response(200, content=PNG, headers={"content-type": "image/png; charset=x"})
        return ok("https://cdn.test/a.png")

    img = provider(handler).generate(task_type="t", prompt=PROMPT)
    assert img.data == PNG and img.mime == "image/png"
    assert "authorization" not in calls[1].headers


def test_download_bad_mime_or_status():
    def bad_mime(req):
        return httpx.Response(200, content=b"x", headers={"content-type": "text/html"}) if req.url.host == "cdn.test" else ok("https://cdn.test/a")

    with pytest.raises(ProviderError):
        provider(bad_mime).generate(task_type="t", prompt=PROMPT)

    def bad_status(req):
        return httpx.Response(404) if req.url.host == "cdn.test" else ok("https://cdn.test/a")

    with pytest.raises(ProviderError):
        provider(bad_status).generate(task_type="t", prompt=PROMPT)


def test_too_large():
    big = "data:image/png;base64," + base64.b64encode(b"a" * (MAX_IMAGE_BYTES + 1)).decode()
    with pytest.raises(ProviderError, match="15MB"):
        provider(lambda r: ok(big)).generate(task_type="t", prompt=PROMPT)


def test_http_error_includes_detail_not_key():
    resp = httpx.Response(502, json={"detail": {"code": 502, "message": "Upstream image provider temporarily unavailable"}})
    with pytest.raises(ProviderError) as e:
        provider(lambda r: resp).generate(task_type="t", prompt=PROMPT)
    assert "Upstream" in str(e.value) and "SECRET-KEY" not in str(e.value)


@pytest.mark.parametrize("resp", [httpx.Response(500, text="boom"), httpx.Response(200, text="not json"), httpx.Response(200, json=[1])])
def test_bad_responses(resp):
    with pytest.raises(ProviderError) as e:
        provider(lambda r: resp).generate(task_type="t", prompt=PROMPT)
    assert "SECRET-KEY" not in str(e.value)


def test_transport_errors():
    def boom(req):
        raise httpx.ConnectTimeout("t", request=req)

    with pytest.raises(ProviderError) as e:
        provider(boom).generate(task_type="t", prompt=PROMPT)
    assert "SECRET-KEY" not in str(e.value)


def test_factory_and_settings():
    opts = dict(base_url="https://x.test/", api_key="k", model="m", options={}, timeout=3.0)
    assert get_image_provider("baze", opts).name == "baze"
    assert get_image_provider("mock").name == "mock"
    with pytest.raises(ValueError):
        get_image_provider("nope")


def test_settings_defaults_and_options():
    s = Settings(_env_file=None, image_provider="baze", image_base_url="https://x.test/", image_api_key="k")
    assert s.image_model == "gpt-image-2.6-sunburst"
    assert s.image_options == {"n": 1, "size": "1536x1024", "quality": "medium", "output_format": "webp"}
    o = image_provider_options(s)
    assert o["api_key"] == "k" and o["base_url"] == "https://x.test/" and o["timeout"] == 120
    assert image_provider_options(Settings(_env_file=None)) == {}


def test_settings_json_options_and_validation(monkeypatch):
    monkeypatch.setenv("IMAGE_OPTIONS", '{"number_of_images": 1}')
    assert Settings(_env_file=None).image_options == {"number_of_images": 1}
    monkeypatch.setenv("IMAGE_OPTIONS", "")
    assert Settings(_env_file=None).image_options == {}
    monkeypatch.setenv("IMAGE_OPTIONS", "[1]")
    with pytest.raises(ValidationError):
        Settings(_env_file=None)
    monkeypatch.delenv("IMAGE_OPTIONS")
    with pytest.raises(ValidationError):
        Settings(_env_file=None, image_timeout_seconds=0)


def test_baze_needs_url_and_key_without_leaking(monkeypatch):
    # 셸에 IMAGE_BASE_URL·IMAGE_API_KEY가 있어도(배포 설정을 띄운 셸 등) 빠진 값을 검사하도록 지운다
    monkeypatch.delenv("IMAGE_BASE_URL", raising=False)
    monkeypatch.delenv("IMAGE_API_KEY", raising=False)
    with pytest.raises(ValidationError) as e:
        Settings(_env_file=None, image_provider="baze", image_base_url="https://x.test/")
    assert "IMAGE_API_KEY" in str(e.value)
    with pytest.raises(ValidationError):
        Settings(_env_file=None, image_provider="baze", image_api_key="topsecret")
