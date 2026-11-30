import { describe, expect, it } from "vitest";

import type { GlossaryTerm } from "../api/types";
import { markSection, markTerms, openTerm } from "./terms";

const IR: GlossaryTerm = { term: "IR", aliases: [], meaning: "투자 설명", example: "예" };
const VALUE: GlossaryTerm = { term: "기업가치", aliases: ["밸류에이션"], meaning: "회사 값", example: "예" };
const MARKET: GlossaryTerm = { term: "시장", aliases: [], meaning: "짧은 용어", example: "예" };
const SIZE: GlossaryTerm = { term: "시장 규모", aliases: [], meaning: "긴 용어", example: "예" };
const G = [IR, VALUE, MARKET, SIZE];

describe("markTerms", () => {
  it("용어를 조각으로 나눈다", () => {
    expect(markTerms("다음 IR 준비", G)).toEqual([
      { kind: "text", text: "다음 " },
      { kind: "term", text: "IR", entry: IR },
      { kind: "text", text: " 준비" },
    ]);
  });
  it("다른 표기도 대표 용어로 묶는다", () => {
    expect(markTerms("밸류에이션", G)).toEqual([{ kind: "term", text: "밸류에이션", entry: VALUE }]);
  });
  it("긴 용어가 먼저다", () => {
    expect(markTerms("시장 규모", G)).toEqual([{ kind: "term", text: "시장 규모", entry: SIZE }]);
  });
  it("같은 용어는 처음 한 번만", () => {
    expect(markTerms("IR 그리고 IR", G).filter((p) => p.kind === "term")).toHaveLength(1);
  });
  it("라틴 문자 용어는 단어 안에서 맞지 않는다", () => {
    expect(markTerms("FIRST", G)).toEqual([{ kind: "text", text: "FIRST" }]);
  });
  it("skip에 있는 용어는 표시하지 않는다", () => {
    expect(markTerms("IR", G, new Set(["IR"]))).toEqual([{ kind: "text", text: "IR" }]);
  });
  it("용어가 없으면 글 하나", () => {
    expect(markTerms("그냥 글", [])).toEqual([{ kind: "text", text: "그냥 글" }]);
  });
});

describe("markSection", () => {
  it("섹션 안 여러 글에서 처음 한 번만", () => {
    const [first, second] = markSection(["IR 첫 글", "IR 둘째 글"], G);
    expect(first.some((p) => p.kind === "term")).toBe(true);
    expect(second.some((p) => p.kind === "term")).toBe(false);
  });
});

describe("빈 표기", () => {
  it("빈 다른 표기는 건너뛰어 글을 쪼개지 않는다", () => {
    const entry: GlossaryTerm = { term: "IR", aliases: [""], meaning: "투자 설명", example: "예" };
    expect(markTerms("다음 IR", [entry])).toEqual([
      { kind: "text", text: "다음 " },
      { kind: "term", text: "IR", entry },
    ]);
    expect(markTerms("글", [entry])).toEqual([{ kind: "text", text: "글" }]);
  });
});

describe("openTerm", () => {
  const pieces = markTerms("다음 IR", G);
  it("열어 둔 용어가 글에 있으면 그대로", () => {
    expect(openTerm(pieces, "IR")).toBe("IR");
  });
  it("글이 바뀌어 용어가 없어지면 닫힌 것", () => {
    expect(openTerm(markTerms("다른 글", G), "IR")).toBeNull();
    expect(openTerm(pieces, null)).toBeNull();
  });
});
