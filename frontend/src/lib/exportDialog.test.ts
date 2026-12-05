import { describe, expect, it } from "vitest";

import { EXPORT_INITIAL, exportAfter, exportTarget } from "./exportDialog";

describe("exportAfter", () => {
  it("처음에는 닫혀 있고 PDF가 골라져 있다", () => {
    expect(EXPORT_INITIAL).toEqual({ open: false, format: "pdf" });
  });

  it("열면 열리고, 열려 있는 동안 형식을 바꾼다", () => {
    const opened = exportAfter(EXPORT_INITIAL, { type: "open" });
    expect(opened.open).toBe(true);
    expect(exportAfter(opened, { type: "choose", format: "docx" })).toEqual({ open: true, format: "docx" });
  });

  it("닫혀 있을 때의 형식 고르기는 받지 않는다", () => {
    expect(exportAfter(EXPORT_INITIAL, { type: "choose", format: "html" })).toBe(EXPORT_INITIAL);
  });

  it("닫기·파일 준비하기·막힘은 열림을 거두고 고른 형식은 남긴다", () => {
    const state = exportAfter(exportAfter(EXPORT_INITIAL, { type: "open" }), { type: "choose", format: "html" });
    for (const type of ["close", "prepare", "disabled"] as const) {
      expect(exportAfter(state, { type })).toEqual({ open: false, format: "html" });
    }
  });
});

describe("exportTarget", () => {
  it("파일 이름의 _V{n} 꼬리를 ' · V{n}'으로 읽는다", () => {
    expect(exportTarget("브랜딩 초안_V2")).toBe("브랜딩 초안 · V2");
    expect(exportTarget("이름_V10")).toBe("이름 · V10");
  });
  it("버전 꼬리가 없으면 그대로 둔다", () => {
    expect(exportTarget("이름")).toBe("이름");
  });
});
