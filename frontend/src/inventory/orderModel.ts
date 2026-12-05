// 주문 관련 화면 모델(순수): 제안·주문 초안·주문 확인·주문 카드·보류·자동 주문.
import type { AutoMethod, Hold, InventoryView, ItemView, Order, OrderStatus } from "../api/types";
import {
  dateText,
  HOLD_LABELS,
  lineAmount,
  moneyText,
  ORDER_STATUS_LABELS,
  ORIGIN_LABELS,
  quantityText,
  remainingQuantity,
  sumAmounts,
} from "../lib/inventory/format";
import { alertRows } from "./alertModel";
import type { AlertRow } from "./alertModel";
import type { OrderDraft, OrderResultNotice } from "./state";

const byName = (a: string, b: string) => a.localeCompare(b, "ko");

/** 주문할 수 있는 품목(숨기지 않은 구매 품목 + 거래처 + 보충 기준). */
function orderable(v: ItemView): boolean {
  return !v.item.archived && v.item.procurement === "purchase" && v.item.supplier_id !== null && v.policy !== null;
}

function supplierName(view: InventoryView, supplierId: string): string {
  return view.suppliers.find((s) => s.supplier_id === supplierId)?.name ?? "알 수 없는 거래처";
}

const itemOf = (view: InventoryView, itemId: string): ItemView | undefined => view.items.find((v) => v.item.item_id === itemId);

// ---- 제안·초안 ----

export type ProposalGroup = {
  supplierId: string;
  supplierName: string;
  lines: { itemId: string; name: string; unit: string; suggested: string; unitPrice: string }[];
};

export function orderProposals(view: InventoryView): ProposalGroup[] {
  const groups = new Map<string, ProposalGroup>();
  for (const v of view.items) {
    const supplierId = v.item.supplier_id;
    if (!orderable(v) || v.status !== "short" || v.suggested_quantity === null || v.policy === null || supplierId === null) continue;
    const group = groups.get(supplierId) ?? { supplierId, supplierName: supplierName(view, supplierId), lines: [] };
    group.lines.push({ itemId: v.item.item_id, name: v.item.name, unit: v.item.unit, suggested: v.suggested_quantity, unitPrice: v.policy.unit_price });
    groups.set(supplierId, group);
  }
  return [...groups.values()]
    .map((g) => ({ ...g, lines: [...g.lines].sort((a, b) => byName(a.name, b.name)) }))
    .sort((a, b) => byName(a.supplierName, b.supplierName));
}

export function draftFromProposal(group: ProposalGroup, requestId: string): OrderDraft {
  return {
    requestId,
    supplierId: group.supplierId,
    lines: group.lines.map((l) => ({ itemId: l.itemId, quantity: l.suggested, unitPrice: l.unitPrice })),
    repriced: false,
  };
}

/** 보류가 생긴 뒤에 그 품목을 담은 주문이 있고 거절되지 않았다. */
function reorderedAfter(view: InventoryView, hold: InventoryView["holds"][number]): boolean {
  const since = Date.parse(hold.created_at);
  return view.orders.some(
    (o) => o.status !== "rejected" && Date.parse(o.created_at) > since && o.lines.some((l) => l.item_id === hold.item_id),
  );
}
export function draftFromHold(view: InventoryView, holdId: string, requestId: string): OrderDraft | null {
  const hold = view.holds.find((h) => h.hold_id === holdId);
  if (hold === undefined || hold.reason !== "price_changed" || hold.current_unit_price === null) return null;
  if (reorderedAfter(view, hold)) return null; // 이미 다시 주문했다(두 번 주문하지 않게)
  const item = itemOf(view, hold.item_id);
  if (item === undefined || !orderable(item) || item.item.supplier_id === null) return null;
  const heldOrder = hold.order_id === null ? undefined : view.orders.find((o) => o.order_id === hold.order_id);
  const quantity = heldOrder?.lines.find((l) => l.item_id === hold.item_id)?.quantity ?? item.suggested_quantity;
  if (quantity === null || quantity === undefined) return null;
  return {
    requestId,
    supplierId: item.item.supplier_id,
    lines: [{ itemId: hold.item_id, quantity, unitPrice: hold.current_unit_price }],
    repriced: true,
  };
}

// ---- 주문 확인 카드 ----

export type OrderConfirmModel = {
  supplierName: string;
  address: string;
  addressMissing: boolean;
  lines: { itemId: string; name: string; unit: string; quantity: string; unitPriceText: string; amountText: string; valid: boolean }[];
  totalText: string;
  canSubmit: boolean;
  repriced: boolean;
};

