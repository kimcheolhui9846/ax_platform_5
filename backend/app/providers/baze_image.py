"""BAZE 게이트웨이 이미지 어댑터(`IMAGE_PROVIDER=baze`). POST {base_url}/images/generate/ 로 한 장을 받는다.

옵션(크기·품질 등)은 모델마다 이름이 달라 설정의 JSON 객체를 그대로 싣는다.
모든 실패(HTTP 오류·시간 초과·응답 모양·형식·크기)는 ProviderError이고 메시지에 키를 싣지 않는다.
"""
import base64
import binascii
from typing import Any

import httpx

from app.core.assets import IMAGE_MIMES
from app.providers.base import Prompt, ProviderError
from app.providers.image import GeneratedImage

MAX_IMAGE_BYTES = 15 * 1024 * 1024


def decode_data_url(url: str) -> tuple[bytes, str]:
    """[순수] `data:<mime>;base64,<본문>` → (바이트, mime). 허용 형식(IMAGE_MIMES)이 아니면 ProviderError."""
    head, sep, body = url.partition(",")
    if not head.startswith("data:") or not head.endswith(";base64") or not sep:
        raise ProviderError("[baze] 이미지 data URL 형식이 올바르지 않습니다.")
    mime = head[len("data:") : -len(";base64")].lower()
    if mime not in IMAGE_MIMES:
        raise ProviderError(f"[baze] 지원하지 않는 이미지 형식입니다: {mime}")
    try:
        return base64.b64decode(body, validate=True), mime
    except (binascii.Error, ValueError):
        raise ProviderError("[baze] 이미지 data URL 본문을 읽을 수 없습니다.") from None


def image_url_from_response(payload: Any) -> str:
    """[순수] 응답 JSON의 data[0].url. 모양이 다르면 ProviderError."""
    data = payload.get("data") if isinstance(payload, dict) else None
    first = data[0] if isinstance(data, list) and data else None
    url = first.get("url") if isinstance(first, dict) else None
    if not isinstance(url, str) or not url:
        raise ProviderError("[baze] 응답에 이미지 주소(data[0].url)가 없습니다.")
    return url


def _error_detail(response: httpx.Response) -> str:
    try:
        detail = response.json().get("detail")
        message = detail.get("message") if isinstance(detail, dict) else detail
        return message if isinstance(message, str) else ""
    except Exception:
        return ""


class BazeImageProvider:
    name = "baze"

    def __init__(
        self,
        *,
        base_url: str,
        api_key: str,
        model: str,
        options: dict[str, Any],
        timeout: float,
        client: httpx.Client | None = None,
    ) -> None:
        self._url = base_url.rstrip("/") + "/images/generate/"
        self._api_key = api_key
        self._model = model
        self._options = dict(options)
        self._client = client or httpx.Client(timeout=timeout)
        self._timeout = timeout

    def generate(self, *, task_type: str, prompt: Prompt) -> GeneratedImage:
        body = {**self._options, "model": self._model, "prompt": f"{prompt.system}\n\n{prompt.user}"}
        try:
            response = self._client.post(
                self._url, json=body, headers={"Authorization": f"Bearer {self._api_key}"}, timeout=self._timeout
            )
            if response.status_code >= 400:
                detail = _error_detail(response)
                raise ProviderError(f"[baze] 이미지 호출 실패 (HTTP {response.status_code}) {detail}".rstrip())
            try:
                payload = response.json()
            except ValueError:
                raise ProviderError("[baze] 응답이 JSON이 아닙니다.") from None
            data, mime = self._fetch(image_url_from_response(payload))
        except httpx.HTTPError as exc:
            raise ProviderError(f"[baze] 이미지 호출 실패: {type(exc).__name__}") from None
        if len(data) > MAX_IMAGE_BYTES:
            raise ProviderError("[baze] 이미지가 너무 큽니다(15MB 초과).")
        model = payload.get("model")
        return GeneratedImage(data=data, mime=mime, model=model if isinstance(model, str) and model else self._model)

    def _fetch(self, url: str) -> tuple[bytes, str]:
        if url.startswith("data:"):
            return decode_data_url(url)
        if not url.startswith(("http://", "https://")):
            raise ProviderError("[baze] 알 수 없는 이미지 주소 형식입니다.")
        response = self._client.get(url, timeout=self._timeout)  # 키 헤더는 보내지 않는다
        if response.status_code >= 400:
            raise ProviderError(f"[baze] 이미지 내려받기 실패 (HTTP {response.status_code})")
        mime = response.headers.get("content-type", "").split(";")[0].strip().lower()
        if mime not in IMAGE_MIMES:
            raise ProviderError(f"[baze] 지원하지 않는 이미지 형식입니다: {mime or '알 수 없음'}")
        return response.content, mime
