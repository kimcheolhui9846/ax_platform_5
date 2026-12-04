import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { StepIndicator } from "./StepIndicator";

describe("StepIndicator", () => {
  it("상태마다 모양이 다르고 화면 읽기에서는 숨긴다(글로 상태를 따로 알린다)", () => {
    const complete = renderToString(<StepIndicator state="complete" />);
    expect(complete).toContain('class="step-indicator is-complete"');
    expect(complete).toContain('aria-hidden="true"');
    expect(complete).toContain("<svg");
    expect(renderToString(<StepIndicator state="current" />)).toContain('class="step-indicator is-current"');
    expect(renderToString(<StepIndicator state="upcoming" />)).not.toContain("<svg");
  });
});