function positiveQuantity(text: string): boolean {
  return /^\d+(\.\d+)?$/.test(text) && Number(text) > 0;
}

export function orderConfirmModel(view: InventoryView, draft: OrderDraft): OrderConfirmModel {
  const address = view.settings.address.trim();
  const lines = draft.lines.map((l) => {
    const item = itemOf(view, l.itemId);
    const valid = positiveQuantity(l.quantity);
    const amount = valid ? lineAmount(l.quantity, l.unitPrice) : null;
    return {
      itemId: l.itemId,
      name: item?.item.name ?? "알 수 없는 품목",
      unit: item?.item.unit ?? "",
      quantity: l.quantity,
      unitPriceText: moneyText(l.unitPrice),
      amountText: amount === null ? "-" : moneyText(amount),
      valid,
      amount,
    };
  });
  return {
    supplierName: supplierName(view, draft.supplierId),
    address,
    addressMissing: address === "",
    lines: lines.map(({ amount: _amount, ...line }) => line),
    totalText: moneyText(sumAmounts(lines.flatMap((l) => (l.amount === null ? [] : [l.amount])))),
    canSubmit: lines.length > 0 && lines.every((l) => l.valid) && address !== "",
    repriced: draft.repriced,
  };
}

export function orderResultText(notice: OrderResultNotice): string {
  switch (notice.status) {
    case "accepted":
      return "주문이 접수됐어요";
    case "rejected":
      return notice.holdReason === null ? "주문이 거절됐어요" : `주문이 거절됐어요: ${HOLD_LABELS[notice.holdReason]}`;
    case "unknown":
      return "접수 여부를 확인하지 못했어요. 주문·입고 탭에서 다시 확인해 주세요";
    default:
      return `${ORDER_STATUS_LABELS[notice.status]}`;
  }
}

export type OrderPanel = { confirm: OrderConfirmModel | null; result: string | null };

// ---- 주문·입고 탭 ----

export type OrderCard = {
  orderId: string;
  supplierName: string;
  originLabel: string;
  statusLabel: string;
  status: OrderStatus;
  createdDate: string;
  totalText: string;
  lines: { itemId: string; name: string; unit: string; ordered: string; received: string; remaining: string; remainingRaw: string }[];
  canRefresh: boolean;
  canReceive: boolean;
};

export function orderCards(view: InventoryView): OrderCard[] {
  return view.orders.map((o) => ({
    orderId: o.order_id,
    supplierName: supplierName(view, o.supplier_id),
    originLabel: ORIGIN_LABELS[o.origin],
    statusLabel: ORDER_STATUS_LABELS[o.status],
    status: o.status,
    createdDate: dateText(o.created_at),
    totalText: moneyText(o.total),
    lines: o.lines.map((l) => {
      const item = itemOf(view, l.item_id);
      const unit = item?.item.unit ?? "";
      const remainingRaw = remainingQuantity(l.quantity, l.received);
      return {
        itemId: l.item_id,
        name: item?.item.name ?? "알 수 없는 품목",
        unit,
        ordered: quantityText(l.quantity, unit),
        received: quantityText(l.received, unit),
        remaining: quantityText(remainingRaw, unit),
        remainingRaw,
      };
    }),
    canRefresh: o.status === "unknown",
    canReceive: o.status === "accepted" || o.status === "partially_received",
  }));
}

// ---- 보류 ----

export type HoldRow = {
  holdId: string;
  itemName: string;
  reasonLabel: string;
  createdDate: string;
  orderId: string | null;
  canReview: boolean;
  reordered: boolean; // 보류 뒤에 그 품목을 다시 주문했다(해결로 표시하면 된다)
  canRefresh: boolean;
  priceText: string | null;
};

export function holdRows(view: InventoryView): HoldRow[] {
  return view.holds
    .filter((h) => !h.resolved)
    .map((h) => ({
      holdId: h.hold_id,
      itemName: itemOf(view, h.item_id)?.item.name ?? "알 수 없는 품목",
      reasonLabel: HOLD_LABELS[h.reason],
      createdDate: dateText(h.created_at),
      orderId: h.order_id,
      canReview: draftFromHold(view, h.hold_id, "") !== null,
      reordered: reorderedAfter(view, h),
      canRefresh: view.orders.find((o) => o.order_id === h.order_id)?.status === "unknown",
      priceText: h.current_unit_price === null ? null : moneyText(h.current_unit_price),
    }));
}

