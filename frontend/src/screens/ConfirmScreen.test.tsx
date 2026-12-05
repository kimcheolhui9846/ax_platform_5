import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { makeSession, makeTask } from "../testing/factories";
import { ConfirmScreen } from "./ConfirmScreen";

const noop = () => {};

describe("ConfirmScreen(C04)", () => {
  it("본문은 제목으로 바로 시작하고 '02 / 답변 의미 확인' 단계 표시가 없다(12.05 2차 10)", () => {
    const html = renderToString(
      <ConfirmScreen task={makeTask()} session={makeSession()} busy={false} onAct={noop} editableFields={[]} onEditAnswer={noop} onBackToQuestion={null} onClearContext={noop} />,
    );
    expect(html).not.toContain("답변 의미 확인");
    expect(html).toMatch(/<section class="card confirm stack"><h1>이렇게 이해했어요\. 맞나요\?<\/h1>/);
  });
});
