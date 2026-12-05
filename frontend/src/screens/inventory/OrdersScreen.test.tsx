import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import type { OrderTableRow } from "../../inventory/orderModel";
import { button, click, expand, findAll, submit, textOf } from "../../testing/shallow";
import { OrdersScreen } from "./OrdersScreen";
import type { OrdersHandlers } from "./OrdersScreen";

vi.mock("react", async (original) => (await import("../../testing/shallow")).stubHooks(await original()));

const row = (patch: Partial<OrderTableRow>): OrderTableRow => ({
  key: "k", kind: "order", title: "t", note: "", ordered: "1 kg", received: "0 kg", remaining: "1 kg", statusLabel: "주문 접수", detail: null, actions: [], receipt: null, ...patch,
});
const PENDING = row({
  key: "pending:pa-1", kind: "pending", title: "설탕", ordered: "30 kg", received: "—", remaining: "—", statusLabel: "확인 대기", detail: "단가 1,800원 · 금액 54,000원",
  actions: [{ type: "dismiss", label: "넘기기", primary: false, targetId: "pa-1" }, { type: "confirm", label: "주문하기", primary: true, targetId: "pa-1" }],
});
const HOLD = row({
  key: "hold:h-1", kind: "hold", title: "밀가루", ordered: "—", received: "—", remaining: "—", statusLabel: "보류", detail: "가격이 바뀌었어요",
  actions: [{ type: "resolve", label: "해결로 표시", primary: false, targetId: "h-1" }],
});
const target = (itemId: string, name: string, remainingRaw: string) => ({ orderId: "o-1", itemId, name, unit: "개", remainingRaw, received: "0 개" });
const RECEIPT_ACTION = { type: "receipt", label: "입고 기록", primary: false, targetId: "o-1" } as const;
const LINE_A = row({ key: "order:o-1:a", title: "한빛 · 원단", receipt: target("a", "원단", "20"), actions: [RECEIPT_ACTION] });
const LINE_B = row({ key: "order:o-1:b", title: "한빛 · 실", receipt: target("b", "실", "10"), actions: [RECEIPT_ACTION] });

const handlers = () => ({ onConfirmPending: vi.fn(), onDismissPending: vi.fn(), onResolveHold: vi.fn(), onReceive: vi.fn(), onEdited: vi.fn() }) as unknown as OrdersHandlers & Record<string, ReturnType<typeof vi.fn>>;
const draw = (rows: OrderTableRow[], on: OrdersHandlers, busy: "order" | "resolve" | "save" | null = null, initialOpen?: string) => (
  <OrdersScreen rows={rows} busy={busy} on={on} initialOpen={initialOpen} />
);

describe("OrdersScreen 한 표", () => {
  it("여섯 열 머리글과 행의 칸, 확인 대기·보류 상태가 상태 열에", () => {
    const html = renderToString(draw([PENDING, HOLD], handlers()));
    for (const h of ["주문·품목", "주문 수량", "도착 수량", "남은 수량", "상태", "내역"]) expect(html).toContain(`${h}</th>`);
    expect(html).toContain("설탕");
    expect(html).toContain("30 kg");
    expect(html).toMatch(/inv-status inv-status-pending[^>]*>확인 대기/);
    expect(html).toMatch(/inv-status inv-status-hold[^>]*>보류/);
    expect(html).toContain("가격이 바뀌었어요");
    expect(html).toContain("54,000원");
  });
  it("행이 없으면 안내만", () => {
    const html = renderToString(draw([], handlers()));
    expect(html).toContain("확인할 주문과 보류가 없어요");
    expect(html).not.toContain("<table");
  });
  it("확인 대기의 버튼은 그 대기의 id로 콜백, 보류는 해결로 표시", () => {
    const on = handlers();
    const tree = expand(draw([PENDING, HOLD], on));
    click(button(tree, "주문하기"));
    click(button(tree, "넘기기"));
    click(button(tree, "해결로 표시"));
    expect(on.onConfirmPending).toHaveBeenCalledWith("pa-1");
    expect(on.onDismissPending).toHaveBeenCalledWith("pa-1");
    expect(on.onResolveHold).toHaveBeenCalledWith("h-1");
  });
  it("요청 중에는 버튼이 막히고 진행 글", () => {
    const html = renderToString(draw([PENDING], handlers(), "order"));
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>주문 중…/);
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>넘기기/);
  });
});

describe("OrdersScreen 입고는 행마다 접힌 채 시작하고 펼친 행 아래에서 그 줄만 저장(12.05 S11)", () => {
  it("처음에는 입력 칸이 없고 입고 기록 버튼만 있다", () => {
    const html = renderToString(draw([LINE_A, LINE_B], handlers()));
    expect(html.match(/>입고 기록</g)?.length).toBe(2);
    expect(html).not.toContain("입고 수량(");
    expect(html).toMatch(/aria-expanded="false"/);
  });
  it("펼친 줄만 그 행 바로 아래에 '입고 수량 [칸] 저장'", () => {
    const html = renderToString(draw([LINE_A, LINE_B], handlers(), null, "order:o-1:b"));
    expect(html).toMatch(/aria-label="실 입고 수량\(개\)"[^>]*value="10"/);
    expect(html).not.toContain("원단 입고 수량");
    expect(html).toMatch(/aria-expanded="true"/);
    expect(html.indexOf("한빛 · 실")).toBeLessThan(html.indexOf("입고 수량</label>"));
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*>입고 저장</);
  });
  it("저장은 펼친 그 줄 하나만 보낸다", () => {
    const onReceive = vi.fn();
    const on = { onReceive, onEdited: vi.fn() } as unknown as OrdersHandlers;
    const tree = expand(draw([LINE_A, LINE_B], on, null, "order:o-1:b"));
    const [form] = findAll(tree, "form");
    expect(textOf(form)).toContain("입고 수량");
    submit(form);
    expect(onReceive).toHaveBeenCalledWith("o-1", [{ item_id: "b", quantity: "10", already_counted: false }]);
  });
  it("요청 중에는 입력과 저장이 막힌다", () => {
    expect(renderToString(draw([LINE_A], handlers(), "save", "order:o-1:a"))).toMatch(/<button[^>]*disabled=""[^>]*>저장 중…/);
  });
});
