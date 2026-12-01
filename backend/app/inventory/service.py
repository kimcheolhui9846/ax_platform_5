"""재고 상태 변경은 이 모듈 한 곳에서 한다. 판단은 rules.py(순수)에 맡긴다.

함수는 받은 state를 고친다. 규칙에 어긋나면 InventoryError(422)·InventoryNotFound(404)를 던지고,
라우터는 그때 저장하지 않으므로(복사본을 고치고 성공해야 저장) 요청은 원자적이다.
"""
import logging
from collections.abc import Mapping, Sequence
from decimal import Decimal

from app.core.messages import (
    INVENTORY_ADDRESS_REQUIRED_MESSAGE,
    INVENTORY_ADJUST_UNCOUNTED_MESSAGE,
    INVENTORY_CONSENT_REQUIRED_MESSAGE,
    INVENTORY_DUPLICATE_LINE_MESSAGE,
    INVENTORY_EMPTY_CLOSE_MESSAGE,
    INVENTORY_HOLD_NOT_FOUND_MESSAGE,
    INVENTORY_ITEM_NOT_FOUND_MESSAGE,
    INVENTORY_MIXED_SUPPLIER_MESSAGE,
    INVENTORY_NEGATIVE_STOCK_MESSAGE,
    INVENTORY_NOT_ORDERABLE_MESSAGE,
    INVENTORY_ORDER_NOT_FOUND_MESSAGE,
    INVENTORY_PENDING_CLOSED_MESSAGE,
    INVENTORY_PENDING_NOT_FOUND_MESSAGE,
    INVENTORY_ORDER_NOT_RECEIVABLE_MESSAGE,
    INVENTORY_OVER_RECEIPT_MESSAGE,
    INVENTORY_POLICY_REQUIRED_MESSAGE,
    INVENTORY_RECEIPT_ITEM_MESSAGE,
    INVENTORY_SUGGESTION_NOT_FOUND_MESSAGE,
    INVENTORY_SUPPLIER_NOT_FOUND_MESSAGE,
    INVENTORY_TARGET_BELOW_MIN_MESSAGE,
    INVENTORY_UNIT_LOCKED_MESSAGE,
    INVENTORY_UNKNOWN_ITEM_MESSAGE,
    INVENTORY_UNKNOWN_SUPPLIER_MESSAGE,
    duplicate_item_message,
    unconfirmed_anomaly_message,
)
from app.core.results import utcnow
from app.inventory import advisor
from app.inventory.errors import InventoryError, InventoryNotFound
from app.inventory.models import (
    AdjustEntry,
    AlertKind,
    AutoMethod,
    AutoOrderSetting,
    Close,
    CountEntry,
    Hold,
    HoldReason,
    InventoryAlert,
    InventorySettings,
    InventoryState,
    Item,
    Order,
    OrderLine,
    OrderOrigin,
    OrderStatus,
    PendingAutoOrder,
    PendingStatus,
    PolicySuggestion,
    Procurement,
    ReceiptEntry,
    RejectReason,
    ReorderPolicy,
    Supplier,
)
from app.inventory.rules import (
    OPEN_STATUSES,
    Anomaly,
    AutoAction,
    confirm_blocker,
    daily_usage,
    find_anomalies,
    has_unknown_order,
    line_amount,
    on_hand,
    plan_auto_orders,
)
from app.inventory.supplier import ReplyStatus, SupplierProvider, SupplierReply
from app.providers.base import LLMProvider
from app.schemas.inventory import (
    AutoOrderOutcome,
    AutoOrderRequest,
    CloseRequest,
    ItemDraft,
    ItemPatch,
    OrderRequest,
    ReceiptRequest,
    SupplierDraft,
    SupplierPatch,
)

logger = logging.getLogger(__name__)

ALERT_LIMIT = 100  # 알림은 최근 100개만 남긴다(오래된 것부터 버림)

_KEEP_WHEN_NULL = ("name", "kind", "unit", "procurement", "archived")


def find_item(state: InventoryState, item_id: str) -> Item:
    for item in state.items:
        if item.item_id == item_id:
            return item
    raise InventoryNotFound(INVENTORY_ITEM_NOT_FOUND_MESSAGE)