/** 행마다 강조할 다음 행동 하나(12.05 18). 넘기기·해결로 표시는 늘 보조라 여기에 없다. */
export function holdNextAction(row: Pick<HoldRow, "canReview" | "canRefresh">): "review" | "refresh" | null {
  if (row.canReview) return "review";
  return row.canRefresh ? "refresh" : null;
}

export function orderNextAction(card: Pick<OrderCard, "canRefresh" | "canReceive">): "refresh" | "receive" | null {
  if (card.canRefresh) return "refresh";
  return card.canReceive ? "receive" : null;
}

// ---- 확인을 기다리는 자동 주문 ----

/** 확인 대기 행의 상태 글(거절·접수와 같은 모양으로 보이지 않게 따로 둔다, 12.05 18). */
export const PENDING_STATUS_LABEL = "확인 대기";

export type PendingRow = { pendingId: string; name: string; statusLabel: string; quantityText: string; unitPriceText: string; amountText: string; createdText: string };

/** 대기 중인 것만, 최근 것 먼저. */
export function pendingRows(view: InventoryView): PendingRow[] {
  return view.pending_orders
    .filter((p) => p.status === "pending")
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
    .map((p) => {
      const item = itemOf(view, p.item_id)?.item;
      return {
        pendingId: p.pending_id,
        name: item?.name ?? "알 수 없는 품목",
        statusLabel: PENDING_STATUS_LABEL,
        quantityText: quantityText(p.quantity, item?.unit ?? ""),
        unitPriceText: moneyText(p.unit_price),
        amountText: moneyText(p.amount),
        createdText: dateText(p.created_at),
      };
    });
}

// ---- 자동 주문 탭 ----

export type AutoRow = { itemId: string; name: string; orderable: boolean; reason: string; enabled: boolean; methodText: string; limitsText: string; lastResult: string };
export type AutoModel = { rows: AutoRow[]; addressMissing: boolean; alerts: AlertRow[] };

const METHOD_LABELS: Record<AutoMethod, string> = { confirm: "알림 후 확인", auto: "자동 주문" };

/** 설정이 없거나 꺼져 있으면 꺼짐. */
function methodText(setting: ItemView["auto_order"]): string {
  return setting === null || !setting.enabled ? "꺼짐" : METHOD_LABELS[setting.method];
}

/** 그 품목의 가장 최근 자동 주문 결과(미해결 자동 보류가 더 최근이면 그 사유). */
function lastAutoResult(view: InventoryView, itemId: string): string {
  const time = (iso: string) => Date.parse(iso);
  const orders: Order[] = view.orders.filter((o) => o.origin === "auto" && o.lines.some((l) => l.item_id === itemId));
  const lastOrder = orders.reduce<Order | null>((best, o) => (best === null || time(o.created_at) > time(best.created_at) ? o : best), null);
  const isAutoHold = (h: Hold) => h.item_id === itemId && !h.resolved && (h.order_id === null || view.orders.find((o) => o.order_id === h.order_id)?.origin === "auto");
  const lastHold = view.holds.filter(isAutoHold).reduce<Hold | null>((best, h) => (best === null || time(h.created_at) > time(best.created_at) ? h : best), null);
  if (lastHold !== null && (lastOrder === null || time(lastHold.created_at) > time(lastOrder.created_at))) {
    return `${HOLD_LABELS[lastHold.reason]} · ${dateText(lastHold.created_at)}`;
  }
  if (lastOrder !== null) return `${ORDER_STATUS_LABELS[lastOrder.status]} · ${dateText(lastOrder.created_at)}`;
  return "아직 없음";
}

export function autoRows(view: InventoryView): AutoRow[] {
  return view.items
    .filter((v) => !v.item.archived && v.item.procurement === "purchase")
    .map((v) => {
      const ok = orderable(v);
      const setting = v.auto_order;
      return {
        itemId: v.item.item_id,
        name: v.item.name,
        orderable: ok,
        reason: ok ? "" : "거래처와 보충 기준이 필요해요",
        enabled: setting?.enabled ?? false,
        methodText: methodText(setting),
        limitsText: setting === null ? "설정 안 함" : `1회 ${moneyText(setting.per_order_limit)} · 월 ${moneyText(setting.monthly_limit)}`,
        lastResult: lastAutoResult(view, v.item.item_id),
      };
    });
}

export function autoModel(view: InventoryView): AutoModel {
  return { rows: autoRows(view), addressMissing: view.settings.address.trim() === "", alerts: alertRows(view) };
}

// ---- 주문·입고 한 표 (S11, 12.05 디자이너 답 4~6) ----

/** 칸에 값이 없다는 표시(미입력과 구분되는 "해당 없음"). */
export const NO_VALUE = "—";

