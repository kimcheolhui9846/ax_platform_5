import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ChoiceCards } from "./ChoiceCards";

const options = [
  { value: "a", label: "재료" },
  { value: "b", label: "포장재" },
];
const draw = (disabled = false) => renderToString(<ChoiceCards legend="종류" options={options} value="a" disabled={disabled} onChange={() => {}} />);

describe("ChoiceCards", () => {
  it("진짜 라디오를 이름표(legend)와 함께 그린다", () => {
    const out = draw();
    expect(out).toContain("<legend>종류</legend>");
    expect(out.match(/type="radio"/g)?.length).toBe(2);
    expect(out).toMatch(/<input[^>]*checked=""[^>]*value="a"/);
    expect(out).not.toMatch(/<input[^>]*checked=""[^>]*value="b"/);
  });
  it("고른 카드에만 is-checked", () => {
    const out = draw();
    expect(out.match(/is-checked/g)?.length).toBe(1);
    expect(out).toMatch(/is-checked"><input[^>]*value="a"/);
  });
  it("막으면 라디오가 모두 막힌다", () => {
    expect(draw(true).match(/disabled=""/g)?.length).toBe(2);
  });
});