def _find_supplier(state: InventoryState, supplier_id: str) -> Supplier:
    for supplier in state.suppliers:
        if supplier.supplier_id == supplier_id:
            return supplier
    raise InventoryNotFound(INVENTORY_SUPPLIER_NOT_FOUND_MESSAGE)


def _checked_supplier(state: InventoryState, procurement: Procurement, supplier_id: str | None) -> str | None:
    """제작 품목은 거래처가 없다. 구매 품목의 거래처는 있어야 한다(본문 안의 잘못된 참조라 422)."""
    if procurement is Procurement.MAKE or supplier_id is None:
        return None
    if not any(s.supplier_id == supplier_id for s in state.suppliers):
        raise InventoryError(INVENTORY_UNKNOWN_SUPPLIER_MESSAGE)
    return supplier_id


def _ensure_unique(items: Sequence[Item]) -> None:
    """숨기지 않은 품목끼리 이름·옵션이 겹치면 안 된다."""
    seen: set[tuple[str, str | None]] = set()
    for item in items:
        if item.archived:
            continue
        key = (item.name, item.option)
        if key in seen:
            raise InventoryError(duplicate_item_message(item.name))
        seen.add(key)


def add_items(state: InventoryState, drafts: Sequence[ItemDraft]) -> list[Item]:
    added = [
        Item(
            name=d.name,
            option=d.option,
            kind=d.kind,
            unit=d.unit,
            procurement=d.procurement,
            supplier_id=_checked_supplier(state, d.procurement, d.supplier_id),
        )
        for d in drafts
    ]
    _ensure_unique([*state.items, *added])
    state.items.extend(added)
    for item, d in zip(added, drafts):
        if d.quantity is not None:
            state.ledger.append(CountEntry(item_id=item.item_id, quantity=d.quantity))
    return added


def update_item(state: InventoryState, item_id: str, patch: ItemPatch) -> Item:
    item = find_item(state, item_id)
    changes = {
        name: getattr(patch, name)
        for name in patch.model_fields_set
        if not (name in _KEEP_WHEN_NULL and getattr(patch, name) is None)
    }
    if "unit" in changes and changes["unit"] != item.unit and any(e.item_id == item_id for e in state.ledger):
        raise InventoryError(INVENTORY_UNIT_LOCKED_MESSAGE)
    updated = item.model_copy(update=changes)
    updated.supplier_id = _checked_supplier(state, updated.procurement, updated.supplier_id)
    others = [i for i in state.items if i.item_id != item_id]
    _ensure_unique([*others, updated])
    state.items = [updated if i.item_id == item_id else i for i in state.items]
    return updated


def add_supplier(state: InventoryState, draft: SupplierDraft) -> Supplier:
    supplier = Supplier(name=draft.name, mock_outcome=draft.mock_outcome)
    state.suppliers.append(supplier)
    return supplier


def update_supplier(state: InventoryState, supplier_id: str, patch: SupplierPatch) -> Supplier:
    supplier = _find_supplier(state, supplier_id)
    changes = {name: getattr(patch, name) for name in patch.model_fields_set if getattr(patch, name) is not None}
    updated = supplier.model_copy(update=changes)
    state.suppliers = [updated if s.supplier_id == supplier_id else s for s in state.suppliers]
    return updated


def set_settings(state: InventoryState, settings: InventorySettings) -> None:
    state.settings = settings


def set_policy(state: InventoryState, item_id: str, policy: ReorderPolicy) -> None:
    find_item(state, item_id)
    if policy.target_stock < policy.min_stock:
        raise InventoryError(INVENTORY_TARGET_BELOW_MIN_MESSAGE)
    state.policies[item_id] = policy


def _active_item_ids(state: InventoryState) -> set[str]:
    return {i.item_id for i in state.items if not i.archived}


def check_close(state: InventoryState, counts: Mapping[str, Decimal]) -> list[Anomaly]:
    """저장하지 않고 이상 수량만 찾는다."""
    return find_anomalies(state.ledger, counts, state.settings.anomaly_drop_ratio)


