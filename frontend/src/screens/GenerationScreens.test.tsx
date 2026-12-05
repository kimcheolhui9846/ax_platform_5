import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { FailedMain } from "./GenerationScreens";

const noop = () => {};
const draw = (overrides: Partial<Parameters<typeof FailedMain>[0]> = {}) =>
  renderToString(<FailedMain hasResult={false} busy={false} canGenerate onRetry={noop} onConfirm={noop} onShowResult={noop} {...overrides} />);

describe("FailedMain(C05-error, 12.05 2차 12)", () => {
  it("오류 설명과 입력 유지 안내가 버튼보다 앞에 모여 있다", () => {
    const html = draw();
    const buttons = html.indexOf("state-actions");
    expect(html.indexOf("초안을 끝까지 만들지 못했어요")).toBeLessThan(buttons);
    expect(html.indexOf("입력 내용과 저장한 결과는 삭제되지 않았어요")).toBeLessThan(buttons);
  });

  it("버튼은 한 줄에 '다시 시도하기'(주) → '입력 내용 확인'(보조) 순서다(디자이너 지정 순서)", () => {
    const html = draw();
    const row = html.slice(html.indexOf("state-actions"));
    expect([...row.matchAll(/<button[^>]*class="([^"]*)"[^>]*>([^<]*)</g)].map((m) => [m[2], m[1]])).toEqual([
      ["다시 시도하기", "btn primary"],
      ["입력 내용 확인", "btn"],
    ]);
    expect(html.match(/class="state-actions/g)).toHaveLength(1);
  });

  it("이전 결과가 있으면 같은 줄 맨 뒤에 붙는다", () => {
    const row = draw({ hasResult: true });
    expect(row.indexOf("입력 내용 확인")).toBeLessThan(row.indexOf("이전 결과 보기"));
  });
});
