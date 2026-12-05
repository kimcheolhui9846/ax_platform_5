import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { makeTask } from "../testing/factories";
import { HomeScreen } from "./HomeScreen";

const draw = () => renderToString(<HomeScreen tasks={[makeTask(), makeTask({ task_type: "branding", title: "브랜딩" })]} sessions={[]} onStart={vi.fn()} onResume={vi.fn()} onWork={vi.fn()} />);

describe("HomeScreen 카드 화살표(C01)", () => {
  it("카드마다 장식 화살표가 하나 있고 화면 읽기 도구에는 숨긴다", () => {
    const html = draw();
    expect(html.match(/class="task-arrow"/g)?.length).toBe(2);
    expect(html.match(/<svg(?=[^>]*aria-hidden="true")[^>]*class="task-arrow"/g)?.length).toBe(2);
  });
  it("화살표에는 누르는 동작이 없다(버튼이 아니다)", () => {
    expect(draw()).not.toMatch(/<button[^>]*><svg[^>]*task-arrow/);
  });
});
