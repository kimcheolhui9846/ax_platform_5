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
