import { describe, expect, it } from "vitest";

import css from "./inventory.css?raw";

const rule = (selector: string) => css.split("\n").find((line) => line.startsWith(selector)) ?? "";

describe("재고 표·패널 간격(12.05 2차 4·5·6)", () => {
  it("S11: 주문·입고 품목 행마다 구분선이 있고 입고 기록을 펼친 행과 펼침 사이에는 없다", () => {
    expect(rule(".inv-orders .data-table tbody td")).toContain("border-bottom: var(--line-width) solid");
    expect(rule(".inv-orders .data-table tbody tr:has(+ .data-table-expansion) td")).toContain("border-bottom: 0");
  });

  it("S08: 알림 묶음 아래에 여백이 있다", () => {
    expect(rule(".inv-option-group")).toMatch(/margin-bottom: var\(--space-\d+\)/);
  });

  it("S09: 선택 버튼과 안내 사이 간격과 행 아래 여백이 있다", () => {
    const pick = rule(".inv-pick {");
    expect(pick).toContain("gap: var(--space-2)");
    expect(pick).toContain("padding-block");
  });
});