def record_close(state: InventoryState, request: CloseRequest) -> Close:
    """검사를 모두 끝낸 뒤에만 state를 고친다(실패하면 그대로)."""
    if not request.counts and not request.adjustments:
        raise InventoryError(INVENTORY_EMPTY_CLOSE_MESSAGE)
    active = _active_item_ids(state)
    touched = set(request.counts) | {a.item_id for a in request.adjustments}
    if not touched <= active:
        raise InventoryError(INVENTORY_UNKNOWN_ITEM_MESSAGE)

    confirmed = set(request.confirmed)
    unconfirmed = [a for a in check_close(state, request.counts) if a.item_id not in confirmed]
    if unconfirmed:
        raise InventoryError(unconfirmed_anomaly_message(find_item(state, a.item_id).name for a in unconfirmed))

    close = Close(close_date=request.close_date, counts=dict(request.counts))
    entries = [CountEntry(item_id=i, quantity=q, close_id=close.close_id) for i, q in request.counts.items()]
    entries += [
        AdjustEntry(item_id=a.item_id, delta=a.delta, reason=a.reason, close_id=close.close_id)
        for a in request.adjustments
    ]
    ledger = [*state.ledger, *entries]
    for item_id in {a.item_id for a in request.adjustments}:
        result = on_hand(ledger, item_id)
        if result is None:
            raise InventoryError(INVENTORY_ADJUST_UNCOUNTED_MESSAGE)
        if result < 0:
            raise InventoryError(INVENTORY_NEGATIVE_STOCK_MESSAGE)

    state.ledger = ledger
    state.closes.append(close)
    return close


_REJECT_HOLDS = {RejectReason.PRICE_CHANGED: HoldReason.PRICE_CHANGED, RejectReason.OUT_OF_STOCK: HoldReason.OUT_OF_STOCK}


def find_order(state: InventoryState, order_id: str) -> Order:
    for order in state.orders:
        if order.order_id == order_id:
            return order
    raise InventoryNotFound(INVENTORY_ORDER_NOT_FOUND_MESSAGE)


def _replace_order(state: InventoryState, order: Order) -> None:
    state.orders = [order if o.order_id == order.order_id else o for o in state.orders]


def _hold(
    state: InventoryState, item_id: str, reason: HoldReason, order_id: str | None = None, current_unit_price: Decimal | None = None
) -> bool:
    """같은 품목·같은 사유·같은 주문의 미해결 보류가 있으면 새로 만들지 않는다(False).
    주문 없는 보류(자동 주문 계획의 보류)는 품목·사유마다 하나다. 새로 만들었으면 True."""
    if any(h.item_id == item_id and h.reason is reason and h.order_id == order_id and not h.resolved for h in state.holds):
        return False
    state.holds.append(Hold(item_id=item_id, reason=reason, order_id=order_id, current_unit_price=current_unit_price))
    return True


def _alert(state: InventoryState, alert: InventoryAlert) -> None:
    """알림을 끝에 붙이고 ALERT_LIMIT을 넘으면 오래된 것부터 버린다."""
    state.alerts.append(alert)
    del state.alerts[: max(0, len(state.alerts) - ALERT_LIMIT)]


def _alert_order_result(state: InventoryState, order: Order, new_holds: Sequence[Hold]) -> None:
    """방금 낸 주문의 결과 알림. 보류가 새로 생겼으면 실패, 접수됐으면 접수 알림(이미 있던 보류는 알리지 않는다)."""
    item_id = order.lines[0].item_id
    if new_holds:
        _alert(
            state,
            InventoryAlert(
                kind=AlertKind.FAILED, item_id=item_id, quantity=order.lines[0].quantity, amount=order.total,
                order_id=order.order_id, hold_reason=new_holds[0].reason,
            ),
        )
    elif order.status not in (OrderStatus.REJECTED, OrderStatus.UNKNOWN):
        _alert(
            state,
            InventoryAlert(
                kind=AlertKind.ORDERED, item_id=item_id, quantity=order.lines[0].quantity, amount=order.total, order_id=order.order_id
            ),
        )


