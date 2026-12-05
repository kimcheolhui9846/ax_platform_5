import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { makeSessionSummary, makeTask } from "../testing/factories";
import { button, click, expand, findAll, textOf } from "../testing/shallow";
import { HomeScreen } from "./HomeScreen";

vi.mock("react", async (original) => (await import("../testing/shallow")).stubHooks(await original()));

const tasks = [makeTask(), makeTask({ task_type: "branding", title: "브랜딩" })];
const props = { tasks, sessions: [], onStart: vi.fn(), onResume: vi.fn(), onWork: vi.fn() };
const draw = (overrides: Partial<Parameters<typeof HomeScreen>[0]> = {}) => renderToString(<HomeScreen {...props} {...overrides} />);

describe("HomeScreen 카드 화살표(C01)", () => {
  it("카드마다 장식 화살표가 하나 있고 화면 읽기 도구에는 숨긴다", () => {
    const html = draw();
    expect(html.match(/class="task-arrow"/g)?.length).toBe(2);
    expect(html.match(/<svg(?=[^>]*aria-hidden="true")[^>]*class="task-arrow"/g)?.length).toBe(2);
  });
});

describe("HomeScreen 카드 선택 → 하단 공통 시작 버튼(12.05 2차 1)", () => {
  it("카드에는 '이게 뭐예요?'도 개별 시작 버튼도 없다", () => {
    const html = draw();
    expect(html).not.toContain("이게 뭐예요?");
    expect(html).not.toContain("시작하기");
    expect(html.match(/>선택한 작업 시작</g)).toHaveLength(1);
  });

  it("카드는 하나만 고르는 눌림 버튼이고 처음에는 아무것도 고르지 않아 시작 버튼이 막혀 있다", () => {
    const tree = expand(<HomeScreen {...props} />);
    const cards = findAll(tree, "button", (element) => "aria-pressed" in element.props);
    expect(cards.map((card) => card.props["aria-pressed"])).toEqual([false, false]);
    expect(button(tree, "선택한 작업 시작").props.disabled).toBe(true);
  });

  it("고른 카드만 눌린 상태이고 시작 버튼이 풀리며, 누르면 고른 과제로 시작한다", () => {
    const onStart = vi.fn();
    const tree = expand(<HomeScreen {...props} onStart={onStart} initialSelected="branding" />);
    const cards = findAll(tree, "button", (element) => "aria-pressed" in element.props);
    expect(cards.map((card) => card.props["aria-pressed"])).toEqual([false, true]);
    expect(cards[1].props.className).toContain("selected");
    click(button(tree, "선택한 작업 시작"));
    expect(onStart).toHaveBeenCalledWith("branding");
  });

  it("카드를 누르는 동작이 있고 카드 글(제목·설명·결과물)이 버튼 안에 있다", () => {
    const tree = expand(<HomeScreen {...props} />);
    const [first] = findAll(tree, "button", (element) => "aria-pressed" in element.props);
    expect(typeof first.props.onClick).toBe("function");
    expect(textOf(first)).toContain(tasks[0].description);
    expect(textOf(first)).toContain(tasks[0].deliverable);
  });

  it("진행 중인 세션이 있는 과제만 이어하기가 따로 나오고, 카드를 고르지 않아도 누를 수 있다", () => {
    const sessions = [makeSessionSummary({ task_type: "branding", title: "브랜딩" })];
    const none = expand(<HomeScreen {...props} />);
    expect(findAll(none, "button", (element) => /이어/.test(textOf(element)))).toHaveLength(0);
    const onResume = vi.fn();
    const some = expand(<HomeScreen {...props} sessions={sessions} onResume={onResume} />);
    expect(findAll(some, "button", (element) => /이어/.test(textOf(element)))).toHaveLength(1);
    expect(button(some, "선택한 작업 시작").props.disabled).toBe(true);
    click(button(some, /브랜딩.*이어하기/));
    expect(onResume).toHaveBeenCalledWith(sessions[0]);
  });
});
