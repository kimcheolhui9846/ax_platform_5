import { describe, expect, it, vi } from "vitest";

import { refineItems } from "../lib/nextSteps";
import { makeResult } from "../testing/factories";
import { button, click, expand, findAll, submit } from "../testing/shallow";
import { RefineMain } from "./RefineScreen";

vi.mock("react", async (original) => (await import("../testing/shallow")).stubHooks(await original()));

const items = refineItems({ busy: false, canGenerate: true, resultStale: false, hasEditableAnswer: true, supplementCount: 1, evidenceSources: 1 });

function drawMain(overrides = {}) {
  const props = {
    sections: makeResult().result.sections,
    items,
    text: "",
    busy: false,
    canGenerate: true,
    onTextChange: vi.fn(),
    onRefine: vi.fn(),
    onItem: vi.fn(),
    onBack: vi.fn(),
    ...overrides,
  };
  return { props, tree: expand(<RefineMain {...props} />) };
}

describe("RefineMain", () => {
  it("요청 글과 고른 섹션으로 보낸다(전체가 기본)", () => {
    const { props, tree } = drawMain({ text: " 더 짧게 " });
    submit(findAll(tree, "form")[0]);
    expect(props.onRefine).toHaveBeenCalledWith("더 짧게", null);
  });

  it("빈 글이면 보내기를 막는다", () => {
    const { props, tree } = drawMain({ text: "  " });
    expect(button(tree, "이렇게 고쳐 주세요").props.disabled).toBe(true);
    submit(findAll(tree, "form")[0]);
    expect(props.onRefine).not.toHaveBeenCalled();
  });

  it("보완 방법은 선택 목록(ul·li)이고 한 줄에 이름과 설명이 같이 있다(12.05 15)", () => {
    const { tree } = drawMain();
    const [list] = findAll(tree, "ul", (element) => element.props.className === "method-list");
    expect(findAll(list, "li", () => true)).toHaveLength(items.length);
    expect(findAll(list, "button", () => true)).toHaveLength(items.length);
  });

  it("결과로 돌아가기는 글자 버튼이고 요청 보내기와 따로다(12.05 15)", () => {
    const { props, tree } = drawMain();
    const back = button(tree, /결과로 돌아가기/);
    expect(String(back.props.className)).toContain("textbtn");
    click(back);
    expect(props.onBack).toHaveBeenCalled();
    expect(props.onRefine).not.toHaveBeenCalled();
  });

  it("다른 보완 방법을 누르면 그 방법을 알린다", () => {
    const { props, tree } = drawMain();
    click(button(tree, /질문 더 받기/));
    expect(props.onItem).toHaveBeenCalledWith("deepen");
    click(button(tree, /질문 이어 가기/));
    expect(props.onItem).toHaveBeenCalledWith("continue");
    click(button(tree, /초안 다시 만들기/));
    expect(props.onItem).toHaveBeenCalledWith("regenerate");
  });
});
