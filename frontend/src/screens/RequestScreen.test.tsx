import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { makeForm, makeTask } from "../testing/factories";
import { RequestScreen } from "./RequestScreen";

const noop = vi.fn();
const draw = (guideAutoOpen: boolean) =>
  renderToString(
    <RequestScreen task={makeTask()} form={makeForm()} draft="" context={null} carryFailed={false} acknowledged={false} guideAutoOpen={guideAutoOpen} busy={false} onGuideClosed={noop} onAcknowledge={noop} onExcludeContext={noop} onChange={noop} onSubmit={noop} />,
  );

describe("RequestScreen 과제 소개", () => {
  it("'이게 뭐예요?' 버튼이 늘 있다", () => {
    expect(draw(false)).toMatch(/<button[^>]*>이게 뭐예요\?<\/button>/);
    expect(draw(true)).toMatch(/<button[^>]*>이게 뭐예요\?<\/button>/);
  });

  it("guideAutoOpen이면 소개 창 본문을 그리고, 아니면 그리지 않는다", () => {
    expect(draw(true)).toContain("이런 작업이에요 · 상품기획");
    expect(draw(false)).not.toContain("이런 작업이에요");
  });
});

describe("RequestScreen 큰 패널", () => {
  it("입력·예시·보내기·외부 전송 안내가 한 패널 안에 이 순서로 있다", () => {
    const html = draw(false);
    expect(html.match(/class="request-panel/g)?.length).toBe(1);
    const at = (text: string) => html.indexOf(text);
    expect(at("request-panel")).toBeGreaterThan(-1);
    const order = ["내 질문 · 의견", "이 문장 넣기", "요청 전송 ↑", "외부 AI 전송 안내", "확인했어요"].map(at);
    expect(order.every((i) => i > at("request-panel"))).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });
  it("제목 아래에 과제 이름을 muted로 보인다", () => {
    expect(draw(false)).toMatch(/<p class="muted request-task">상품기획<\/p>/);
  });
});