export type RowActionType = "confirm" | "dismiss" | "resolve" | "refresh" | "review" | "receipt";
export type RowAction = { type: RowActionType; label: string; primary: boolean; targetId: string };
/** 입고를 기록할 줄: 주문 하나의 품목 하나. */
export type ReceiptTarget = { orderId: string; itemId: string; name: string; unit: string; remainingRaw: string; received: string };
export type TableRowKind = "pending" | "hold" | "order";

export type OrderTableRow = {
  key: string;
  kind: TableRowKind;
  title: string; // 주문·품목 칸: 거래처 · 품목(주문 줄), 품목(보류·확인 대기)
  note: string; // 같은 품목의 다른 주문을 가르는 보조 글(날짜·출처·총액)
  ordered: string;
  received: string;
  remaining: string;
  statusLabel: string;
  detail: string | null; // 내역 칸의 글(보류 사유 등)
  actions: RowAction[];
  receipt: ReceiptTarget | null;
};

const noQuantities = { ordered: NO_VALUE, received: NO_VALUE, remaining: NO_VALUE };

function pendingTableRow(row: PendingRow): OrderTableRow {
  return {
    key: `pending:${row.pendingId}`,
    kind: "pending",
    title: row.name,
    note: row.createdText,
    ...noQuantities,
    ordered: row.quantityText,
    statusLabel: row.statusLabel,
    detail: `단가 ${row.unitPriceText} · 금액 ${row.amountText}`,
    actions: [
      { type: "dismiss", label: "넘기기", primary: false, targetId: row.pendingId },
      { type: "confirm", label: "주문하기", primary: true, targetId: row.pendingId },
    ],
    receipt: null,
  };
}

export const HOLD_STATUS_LABEL = "보류";
const REORDERED_NOTE = "새 단가로 다시 주문했어요. 확인했으면 해결로 표시해 주세요.";

function holdTableRow(row: HoldRow): OrderTableRow {
  const next = holdNextAction(row);
  const actions: RowAction[] = [{ type: "resolve", label: "해결로 표시", primary: false, targetId: row.holdId }];
  if (row.canRefresh && row.orderId !== null) actions.push({ type: "refresh", label: "다시 확인", primary: next === "refresh", targetId: row.orderId });
  if (row.canReview) actions.push({ type: "review", label: "새 단가로 다시 주문", primary: next === "review", targetId: row.holdId });
  const detail = [row.reasonLabel, row.priceText === null ? null : `새 단가 ${row.priceText}`, row.reordered ? REORDERED_NOTE : null].filter((t) => t !== null).join(" · ");
  return { key: `hold:${row.holdId}`, kind: "hold", title: row.itemName, note: row.createdDate, ...noQuantities, statusLabel: HOLD_STATUS_LABEL, detail, actions, receipt: null };
}

/** 접수 전(불명·거절)인 주문의 줄은 들어온 수량을 말할 수 없다. */
const notReceivable = (status: OrderStatus): boolean => status === "unknown" || status === "rejected";

function orderLineRows(card: OrderCard): OrderTableRow[] {
  const next = orderNextAction(card);
  return card.lines.map((l) => {
    const canReceive = card.canReceive && Number(l.remainingRaw) > 0;
    const receipt: ReceiptTarget | null = canReceive ? { orderId: card.orderId, itemId: l.itemId, name: l.name, unit: l.unit, remainingRaw: l.remainingRaw, received: l.received } : null;
    const actions: RowAction[] = [];
    if (card.canRefresh) actions.push({ type: "refresh", label: "다시 확인", primary: next === "refresh", targetId: card.orderId });
    if (receipt !== null) actions.push({ type: "receipt", label: "입고 기록", primary: false, targetId: card.orderId });
    return {
      key: `order:${card.orderId}:${l.itemId}`,
      kind: "order" as const,
      title: `${card.supplierName} · ${l.name}`,
      note: `${card.createdDate} · ${card.originLabel} · 총액 ${card.totalText}`,
      ordered: l.ordered,
      received: notReceivable(card.status) ? NO_VALUE : l.received,
      remaining: notReceivable(card.status) ? NO_VALUE : l.remaining,
      statusLabel: card.statusLabel,
      detail: null,
      actions,
      receipt,
    };
  });
}

/** 한 표의 행: 확인 대기 → 보류 → 주문 줄(주문 하나의 품목 하나가 한 행). */
export function orderTableRows(view: InventoryView): OrderTableRow[] {
  return [...pendingRows(view).map(pendingTableRow), ...holdRows(view).map(holdTableRow), ...orderCards(view).flatMap(orderLineRows)];
}
