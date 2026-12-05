import type { AutoMethod, AutoOrderRequest, AutoOrderSetting, InventorySettingsRequest, ItemDraft, ItemKind, ItemView, Procurement, ReorderPolicyRequest } from "../api/types";
import type { ReceiptTarget } from "./orderModel";

export const MAX_BULK_ROWS = 200;

/** 일괄 등록 표의 한 줄(입력 중인 글). */
export type BulkRow = {
  name: string;
  option: string;
  kind: ItemKind;
  unit: string;
  procurement: Procurement;
  supplierId: string;
  quantity: string;
};

export function emptyBulkRow(): BulkRow {
  return { name: "", option: "", kind: "material", unit: "", procurement: "purchase", supplierId: "", quantity: "" };
}

const QUANTITY = /^\d+(\.\d+)?$/;

/** 사용자가 아무것도 바꾸지 않은 줄(기본값 그대로). 하나라도 바꿨으면 빈 줄이 아니라서 검사에서 걸린다. */
function rowIsBlank(row: BulkRow): boolean {
  const blank = emptyBulkRow();
  return (Object.keys(blank) as (keyof BulkRow)[]).every((key) => row[key].trim() === blank[key]);
}

function rowIsValid(row: BulkRow): boolean {
  return row.name.trim() !== "" && row.unit.trim() !== "" && (row.quantity.trim() === "" || QUANTITY.test(row.quantity.trim()));
}

/** 빈 줄은 건너뛰고, 쓴 줄이 모두 올바르면 등록할 목록을 준다(아니면 null). */
export function bulkDrafts(rows: BulkRow[]): ItemDraft[] | null {
  const filled = rows.filter((row) => !rowIsBlank(row));
  if (filled.length === 0 || !filled.every(rowIsValid)) return null;
  return filled.map((row) => ({
    name: row.name.trim(),
    option: row.option.trim() === "" ? null : row.option.trim(),
    kind: row.kind,
    unit: row.unit.trim(),
    procurement: row.procurement,
    supplier_id: row.supplierId === "" ? null : row.supplierId,
    quantity: row.quantity.trim() === "" ? null : row.quantity.trim(),
  }));
}

export type PolicyFields = { min: string; target: string; unit: string; lead: string; price: string };

const WHOLE = /^\d+$/;

/** 보충 기준 입력이 모두 올바르면 요청, 아니면 null. 목표는 최소 이상이어야 한다는 건 서버가 정한다. */
export function policyRequest(f: PolicyFields): ReorderPolicyRequest | null {
  const q = [f.min, f.target, f.unit, f.price].map((t) => t.trim());
  if (!q.every((t) => QUANTITY.test(t)) || !WHOLE.test(f.lead.trim())) return null;
  return { min_stock: q[0], target_stock: q[1], purchase_unit: q[2], lead_days: Number(f.lead.trim()), unit_price: q[3] };
}

export type SettingsFields = { address: string; ratio: string; staleDays: string };

export function settingsRequest(f: SettingsFields): InventorySettingsRequest | null {
  if (!QUANTITY.test(f.ratio.trim()) || !WHOLE.test(f.staleDays.trim())) return null;
  return { address: f.address.trim(), anomaly_drop_ratio: f.ratio.trim(), stale_days: Number(f.staleDays.trim()) };
}

// ---- 입고 양식 ----

export type ReceiptFieldLine = { itemId: string; quantity: string; alreadyCounted: boolean };

/** 빈 칸 줄은 보내지 않고, 쓴 줄이 모두 양수여야 한다. 쓴 줄이 없으면 null. */
export type ReceiptBody = { lines: { item_id: string; quantity: string; already_counted: boolean }[] };

export function receiptRequest(lines: ReceiptFieldLine[]): ReceiptBody | null {
  const filled = lines.filter((l) => l.quantity.trim() !== "");
  if (filled.length === 0 || !filled.every((l) => QUANTITY.test(l.quantity.trim()) && Number(l.quantity.trim()) > 0)) return null;
  return { lines: filled.map((l) => ({ item_id: l.itemId, quantity: l.quantity.trim(), already_counted: l.alreadyCounted })) };
}

