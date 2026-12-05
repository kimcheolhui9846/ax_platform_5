import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { button, click, expand, findAll, textOf } from "../testing/shallow";
import { ExportButton, ExportForm } from "./ExportDialog";

vi.mock("react", async (original) => (await import("../testing/shallow")).stubHooks(await original()));

const props = { titleId: "t", target: "브랜딩 초안 · V2", format: "pdf" as const, onFormatChange: vi.fn(), onPrepare: vi.fn(), onClose: vi.fn() };

describe("ExportForm(M01 내보내기 대화상자)", () => {
  it("내보낼 대상(문서 제목·버전)을 먼저 보이고, 앱이 지원하는 형식을 PDF · Word · HTML 순서로 보인다", () => {
    const html = renderToString(<ExportForm {...props} />);
    expect(html).toContain(">내보내기<");
    expect(html).toContain("브랜딩 초안 · V2");
    expect(html.indexOf("내보낼 대상")).toBeLessThan(html.indexOf(">PDF<"));
    expect(html.indexOf(">PDF<")).toBeLessThan(html.indexOf(">Word(.docx)<"));
    expect(html.indexOf(">Word(.docx)<")).toBeLessThan(html.indexOf(">HTML<"));
  });

  it("형식은 하나만 골라진 상태(aria-checked)로 보인다", () => {
    const tree = expand(<ExportForm {...props} format="docx" />);
    const radios = findAll(tree, "button", (element) => element.props.role === "radio");
    expect(radios.map((r) => [textOf(r), r.props["aria-checked"]])).toEqual([["PDF", false], ["Word(.docx)", true], ["HTML", false]]);
  });

  it("형식을 누르면 그 형식을 알리고, 파일 준비하기·닫기는 각자 알린다", () => {
    const onFormatChange = vi.fn();
    const onPrepare = vi.fn();
    const onClose = vi.fn();
    const tree = expand(<ExportForm {...props} onFormatChange={onFormatChange} onPrepare={onPrepare} onClose={onClose} />);
    click(button(tree, "HTML"));
    expect(onFormatChange).toHaveBeenCalledWith("html");
    click(button(tree, "파일 준비하기"));
    expect(onPrepare).toHaveBeenCalledTimes(1);
    click(button(tree, "닫기"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("보조(닫기) → 주(파일 준비하기) 순서이고 주 버튼만 primary다", () => {
    const html = renderToString(<ExportForm {...props} />);
    const footer = [...html.matchAll(/<button[^>]*class="([^"]*)"[^>]*>(닫기|파일 준비하기)</g)].map((m) => [m[2], m[1].includes("primary")]);
    expect(footer).toEqual([["닫기", false], ["파일 준비하기", true]]);
  });
});

describe("ExportButton", () => {
  it("'문서 내려받기' 버튼은 처음에는 닫힌 대화상자를 가리킨다", () => {
    const html = renderToString(<ExportButton full target="x" onExport={vi.fn()} />);
    expect(html).toMatch(/class="btn full"[^>]*>문서 내려받기/);
    expect(html).toContain("<dialog");
    expect(html).not.toContain("파일 준비하기");
  });

  it("막힌 버튼은 막힌 채 이유 안내를 잇는다", () => {
    const tree = expand(<ExportButton full disabled describedBy="hint" target="x" onExport={vi.fn()} />);
    const trigger = button(tree, "문서 내려받기");
    expect(trigger.props.disabled).toBe(true);
    expect(trigger.props["aria-describedby"]).toBe("hint");
  });
});
