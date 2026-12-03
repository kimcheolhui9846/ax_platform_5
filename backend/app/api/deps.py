from typing import Annotated

from fastapi import Depends, HTTPException, Request

from app.api.locks import SessionLocks
from app.api.media_runner import MediaRunner
from app.api.owner import current_owner
from app.core.assets import AssetStore
from app.core.store import SessionStore
from app.core.timings import TimingStore
from app.harness.glossary import GlossaryEntry
from app.harness.registry import HarnessRegistry
from app.inventory.store import InventoryStore
from app.inventory.supplier import SupplierProvider
from app.providers.base import LLMProvider


def get_registry(request: Request) -> HarnessRegistry:
    return request.app.state.registry


def get_glossary(request: Request) -> list[GlossaryEntry]:
    return request.app.state.glossary


def get_store(request: Request) -> SessionStore:
    return request.app.state.store


def get_locks(request: Request) -> SessionLocks:
    return request.app.state.locks


def get_assets(request: Request) -> AssetStore:
    return request.app.state.assets


def get_timings(request: Request) -> TimingStore:
    return request.app.state.timings


def get_inventories(request: Request) -> InventoryStore:
    return request.app.state.inventories


def get_inventory_locks(request: Request) -> SessionLocks:
    return request.app.state.inventory_locks


def get_media_runner(request: Request) -> MediaRunner:
    return request.app.state.media_runner


def get_media_daily_limit(request: Request) -> int:
    return request.app.state.media_daily_limit


Registry = Annotated[HarnessRegistry, Depends(get_registry)]
Glossary = Annotated[list[GlossaryEntry], Depends(get_glossary)]
Store = Annotated[SessionStore, Depends(get_store)]
Locks = Annotated[SessionLocks, Depends(get_locks)]
Assets = Annotated[AssetStore, Depends(get_assets)]
Timings = Annotated[TimingStore, Depends(get_timings)]
Inventories = Annotated[InventoryStore, Depends(get_inventories)]
MediaRunnerDep = Annotated[MediaRunner, Depends(get_media_runner)]
MediaDailyLimit = Annotated[int, Depends(get_media_daily_limit)]
InventoryLocks = Annotated[SessionLocks, Depends(get_inventory_locks)]


def get_supplier(request: Request) -> SupplierProvider:
    return request.app.state.supplier


def get_llm(request: Request) -> LLMProvider:
    return request.app.state.llm


SupplierDep = Annotated[SupplierProvider, Depends(get_supplier)]
LLM = Annotated[LLMProvider, Depends(get_llm)]


def require_debug(request: Request) -> None:
    """DEBUG가 아니면 없는 경로와 같은 404. 라우트 dependencies에 두면 owner 검사보다 먼저 돈다."""
    if not request.app.state.debug:
        raise HTTPException(status_code=404)


Owner = Annotated[str, Depends(current_owner)]
