// 앱 안 알림 목록 화면 모델(순수). 문구는 종류·품목 이름·수량·금액으로 만든다.
import type { InventoryAlert, InventoryView } from "../api/types";
import { dateText, HOLD_LABELS, moneyText, quantityText } from "../lib/inventory/format";

export const ALERT_SHOWN = 20;
const UNKNOWN_ITEM = "지운 품목";

export type AlertRow = { alertId: string; text: string; at: string };

function alertText(alert: InventoryAlert, name: string, unit: string): string {
  const quantity = alert.quantity === null ? "" : ` ${quantityText(alert.quantity, unit)}`;
  switch (alert.kind) {
    case "needs_confirm":
      return `${name}${quantity}${alert.amount === null ? "" : `(${moneyText(alert.amount)})`}를 주문할지 확인해 주세요.`;
    case "before_order":
      return `${name}${quantity}를 곧 자동 주문해요.`;
    case "ordered":
      return `${name}${quantity} 주문이 접수됐어요.`;
    case "failed":
      return alert.hold_reason === null ? `${name} 자동 주문을 보류했어요.` : `${name} 자동 주문을 보류했어요: ${HOLD_LABELS[alert.hold_reason]}`;
  }
}

/** 최근 것 먼저 20개. */
export function alertRows(view: InventoryView): AlertRow[] {
  return [...view.alerts]
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
    .slice(0, ALERT_SHOWN)
    .map((a) => {
      const item = view.items.find((v) => v.item.item_id === a.item_id)?.item;
      return { alertId: a.alert_id, text: alertText(a, item?.name ?? UNKNOWN_ITEM, item?.unit ?? ""), at: dateText(a.created_at) };
    });
}
