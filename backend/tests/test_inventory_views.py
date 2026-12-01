"""재고 응답 변환(순수): 확인 대기·알림의 순서와 개수."""
from datetime import datetime, timedelta, timezone
from decimal import Decimal as D

from app.inventory.models import AlertKind, InventoryAlert, InventoryState, PendingAutoOrder, PendingStatus
from app.inventory.views import to_inventory_view

T0 = datetime(2026, 11, 1, tzinfo=timezone.utc)


def pending(n, status=PendingStatus.PENDING):
    return PendingAutoOrder(
        pending_id=f"pa_{n}", item_id="it_1", close_id="cl_1", quantity=D(1), unit_price=D(1), amount=D(1),
        status=status, created_at=T0 + timedelta(minutes=n),
    )


def test_pending_orders_wait_first_newest_first_and_only_twenty_finished():
    finished = [pending(n, PendingStatus.DISMISSED) for n in range(25)]
    state = InventoryState(
        owner_id="client-aaaa", pending_orders=[*finished, pending(100), pending(50, PendingStatus.ORDERED), pending(101)]
    )

    ids = [p.pending_id for p in to_inventory_view(state).pending_orders]

    assert ids[:2] == ["pa_101", "pa_100"]
    assert ids[2] == "pa_50" and len(ids) == 2 + 20
    assert ids[-1] == "pa_6"  # 끝난 것 26개 중 가장 최근 20개(50, 24~6)만 남고 오래된 것은 빠진다


def test_alerts_newest_first():
    alerts = [InventoryAlert(kind=AlertKind.ORDERED, item_id="it_1", created_at=T0 + timedelta(minutes=n)) for n in range(3)]
    state = InventoryState(owner_id="client-aaaa", alerts=alerts)

    assert [a.alert_id for a in to_inventory_view(state).alerts] == [a.alert_id for a in reversed(alerts)]
