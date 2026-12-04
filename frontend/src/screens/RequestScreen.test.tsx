import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { makeForm, makeTask } from "../testing/factories";
import { RequestScreen } from "./RequestScreen";

const noop = vi.fn();
const onPick = vi.fn();
type Options = { guideAutoOpen?: boolean; draft?: string; acknowledged?: boolean; busy?: boolean; carryFailed?: boolean; initialMode?: "quick" | "standard" | "precise" };
const draw = ({ guideAutoOpen = false, draft = "", acknowledged = false, busy = false, carryFailed = false, initialMode }: Options = {}) =>
  renderToString(
    <RequestScreen task={makeTask()} form={makeForm()} draft={draft} context={null} carryFailed={carryFailed} acknowledged={acknowledged} guideAutoOpen={guideAutoOpen} busy={busy} onPickTask={onPick} onGuideClosed={noop} onAcknowledge={noop} onExcludeContext={noop} onChange={noop} onStart={noop} initialMode={initialMode} />,
  );

describe("RequestScreen 과제 소개", () => {
  it("'이게 뭐예요?' 버튼이 늘 있다", () => {
    expect(draw()).toMatch(/<button[^>]*>이게 뭐예요\?<\/button>/);
    expect(draw({ guideAutoOpen: true })).toMatch(/<button[^>]*>이게 뭐예요\?<\/button>/);
  });

  it("guideAutoOpen이면 소개 창 본문을 그리고, 아니면 그리지 않는다", () => {
    expect(draw({ guideAutoOpen: true })).toContain("이런 작업이에요 · 상품기획");
    expect(draw()).not.toContain("이런 작업이에요");
  });
});

describe("RequestScreen 큰 패널", () => {
  it("입력·예시·보내기·외부 전송 안내가 한 패널 안에 이 순서로 있다", () => {
    const html = draw();
    expect(html.match(/class="request-panel/g)?.length).toBe(1);
    const at = (text: string) => html.indexOf(text === "코칭 방식" ? "<legend>코칭 방식" : text);
    expect(at("request-panel")).toBeGreaterThan(-1);
    const order = ["내 질문 · 의견", "이 문장 넣기", "코칭 방식", "스탠다드 · 단계별로 함께 구체화해요", "코칭 시작", "외부 AI 전송 안내", "확인했어요"].map(at);
    expect(order.every((i) => i > at("request-panel"))).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });
  it("제목 아래에 과제 이름을 muted로 보인다", () => {
    expect(draw()).toMatch(/<p class="muted request-task">상품기획<\/p>/);
  });
});

describe("RequestScreen 과제 선택", () => {
  it("과제 선택은 패널 맨 아래 보조 버튼이고 요청 중에는 막는다(맨 위 제목 줄은 없다)", () => {
    const html = draw();
    expect(html.indexOf("과제 선택")).toBeGreaterThan(html.indexOf("외부 AI 전송 안내"));
    expect(html).toMatch(/<button type="button" class="btn">과제 선택<\/button>/);
    expect(draw({ busy: true })).toMatch(/<button type="button" class="btn" disabled="">과제 선택<\/button>/);
  });
});

describe("RequestScreen 코칭 방식", () => {
  it("양식의 모드를 라디오로 보이고 기본은 스탠다드다", () => {
    const html = draw({});
    for (const name of ["빠른", "스탠다드", "정밀"]) expect(html).toContain(`<span>${name}</span>`);
    expect(html).toMatch(/<input[^>]*checked[^>]*value="standard"/);
  });
  it("initialMode가 있으면 그 모드와 요약 줄", () => {
    const html = draw({ initialMode: "precise" });
    expect(html).toMatch(/<input[^>]*checked[^>]*value="precise"/);
    expect(html).toContain("정밀 · 배경과 조건까지 깊이 살펴봐요");
  });
  it("글·안내 확인이 있어야 코칭 시작을 누를 수 있다", () => {
    const button = (html: string) => html.match(/<button[^>]*>코칭 시작<\/button>/)?.[0] ?? "";
    expect(button(draw({ draft: "향초", acknowledged: true }))).not.toContain("disabled");
    expect(button(draw({ draft: "", acknowledged: true }))).toContain("disabled");
    expect(button(draw({ draft: "향초", acknowledged: false }))).toContain("disabled");
    expect(button(draw({ draft: "향초", acknowledged: true, carryFailed: true }))).toContain("disabled");
  });
  it("요청 중에는 준비 중 글자로 막는다", () => {
    expect(draw({ draft: "향초", acknowledged: true, busy: true })).toMatch(/<button[^>]*disabled[^>]*>코칭을 준비하는 중…<\/button>/);
  });
});