def _upsert_pending(
    state: InventoryState, item_id: str, close_id: str, quantity: Decimal, unit_price: Decimal, amount: Decimal
) -> PendingAutoOrder:
    """품목마다 대기 중인 제안은 하나다. 있으면 새 값으로 바꾸고 없으면 만든다."""
    existing = next((p for p in state.pending_orders if p.item_id == item_id and p.status is PendingStatus.PENDING), None)
    if existing is None:
        pending = PendingAutoOrder(item_id=item_id, close_id=close_id, quantity=quantity, unit_price=unit_price, amount=amount)
        state.pending_orders.append(pending)
        return pending
    updated = existing.model_copy(
        update={"close_id": close_id, "quantity": quantity, "unit_price": unit_price, "amount": amount, "updated_at": utcnow()}
    )
    state.pending_orders = [updated if p.pending_id == existing.pending_id else p for p in state.pending_orders]
    return updated


def _hold_for_reply(state: InventoryState, order: Order) -> None:
    """거절·접수 불명이면 주문의 품목마다 보류를 남긴다."""
    for line in order.lines:
        if order.status is OrderStatus.UNKNOWN:
            _hold(state, line.item_id, HoldReason.UNKNOWN, order.order_id)
        elif order.status is OrderStatus.REJECTED and order.reject_reason is not None:
            _hold(state, line.item_id, _REJECT_HOLDS[order.reject_reason], order.order_id, order.current_prices.get(line.item_id))


def _applied(order: Order, reply: SupplierReply) -> Order:
    """거래처 응답을 주문에 옮긴다. 검증을 거쳐 만들어 잘못된 값이 저장되지 않게 한다."""
    return Order.model_validate(
        {
            **order.model_dump(),
            "status": OrderStatus(reply.status),
            "reject_reason": reply.reason,
            "current_prices": dict(reply.current_prices),
            "supplier_ref": reply.supplier_ref,
            "updated_at": utcnow(),
        }
    )


def _placed(supplier: SupplierProvider, target: Supplier, request_id: str, lines: list[OrderLine], address: str) -> SupplierReply:
    """계약을 어기고 예외를 내도 주문이 들어갔을 수 있으므로 접수 불명으로 본다(자동 주문 중 마감이 되돌려지지 않게)."""
    try:
        return supplier.place(target, request_id, lines, address)
    except Exception:
        logger.exception("거래처 주문 중 예외: 접수 불명으로 둔다 (request_id=%s)", request_id)
        return SupplierReply(status=ReplyStatus.UNKNOWN)


def _looked_up(supplier: SupplierProvider, target: Supplier, order: Order) -> SupplierReply:
    """예외가 나면 여전히 모르는 것이므로 접수 불명이다(주문은 그대로 둔다)."""
    try:
        return supplier.lookup(target, order.request_id, order.lines)
    except Exception:
        logger.exception("거래처 재조회 중 예외: 접수 불명으로 둔다 (request_id=%s)", order.request_id)
        return SupplierReply(status=ReplyStatus.UNKNOWN)


def _orderable(state: InventoryState, item_id: str) -> Item:
    item = next((i for i in state.items if i.item_id == item_id and not i.archived), None)
    if item is None:
        raise InventoryError(INVENTORY_UNKNOWN_ITEM_MESSAGE)
    if item.procurement is not Procurement.PURCHASE or item.supplier_id is None:
        raise InventoryError(INVENTORY_NOT_ORDERABLE_MESSAGE)
    if item_id not in state.policies:
        raise InventoryError(INVENTORY_POLICY_REQUIRED_MESSAGE)
    return item


def _submit(
    state: InventoryState,
    *,
    request_id: str,
    supplier_id: str,
    lines: list[OrderLine],
    origin: OrderOrigin,
    supplier: SupplierProvider,
) -> Order:
    """거래처에 넣고 결과를 주문으로 남긴다. 거절·접수 불명은 보류도 남긴다(검사는 부르기 전에 끝낸다)."""
    target = _find_supplier(state, supplier_id)
    draft = Order(
        request_id=request_id,
        supplier_id=supplier_id,
        lines=lines,
        total=sum((line_amount(line.quantity, line.unit_price) for line in lines), Decimal(0)),
        origin=origin,
        status=OrderStatus.UNKNOWN,
    )
    order = _applied(draft, _placed(supplier, target, request_id, lines, state.settings.address))
    state.orders.append(order)
    _hold_for_reply(state, order)
    return order


