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
  it("'짧게 적어도 괜찮아요.' 안내가 입력란 바로 아래(예시 앞)에 있다", () => {
    const html = draw();
    expect(html).toMatch(/<p class="small muted">짧게 적어도 괜찮아요\.<\/p>/);
    expect(html.indexOf("짧게 적어도 괜찮아요.")).toBeGreaterThan(html.indexOf("</textarea>"));
    expect(html.indexOf("짧게 적어도 괜찮아요.")).toBeLessThan(html.indexOf("이 문장 넣기"));
  });
  it("별도 과제 이름 줄은 없다(12.05 02)", () => {
    expect(draw()).not.toContain("request-task");
  });
  it("예시와 삽입 버튼은 입력 양식 안에 묶이고, 코칭 방식과 코칭 시작은 같은 줄이다(12.05 02·03)", () => {
    const html = draw();
    const form = html.indexOf('<form class="composer"');
    const row = html.indexOf('composer-row');
    expect(form).toBeGreaterThan(-1);
    expect(html.indexOf("이 문장 넣기")).toBeGreaterThan(form);
    expect(html.indexOf("이 문장 넣기")).toBeLessThan(row);
    expect(html.indexOf("<legend>코칭 방식")).toBeGreaterThan(row);
    expect(html.indexOf("코칭 시작")).toBeGreaterThan(html.indexOf("<legend>코칭 방식"));
    expect(html.indexOf("코칭 시작")).toBeLessThan(html.indexOf("</form>"));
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

describe("RequestScreen 코칭 방식 줄(12.05 2차 2)", () => {
  it("모드 설명은 선택 줄(트랙) 아래에 있고 코칭 시작 버튼은 그 줄과 같은 줄 쪽(composer-actions)에 있다", () => {
    for (const html of [draw({ acknowledged: false }), draw({ acknowledged: true })]) {
      expect(html.indexOf("choice-cards-row")).toBeGreaterThan(-1);
      expect(html.indexOf("choice-cards-row")).toBeLessThan(html.indexOf("스탠다드 ·"));
      expect(html.indexOf("스탠다드 ·")).toBeLessThan(html.indexOf("composer-actions"));
    }
  });
});
