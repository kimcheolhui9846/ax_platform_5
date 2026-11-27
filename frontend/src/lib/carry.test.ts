import { expect, it } from "vitest";

import { carryIsFrom, carryKey } from "./carry";

it("carryIsFrom은 키의 세션이 같을 때만 참이다", () => {
  const key = carryKey("branding", { sessionId: "s1", version: 2 });
  expect(carryIsFrom(key, "s1")).toBe(true);
  expect(carryIsFrom(key, "s")).toBe(false);
  expect(carryIsFrom(key, "branding")).toBe(false);
});

it("carryKey는 과제·세션·버전을 잇는다", () => {
  expect(carryKey("branding", { sessionId: "s1", version: 2 })).toBe("branding:s1:2");
});
