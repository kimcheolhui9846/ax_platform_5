import { describe, expect, it } from "vitest";

import { estimatesShouldLoad } from "./estimates";

describe("estimatesShouldLoad", () => {
  const base = { task: "brand" as string | null, loaded: false, pending: false, failures: 0, generating: false };
  const cases: [string, Partial<typeof base>, boolean][] = [
    ["세션의 과제를 알면 부른다", {}, true],
    ["세션이 없으면 부르지 않는다", { task: null }, false],
    ["이미 받았으면 부르지 않는다", { loaded: true }, false],
    ["받는 중이면 부르지 않는다", { pending: true }, false],
    ["한 번 실패하면 생성을 시작할 때까지 기다린다", { failures: 1 }, false],
    ["한 번 실패했어도 생성을 시작하면 한 번 더 부른다", { failures: 1, generating: true }, true],
    ["두 번 실패하면 더 부르지 않는다", { failures: 2, generating: true }, false],
    ["생성 중이어도 받는 중이면 부르지 않는다", { failures: 1, generating: true, pending: true }, false],
  ];
  it.each(cases)("%s", (_name, overrides, expected) => {
    expect(estimatesShouldLoad({ ...base, ...overrides })).toBe(expected);
  });
});
