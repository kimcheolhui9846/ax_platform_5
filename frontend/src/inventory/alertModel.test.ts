import { describe, expect, it } from "vitest";

import type { InventoryAlert, InventoryView } from "../api/types";
import { INVENTORY } from "../preview/fixtures";
import { alertRows } from "./alertModel";

const alert = (patch: Partial<InventoryAlert> = {}): InventoryAlert => ({
  alert_id: "al-1",
  kind: "ordered",
  item_id: "it-1",
  quantity: "40",
  amount: null,
  order_id: "o-1",
  pending_id: null,
  hold_reason: null,
  created_at: "2026-11-08T03:00:00Z",
  ...patch,
});
const withAlerts = (alerts: InventoryAlert[]): InventoryView => ({ ...INVENTORY, alerts });
const textOf = (a: InventoryAlert) => alertRows(withAlerts([a]))[0].text;

describe("alertRows", () => {
  it("종류별 문구", () => {
    expect(textOf(alert({ kind: "needs_confirm", amount: "180000.00" }))).toBe("국산 밀가루 40 kg(180,000원)를 주문할지 확인해 주세요.");
    expect(textOf(alert({ kind: "before_order" }))).toBe("국산 밀가루 40 kg를 곧 자동 주문해요.");
    expect(textOf(alert({ kind: "ordered" }))).toBe("국산 밀가루 40 kg 주문이 접수됐어요.");
    expect(textOf(alert({ kind: "failed", hold_reason: "out_of_stock", quantity: null }))).toBe("국산 밀가루 자동 주문을 보류했어요: 거래처 재고가 없어요");
  });
  it("지운 품목은 품목 자리에 지운 품목", () => {
    expect(textOf(alert({ item_id: "gone", kind: "before_order", quantity: "3" }))).toContain("지운 품목");
  });
  it("최근 것 먼저 20개, 날짜", () => {
    const many = Array.from({ length: 25 }, (_, i) =>
      alert({ alert_id: `al-${i}`, created_at: `2026-11-${String(i + 1).padStart(2, "0")}T03:00:00Z` }),
    );
    const rows = alertRows(withAlerts(many));
    expect(rows).toHaveLength(20);
    expect(rows[0]).toMatchObject({ alertId: "al-24", at: "2026-11-25" });
    expect(rows[19].alertId).toBe("al-5");
  });
  it("없으면 빈 목록", () => {
    expect(alertRows(withAlerts([]))).toEqual([]);
  });
});
