import { describe, expect, it } from "vitest";

import { glossaryShouldLoad } from "./glossary";

describe("glossaryShouldLoad", () => {
  const base = { done: false, pending: false, failures: 0, tasksArrived: false };
  const cases: [string, Partial<typeof base>, boolean][] = [
    ["처음에는 부른다", {}, true],
    ["성공한 뒤에는 부르지 않는다", { done: true }, false],
    ["받는 중에는 부르지 않는다", { pending: true }, false],
    ["과제 목록 전에 한 번 실패하면 멈춘다", { failures: 1 }, false],
    ["과제 목록이 온 뒤에는 한 번 더 부른다", { failures: 1, tasksArrived: true }, true],
    ["두 번 실패하면 더 부르지 않는다", { failures: 2, tasksArrived: true }, false],
    ["과제 목록이 온 뒤 받는 중이면 부르지 않는다", { pending: true, tasksArrived: true }, false],
    ["성공했으면 과제 목록이 와도 부르지 않는다", { done: true, tasksArrived: true }, false],
  ];
  it.each(cases)("%s", (_name, overrides, expected) => {
    expect(glossaryShouldLoad({ ...base, ...overrides })).toBe(expected);
  });
});