def place_order(state: InventoryState, request: OrderRequest, supplier: SupplierProvider) -> Order:
    existing = next((o for o in state.orders if o.request_id == request.request_id), None)
    if existing is not None:
        return existing
    if not state.settings.address:
        raise InventoryError(INVENTORY_ADDRESS_REQUIRED_MESSAGE)
    item_ids = [line.item_id for line in request.lines]
    if len(set(item_ids)) != len(item_ids):
        raise InventoryError(INVENTORY_DUPLICATE_LINE_MESSAGE)
    items = [_orderable(state, item_id) for item_id in item_ids]
    if len({i.supplier_id for i in items}) != 1:
        raise InventoryError(INVENTORY_MIXED_SUPPLIER_MESSAGE)
    lines = [
        OrderLine(
            item_id=line.item_id,
            quantity=line.quantity,
            unit_price=line.unit_price if line.unit_price is not None else state.policies[line.item_id].unit_price,
        )
        for line in request.lines
    ]
    return _submit(
        state, request_id=request.request_id, supplier_id=items[0].supplier_id, lines=lines, origin=OrderOrigin.MANUAL, supplier=supplier
    )


def refresh_order(state: InventoryState, order_id: str, supplier: SupplierProvider) -> Order:
    """접수 불명 주문만 거래처에 다시 묻는다(다시 주문하지 않는다). 그 밖에는 그대로 돌려준다.

    결과가 정해지면 그 주문의 접수 불명 보류를 풀고, 품목에 접수 불명 주문이 더 없으면
    자동 주문 계획이 남긴 주문 없는 접수 불명 보류도 푼다."""
    order = find_order(state, order_id)
    if order.status is not OrderStatus.UNKNOWN:
        return order
    target = _find_supplier(state, order.supplier_id)
    reply = _looked_up(supplier, target, order)
    if reply.status is ReplyStatus.UNKNOWN:
        return order
    updated = _applied(order, reply)
    _replace_order(state, updated)
    settled = {line.item_id for line in updated.lines if not has_unknown_order(state.orders, line.item_id)}
    state.holds = [
        h.model_copy(update={"resolved": True})
        if h.reason is HoldReason.UNKNOWN and (h.order_id == order_id or (h.order_id is None and h.item_id in settled))
        else h
        for h in state.holds
    ]
    _hold_for_reply(state, updated)
    return updated


def receive(state: InventoryState, order_id: str, request: ReceiptRequest) -> Order:
    order = find_order(state, order_id)
    if order.status not in OPEN_STATUSES:
        raise InventoryError(INVENTORY_ORDER_NOT_RECEIVABLE_MESSAGE)
    received = {line.item_id: line.received for line in order.lines}
    remaining = {line.item_id: line.quantity - line.received for line in order.lines}
    for line in request.lines:
        if line.item_id not in remaining:
            raise InventoryError(INVENTORY_RECEIPT_ITEM_MESSAGE)
        if line.quantity > remaining[line.item_id]:
            raise InventoryError(INVENTORY_OVER_RECEIPT_MESSAGE)
        remaining[line.item_id] -= line.quantity
        received[line.item_id] += line.quantity
    lines = [line.model_copy(update={"received": received[line.item_id]}) for line in order.lines]
    done = all(line.received == line.quantity for line in lines)
    updated = order.model_copy(
        update={"lines": lines, "status": OrderStatus.RECEIVED if done else OrderStatus.PARTIALLY_RECEIVED, "updated_at": utcnow()}
    )
    state.ledger.extend(
        ReceiptEntry(item_id=line.item_id, quantity=line.quantity, order_id=order_id, already_counted=line.already_counted)
        for line in request.lines
    )
    _replace_order(state, updated)
    return updated


def resolve_hold(state: InventoryState, hold_id: str) -> Hold:
    hold = next((h for h in state.holds if h.hold_id == hold_id), None)
    if hold is None:
        raise InventoryNotFound(INVENTORY_HOLD_NOT_FOUND_MESSAGE)
    resolved = hold.model_copy(update={"resolved": True})
    state.holds = [resolved if h.hold_id == hold_id else h for h in state.holds]
    return resolved


