import { describe, expect, it, vi } from "vitest";

import { refineItems } from "../lib/nextSteps";
import { makeResult } from "../testing/factories";
import { button, click, expand, findAll, submit } from "../testing/shallow";
import { RefineMain } from "./RefineScreen";

vi.mock("react", async (original) => (await import("../testing/shallow")).stubHooks(await original()));

const items = refineItems({ busy: false, canGenerate: true, hasEditableAnswer: true, supplementCount: 1, evidenceSources: 1 });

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

  it("다른 보완 방법을 누르면 그 방법을 알린다", () => {
    const { props, tree } = drawMain();
    click(button(tree, /질문 더 받기/));
    expect(props.onItem).toHaveBeenCalledWith("deepen");
  });
});
