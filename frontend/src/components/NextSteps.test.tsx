import { describe, expect, it, vi } from "vitest";

import { nextSteps } from "../lib/nextSteps";
import { makeSession } from "../testing/factories";
import { button, click, expand, findAll, textOf } from "../testing/shallow";
import { NextSteps } from "./NextSteps";

vi.mock("react", async (original) => (await import("../testing/shallow")).stubHooks(await original()));

const draw = (steps: ReturnType<typeof nextSteps>, onAct = vi.fn()) => expand(<NextSteps steps={steps} onAct={onAct} />);

describe("NextSteps", () => {
  it("세 갈래 버튼을 그리고 누른 갈래를 알린다", () => {
    const onAct = vi.fn();
    const tree = draw(nextSteps(makeSession({ has_result: true }), false, true, false), onAct);
    click(button(tree, "이 과제 더 보완하기"));
    expect(onAct).toHaveBeenCalledWith("refine");
    expect(button(tree, "다른 과제로 이어가기").props.disabled).toBe(false);
  });

  it("마무리는 따로, 나머지는 한 묶음 행동으로 묶는다. 마무리했으면 마무리는 글로만 보인다(12.05 14)", () => {
    const tree = draw(nextSteps(makeSession({ has_result: true, finished: true }), false, true, true));
    expect(findAll(tree, "button", () => true).map(textOf)).toEqual(["이 과제 더 보완하기", "다른 과제로 이어가기"]);
    expect(findAll(tree, "p", (element) => element.props.className === "finish-status").map(textOf)).toEqual(["마무리했어요"]);
    const [group] = findAll(tree, "div", (element) => element.props.className === "next-actions");
    expect(findAll(group, "button", () => true)).toHaveLength(2);
  });

  it("묶음 이름은 보이는 '다음에 할 일' 글에 잇는다", () => {
    const tree = draw(nextSteps(makeSession({ has_result: true }), false, true, false));
    const [section] = findAll(tree, "section", () => true);
    const label = findAll(tree, "p", (element) => element.props.id === section.props["aria-labelledby"]);
    expect(label.map(textOf)).toEqual(["다음에 할 일"]);
  });

  it("막힌 마무리는 이유를 버튼 설명으로 잇는다", () => {
    const tree = draw(nextSteps(makeSession({ has_result: true, result_stale: true }), false, true, false));
    const finish = button(tree, "이 과제 마무리");
    expect(finish.props.disabled).toBe(true);
    const hint = findAll(tree, "p", (element) => element.props.id === finish.props["aria-describedby"]);
    expect(hint.map(textOf)).toEqual(["바뀐 기준으로 결과를 먼저 다시 만들어야 마무리할 수 있어요."]);
  });
});
