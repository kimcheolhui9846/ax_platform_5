import { describe, expect, it } from "vitest";

import { guideSeenKey, readGuideSeen, writeGuideSeen } from "./guide";

function memory(): Storage {
  const map = new Map<string, string>();
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => void map.set(k, v), removeItem: (k) => void map.delete(k) } as Storage;
}

describe("guide seen", () => {
  it("처음에는 보지 않았다", () => expect(readGuideSeen(memory(), "ir_pitch")).toBe(false));
  it("쓰면 본 것이다", () => {
    const s = memory();
    writeGuideSeen(s, "ir_pitch");
    expect(readGuideSeen(s, "ir_pitch")).toBe(true);
    expect(readGuideSeen(s, "branding")).toBe(false);
  });
  it("저장소가 없으면 자동으로 열지 않는다", () => expect(readGuideSeen(null, "ir_pitch")).toBe(true));
  it("읽기 예외도 자동으로 열지 않는다", () => {
    const broken = { getItem: () => { throw new Error("x"); } } as unknown as Storage;
    expect(readGuideSeen(broken, "ir_pitch")).toBe(true);
  });
  it("쓰기 예외는 삼킨다", () => {
    const broken = { setItem: () => { throw new Error("x"); } } as unknown as Storage;
    expect(() => writeGuideSeen(broken, "ir_pitch")).not.toThrow();
  });
  it("키", () => expect(guideSeenKey("ir_pitch")).toBe("ax.guide-seen.ir_pitch"));
});