/** 입고 초안(줄마다): 어느 도착 수량 위에서 쓴 입력인지(`received`)를 함께 둔다. */
export type ReceiptDraft = ReceiptFieldLine & { received: string };
export type ReceiptDrafts = Record<string, ReceiptDraft>;
/** 지금 펼쳐 둔 줄: 줄 키와 그때의 도착 수량. */
export type ReceiptOpen = { key: string; received: string };

export const receiptDraftKey = (orderId: string, itemId: string): string => `${orderId}:${itemId}`;

type ReceiptLineTarget = Pick<ReceiptTarget, "orderId" | "itemId" | "remainingRaw" | "received">;

/**
 * 그 줄의 입력. 초안이 없거나 그 뒤로 도착 수량이 바뀌었으면(저장됐으면) 남은 수량으로 새로 시작한다.
 * 다른 줄의 초안은 건드리지 않는다.
 */
export function receiptDraftFor(drafts: ReceiptDrafts, target: ReceiptLineTarget): ReceiptFieldLine {
  const draft = drafts[receiptDraftKey(target.orderId, target.itemId)];
  if (draft !== undefined && draft.received === target.received) return { itemId: draft.itemId, quantity: draft.quantity, alreadyCounted: draft.alreadyCounted };
  return { itemId: target.itemId, quantity: target.remainingRaw, alreadyCounted: false };
}

export function withReceiptDraft(drafts: ReceiptDrafts, target: ReceiptLineTarget, patch: Partial<Omit<ReceiptFieldLine, "itemId">>): ReceiptDrafts {
  const next = { ...receiptDraftFor(drafts, target), ...patch };
  return { ...drafts, [receiptDraftKey(target.orderId, target.itemId)]: { ...next, received: target.received } };
}

/** 펼침은 같은 줄이고 그 뒤로 도착 수량이 바뀌지 않았을 때만 열려 있다(저장이 성공하면 저절로 접힌다). */
export function receiptOpenFor(open: ReceiptOpen | null, target: ReceiptLineTarget): boolean {
  return open !== null && open.key === receiptDraftKey(target.orderId, target.itemId) && open.received === target.received;
}

// ---- 자동 주문 양식 ----

export type AutoFields = { enabled: boolean; consent: boolean; perOrder: string; monthly: string; method: AutoMethod; notifyBefore: boolean };

export const DEFAULT_PER_ORDER_LIMIT = "100000";
export const DEFAULT_MONTHLY_LIMIT = "300000";

const MONEY = /^\d+(\.\d{1,2})?$/;

/** 설정이 있으면 그 값, 없으면 꺼짐·알림 후 확인·주문 전 알림 받기와 시작 한도(서버가 한도를 필수로 받는다). */
export function autoOrderStart(setting: AutoOrderSetting | null): AutoFields {
  return {
    enabled: setting?.enabled ?? false,
    consent: setting?.consented_at != null,
    perOrder: setting?.per_order_limit ?? DEFAULT_PER_ORDER_LIMIT,
    monthly: setting?.monthly_limit ?? DEFAULT_MONTHLY_LIMIT,
    method: setting?.method ?? "confirm",
    notifyBefore: setting?.notify_before ?? true,
  };
}

/** 한도가 금액 글이고, 켜려면 동의했을 때만 요청이 된다. */
export function autoOrderRequest(f: AutoFields): AutoOrderRequest | null {
  const perOrder = f.perOrder.trim();
  const monthly = f.monthly.trim();
  if (!MONEY.test(perOrder) || !MONEY.test(monthly) || (f.enabled && !f.consent)) return null;
  return { enabled: f.enabled, consent: f.consent, per_order_limit: perOrder, monthly_limit: monthly, method: f.method, notify_before: f.notifyBefore };
}

/** 자동 주문 양식은 저장이 성공했거나 그 품목의 설정이 바뀌면 처음 값으로 다시 시작한다. */
export function autoFormKey(saved: number, item: ItemView): string {
  return `${saved}:${item.item.item_id}:${JSON.stringify(item.auto_order)}`;
}