def set_auto_order(state: InventoryState, item_id: str, request: AutoOrderRequest) -> AutoOrderSetting:
    """켜려면 동의, 주문할 수 있는 품목(숨기지 않은 구매 품목·거래처·기준), 배송지가 있어야 한다. 끄기는 언제나 된다."""
    find_item(state, item_id)
    previous = state.auto_orders.get(item_id)
    consented_at = previous.consented_at if previous else None
    if request.enabled:
        if not request.consent:
            raise InventoryError(INVENTORY_CONSENT_REQUIRED_MESSAGE)
        _orderable(state, item_id)
        if not state.settings.address:
            raise InventoryError(INVENTORY_ADDRESS_REQUIRED_MESSAGE)
        consented_at = utcnow()
    setting = AutoOrderSetting(
        enabled=request.enabled,
        consented_at=consented_at,
        per_order_limit=request.per_order_limit,
        monthly_limit=request.monthly_limit,
        method=request.method,
        notify_before=request.notify_before,
    )
    state.auto_orders[item_id] = setting
    return setting


def run_auto_orders(state: InventoryState, close: Close, supplier: SupplierProvider) -> list[AutoOrderOutcome]:
    """하루 마감 직후 부른다. 거래처가 예외를 내도 접수 불명으로 남기므로 마감은 되돌려지지 않는다.

    request_id `auto:{close_id}:{item_id}`는 같은 마감으로 다시 부른 경우(같은 호출의 재시도)만 막는다.
    API는 마감마다 새 close_id를 만들므로, 마감을 다시 보내도 주문이 겹치지 않는 것은 배송 중 수량(접수)과
    접수 불명 보류 덕분이다(거절된 품목은 보류를 풀면 다음 마감에 다시 주문한다)."""
    outcomes: list[AutoOrderOutcome] = []
    for decision in plan_auto_orders(state, utcnow()):
        item = find_item(state, decision.item_id)
        if decision.action is AutoAction.HOLD:
            if _hold(state, item.item_id, decision.reason):
                _alert(
                    state,
                    InventoryAlert(
                        kind=AlertKind.FAILED, item_id=item.item_id, quantity=decision.quantity, amount=decision.amount,
                        hold_reason=decision.reason,
                    ),
                )
            outcomes.append(
                AutoOrderOutcome(item_id=item.item_id, order_id=None, status=None, hold_reason=decision.reason, pending_id=None)
            )
            continue
        setting = state.auto_orders[item.item_id]
        unit_price = state.policies[item.item_id].unit_price
        if setting.method is AutoMethod.CONFIRM:
            # 알림 후 확인: 거래처를 부르지 않고 확인 대기를 남긴다(주문은 사용자가 확인할 때 낸다)
            pending = _upsert_pending(state, item.item_id, close.close_id, decision.quantity, unit_price, decision.amount)
            _alert(
                state,
                InventoryAlert(
                    kind=AlertKind.NEEDS_CONFIRM, item_id=item.item_id, quantity=decision.quantity, amount=decision.amount,
                    pending_id=pending.pending_id,
                ),
            )
            outcomes.append(
                AutoOrderOutcome(item_id=item.item_id, order_id=None, status=None, hold_reason=None, pending_id=pending.pending_id)
            )
            continue
        # 알림 후 확인일 때 남은 확인 대기는 이 주문과 겹치므로 넘김으로 닫는다(두 번 주문되지 않게)
        waiting = next((p for p in state.pending_orders if p.item_id == item.item_id and p.status is PendingStatus.PENDING), None)
        if waiting is not None:
            _close_pending(state, waiting, status=PendingStatus.DISMISSED)
        request_id = f"auto:{close.close_id}:{item.item_id}"
        order = next((o for o in state.orders if o.request_id == request_id), None)
        if order is None:
            if setting.notify_before:
                _alert(
                    state,
                    InventoryAlert(
                        kind=AlertKind.BEFORE_ORDER, item_id=item.item_id, quantity=decision.quantity, amount=decision.amount
                    ),
                )
            holds_before = len(state.holds)
            line = OrderLine(item_id=item.item_id, quantity=decision.quantity, unit_price=unit_price)
            order = _submit(
                state, request_id=request_id, supplier_id=item.supplier_id, lines=[line], origin=OrderOrigin.AUTO, supplier=supplier
            )
            _alert_order_result(state, order, state.holds[holds_before:])
        hold = next((h for h in state.holds if h.order_id == order.order_id and not h.resolved), None)
        outcomes.append(
            AutoOrderOutcome(
                item_id=item.item_id, order_id=order.order_id, status=order.status, hold_reason=hold.reason if hold else None,
                pending_id=None,
            )
        )
    return outcomes


