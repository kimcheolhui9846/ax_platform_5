import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import type { PendingRow } from "../../inventory/orderModel";
import { button, click, expand } from "../../testing/shallow";
import { OrdersScreen } from "./OrdersScreen";
import type { OrdersHandlers } from "./OrdersScreen";

vi.mock("react", async (original) => (await import("../../testing/shallow")).stubHooks(await original()));

const ROW: PendingRow = { pendingId: "pa-1", name: "설탕", quantityText: "30 kg", unitPriceText: "1,800원", amountText: "54,000원", createdText: "2026-11-08" };

function handlers() {
  return { onConfirmPending: vi.fn(), onDismissPending: vi.fn() } as unknown as OrdersHandlers & {
    onConfirmPending: ReturnType<typeof vi.fn>;
    onDismissPending: ReturnType<typeof vi.fn>;
  };
}
const draw = (pending: PendingRow[], on: OrdersHandlers, busy: "order" | "resolve" | null = null) => (
  <OrdersScreen orders={[]} holds={[]} pending={pending} saved={0} busy={busy} on={on} />
);

describe("OrdersScreen 확인을 기다리는 자동 주문", () => {
  it("대기 행이 있으면 보류 묶음보다 앞에 묶음과 두 버튼", () => {
    const html = renderToString(draw([ROW], handlers()));
    expect(html).toContain("확인을 기다리는 자동 주문");
    expect(html.indexOf("확인을 기다리는 자동 주문")).toBeLessThan(html.indexOf("<h2>보류</h2>"));
    expect(html).toContain("설탕");
    expect(html).toContain("30 kg");
    expect(html).toContain("54,000원");
    expect(html).toMatch(/aria-label="설탕 주문하기"/);
    expect(html).toMatch(/aria-label="설탕 넘기기"/);
  });
  it("없으면 묶음을 그리지 않는다", () => {
    expect(renderToString(draw([], handlers()))).not.toContain("확인을 기다리는 자동 주문");
  });
  it("버튼을 누르면 그 대기의 id로 콜백", () => {
    const on = handlers();
    const tree = expand(draw([ROW], on));
    click(button(tree, "주문하기"));
    click(button(tree, "넘기기"));
    expect(on.onConfirmPending).toHaveBeenCalledWith("pa-1");
    expect(on.onDismissPending).toHaveBeenCalledWith("pa-1");
  });
  it("요청 중에는 두 버튼이 막히고 진행 글", () => {
    const html = renderToString(draw([ROW], handlers(), "order"));
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>주문 중…/);
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>넘기기/);
  });
});