def _find_pending(state: InventoryState, pending_id: str) -> PendingAutoOrder:
    """대기 중인 확인 대기를 찾는다. 없으면 404, 이미 주문했거나 넘겼으면 422."""
    pending = next((p for p in state.pending_orders if p.pending_id == pending_id), None)
    if pending is None:
        raise InventoryNotFound(INVENTORY_PENDING_NOT_FOUND_MESSAGE)
    if pending.status is not PendingStatus.PENDING:
        raise InventoryError(INVENTORY_PENDING_CLOSED_MESSAGE)
    return pending


def _close_pending(state: InventoryState, pending: PendingAutoOrder, **changes) -> PendingAutoOrder:
    closed = pending.model_copy(update={**changes, "updated_at": utcnow()})
    state.pending_orders = [closed if p.pending_id == pending.pending_id else p for p in state.pending_orders]
    return closed


def confirm_pending(state: InventoryState, pending_id: str, supplier: SupplierProvider) -> Order:
    """알림 후 확인: 확인 대기를 그때 다시 검사하고 주문한다. 막히면 InventoryError(state는 그대로)."""
    pending = _find_pending(state, pending_id)
    request_id = f"auto:{pending.close_id}:{pending.item_id}"
    order = next((o for o in state.orders if o.request_id == request_id), None)
    if order is None:
        blocker = confirm_blocker(state, pending, utcnow())
        if blocker is not None:
            raise InventoryError(blocker)
        item = find_item(state, pending.item_id)
        line = OrderLine(item_id=item.item_id, quantity=pending.quantity, unit_price=pending.unit_price)
        holds_before = len(state.holds)
        order = _submit(
            state, request_id=request_id, supplier_id=item.supplier_id, lines=[line], origin=OrderOrigin.AUTO, supplier=supplier
        )
        _alert_order_result(state, order, state.holds[holds_before:])
    _close_pending(state, pending, status=PendingStatus.ORDERED, order_id=order.order_id)
    return order


def dismiss_pending(state: InventoryState, pending_id: str) -> PendingAutoOrder:
    """확인 대기를 주문하지 않고 넘긴다. 알림은 남기지 않는다."""
    return _close_pending(state, _find_pending(state, pending_id), status=PendingStatus.DISMISSED)


def suggest_policy(state: InventoryState, item_id: str, llm: LLMProvider) -> PolicySuggestion:
    """AI 추천을 받아 '확인 전'으로 둔다. 기준(배송 기간·단가)이 있어야 한다. 실패하면 state는 그대로다."""
    item = find_item(state, item_id)
    policy = state.policies.get(item_id)
    if policy is None:
        raise InventoryError(INVENTORY_POLICY_REQUIRED_MESSAGE)
    prompt = advisor.render_prompt(item, policy, on_hand(state.ledger, item_id), daily_usage(state.ledger, item_id))
    suggestion = advisor.suggest(llm, prompt)
    state.suggestions[item_id] = suggestion
    return suggestion


def apply_suggestion(state: InventoryState, item_id: str) -> ReorderPolicy:
    """추천의 최소·목표·구매 단위를 기준에 반영하고 추천을 지운다(배송 기간·단가는 그대로)."""
    find_item(state, item_id)
    suggestion = state.suggestions.get(item_id)
    if suggestion is None:
        raise InventoryNotFound(INVENTORY_SUGGESTION_NOT_FOUND_MESSAGE)
    current = state.policies.get(item_id)
    if current is None:
        raise InventoryError(INVENTORY_POLICY_REQUIRED_MESSAGE)
    policy = current.model_copy(
        update={"min_stock": suggestion.min_stock, "target_stock": suggestion.target_stock, "purchase_unit": suggestion.purchase_unit}
    )
    state.policies[item_id] = policy
    del state.suggestions[item_id]
    return policy
