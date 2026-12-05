import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { EvidenceItem, GlossaryTerm, QuestionHelpView, SupplementItem } from "../api/types";
import { criteriaRows } from "../lib/criteria";
import type { EditableFlowItem } from "../lib/flowView";
import { documentContent } from "../lib/document";
import { EditMain } from "../screens/EditScreen";
import { SavedMain } from "../screens/SavedScreen";
import { FailedMain, FailedSide, GeneratingMain, GeneratingSide } from "../screens/GenerationScreens";
import { EvidenceMain, EvidenceSide } from "../screens/EvidenceScreen";
import { makeContext, makeFlowItem, makeQuestion, makeResult, makeSession, makeTask, makeVersionView } from "../testing/factories";
import { Composer } from "./Composer";
import { ContextBox } from "./ContextBox";
import { CarryFailedNotice } from "./CarryFailedNotice";
import { CriteriaBox } from "./CriteriaBox";
import { DownloadMenu } from "./DownloadMenu";
import { coachingSteps } from "../lib/shell";
import { FlowPanel } from "./FlowPanel";
import { FlowSummary } from "./FlowSummary";
import { GuideContent } from "./GuideDialog";
import { HomeScreen } from "../screens/HomeScreen";
import { QuestionCard } from "./QuestionCard";
import { TermPopover, TermText } from "./TermText";
import { ResultDocument } from "./ResultDocument";
import { ReviseCard } from "./ReviseCard";
import { SupplementForm } from "./SupplementForm";
import { SupplementPanel } from "./SupplementPanel";
import { Toast } from "./Toast";
import { DeleteConfirm, RenameForm, WorkItemActions } from "./WorkItemDialogs";
import { makeSessionSummary } from "../testing/factories";

const noop = () => {};

describe("Composer", () => {
  const html = (value: string, busy: boolean) =>
    renderToString(
      <Composer label="내 생각" value={value} placeholder="적어 주세요" rows={2} maxLength={100} submitLabel="전송" busy={busy} onChange={noop} onSubmit={noop} />,
    );

  it("빈 글이거나 처리 중이면 보낼 수 없다", () => {
    expect(html("  ", false)).toContain('<button type="submit" class="btn primary send" disabled="">');
    expect(html("향초", true)).toContain('<button type="submit" class="btn primary send" disabled="">');
    expect(html("향초", false)).toContain('<button type="submit" class="btn primary send">');
  });

  it("보내기 줄에서 함께 둘 보조 버튼을 보내기(주 버튼) 앞에 그린다(C03 1448:1112 행동 버튼)", () => {
    const rendered = renderToString(
      <Composer label="내 생각" value="" placeholder="적어 주세요" rows={2} maxLength={100} submitLabel="전송" busy={false} onChange={noop} onSubmit={noop} actions={<button type="button">더 보기</button>} />,
    );
    const row = rendered.slice(rendered.indexOf('class="composer-actions"'));
    expect(row.indexOf("전송")).toBeGreaterThan(-1);
    expect(row.indexOf("더 보기")).toBeLessThan(row.indexOf("전송"));
    expect(rendered.lastIndexOf("</form>")).toBeGreaterThan(rendered.indexOf("더 보기"));
  });

  it("라벨이 입력창을 가리킨다", () => {
    const rendered = html("", false);
    const id = /<label for="([^"]+)"/.exec(rendered)?.[1];
    expect(id).toBeTruthy();
    expect(rendered).toContain(`<textarea id="${id}"`);
  });
});

describe("QuestionCard", () => {
  const card = (question = makeQuestion(), kicker = "핵심 질문", defaultPrivate = false, help: QuestionHelpView | null = null, helpOpen = false) =>
    renderToString(
      <QuestionCard question={question} help={help} helpOpen={helpOpen} glossary={[]} text="" onTextChange={noop} kicker={kicker} request="수제 향초" defaultPrivate={defaultPrivate} busy={false} onAnswer={noop} onExample={noop} onEarlyDraft={noop} />,
    );

  it("모르겠어요는 답변 상자의 보내기 앞에(보조 → 주), 초안 만들기는 상자 밖 아래 줄에 둔다(C03 1448:1112)", () => {
    const html = card();
    const formEnd = html.indexOf("</form>");
    expect(html.indexOf("아직 모르겠어요")).toBeLessThan(html.indexOf("전송"));
    expect(html.indexOf("전송")).toBeLessThan(formEnd);
    expect(html.indexOf("현재 정보로 초안 만들기")).toBeGreaterThan(formEnd);
  });

  it("다른 예시 보기는 선택지 옆(선택지 뒤·답변 상자 앞)에 있고 답변 상자 안에는 없다(12.05 11)", () => {
    const html = card(makeQuestion({ level: 1 }), "다른 예시");
    const formStart = html.indexOf("<form");
    const at = (text: string) => html.indexOf(text);
    expect(at("다른 예시 보기")).toBeGreaterThan(at("20~30대 1인 가구"));
    expect(at("다른 예시 보기")).toBeLessThan(formStart);
    expect(at("원래 예시 보기")).toBeLessThan(formStart);
    expect(at("원래 예시 보기")).toBeGreaterThan(at("20~30대 1인 가구"));
  });

  it("요청·제목·선택지·도움 버튼을 그린다", () => {
    const html = card();
    expect(html).toContain("수제 향초");
    expect(html).toContain("◈ AI 코치 · 핵심 질문");
    expect(html).toContain("20~30대 1인 가구");
    expect(html).toContain("다른 예시 보기");
    expect(html).not.toContain("원래 예시 보기");
    expect(html).toContain("아직 모르겠어요");
    expect(html).toContain("현재 정보로 초안 만들기");
    expect(html).not.toContain("aria-pressed");
  });

  it("AI에 보내지 않기 체크 칸이 있고, 기본값이 비공개면 체크돼 있다", () => {
    expect(card()).toContain("🔒 이 답은 AI에 보내지 않기");
    expect(card()).not.toMatch(/<input type="checkbox"[^>]*checked/);
    expect(card(makeQuestion(), "핵심 질문", true)).toMatch(/<input type="checkbox"[^>]*checked/);
  });

  it("사다리 질문에는 원래 예시 보기가 있다", () => {
    expect(card(makeQuestion({ level: 1 }), "다른 예시")).toContain("원래 예시 보기");
  });

  it("여러 개 고르는 질문은 눌림 표시와 보내기 버튼이 있다", () => {
    const html = card(makeQuestion({ multi_select: true }));
    expect(html).toContain('aria-pressed="false"');
    expect(html).toContain("고른 답 보내기");
  });

  it("AI가 제안한 선택지를 표시한다", () => {
    const html = card(makeQuestion({ options: [{ id: "p4_1", label: "가방 정리", ai_suggested: true }], level: 4, is_ai_proposal: true }));
    expect(html).toContain("AI 제안");
  });
});

describe("입력 초안이 채워진 화면", () => {
  it("질문 카드는 받은 초안을 입력창에 채운다", () => {
    const html = renderToString(
      <QuestionCard question={makeQuestion()} help={null} helpOpen={false} glossary={[]} text="쓰던 답" onTextChange={noop} kicker="핵심 질문" request="수제 향초" defaultPrivate={false} busy={false} onAnswer={noop} onExample={noop} onEarlyDraft={noop} />,
    );
    expect(html).toMatch(/<textarea[^>]*>쓰던 답<\/textarea>/);
  });

  it("고치기 카드와 문구 수정은 받은 초안을 입력창에 채운다", () => {
    const revise = renderToString(<ReviseCard defaultPrivate={false} text="고치던 답" onTextChange={noop} item={makeFlowItem({ status: "answered", answer: "부모", question: makeQuestion() }) as EditableFlowItem} busy={false} onRevise={noop} onCancel={noop} />);
    expect(revise).toMatch(/<textarea[^>]*>고치던 답<\/textarea>/);
    const section = { order: 1, heading: "상품 콘셉트", kind: "diagnosis" as const, blocks: [{ type: "text" as const, text: "지금 문구" }] };
    const edit = renderToString(<EditMain section={section} text="고치던 문구" onTextChange={noop} busy={false} onSubmit={noop} onBack={noop} />);
    expect(edit).toMatch(/<textarea[^>]*>고치던 문구<\/textarea>/);
  });
});

describe("ReviseCard", () => {
  const item = (patch: Partial<EditableFlowItem>): EditableFlowItem => ({
    ...makeFlowItem({ status: "answered", answer: "부모" }),
    question: makeQuestion(),
    ...patch,
  });

  it("지금 답을 입력창에 채워 둔다", () => {
    const html = renderToString(<ReviseCard defaultPrivate={false} text="부모" onTextChange={noop} item={item({})} busy={false} onRevise={noop} onCancel={noop} />);
    expect(html).toContain("◈ 답변 고치기 · 사용자");
    expect(html).toContain("지금 답: 부모");
    expect(html).toMatch(/<textarea[^>]*>부모<\/textarea>/);
    expect(html).toContain("고치지 않고 돌아가기");
  });

  it("고친 답 보내기는 입력 끝에 있고 취소는 그 앞의 보조 버튼이다(12.05 11)", () => {
    const html = renderToString(<ReviseCard defaultPrivate={false} text="부모" onTextChange={noop} item={item({})} busy={false} onRevise={noop} onCancel={noop} />);
    const formEnd = html.indexOf("</form>");
    expect(html.indexOf("고치지 않고 돌아가기")).toBeLessThan(html.indexOf("고친 답 보내기"));
    expect(html.indexOf("고친 답 보내기")).toBeLessThan(formEnd);
  });

  it("같은 체크 칸이 있고 기본값을 따른다", () => {
    const html = (hidden: boolean) => renderToString(<ReviseCard defaultPrivate={hidden} text="부모" onTextChange={noop} item={item({})} busy={false} onRevise={noop} onCancel={noop} />);
    expect(html(false)).toContain("🔒 이 답은 AI에 보내지 않기");
    expect(html(false)).not.toMatch(/<input type="checkbox"[^>]*checked/);
    expect(html(true)).toMatch(/<input type="checkbox"[^>]*checked/);
  });

  it("다른 예시를 보던 중에 멈춘 질문은 그렇다고 안내한다(빈 '지금 답'을 보이지 않는다)", () => {
    const html = renderToString(<ReviseCard defaultPrivate={false} text="" onTextChange={noop} item={item({ status: "paused", answer: null })} busy={false} onRevise={noop} onCancel={noop} />);
    expect(html).toContain("다른 예시를 보던 중에 멈춘 질문이에요");
    expect(html).not.toContain("지금 답:");
  });

  it("미정으로 둔 질문은 지금 답할 수 있다고 안내한다", () => {
    const html = renderToString(<ReviseCard defaultPrivate={false} text="" onTextChange={noop} item={item({ status: "skipped", answer: null })} busy={false} onRevise={noop} onCancel={noop} />);
    expect(html).toContain("아직 미정으로 남겨 둔 질문이에요");
  });
});

describe("FlowPanel", () => {
  const flow = [
    makeFlowItem({ field: "user", label: "사용자", status: "answered", answer: "부모", question: makeQuestion({ question_id: "q_user" }) }),
    makeFlowItem({ field: "usage", label: "사용 상황", status: "skipped", question: makeQuestion({ question_id: "q_usage" }) }),
    makeFlowItem({ field: "problem", label: "고객 문제", status: "current", question: makeQuestion({ question_id: "q_problem" }) }),
    makeFlowItem({ field: "value", label: "핵심 가치", status: "upcoming" }),
  ];
  const panel = (atConfirm: boolean) =>
    renderToString(
      <FlowPanel modeLabel="스탠다드" position="질문 3/5" request="수제 향초" stages={coachingSteps(1)} flow={flow} atConfirm={atConfirm} />,
    );

  it("코칭 3단계를 한 줄로 보이고 지금 단계만 현재로 표시한다(헤더 맥락 줄을 없앤 자리)", () => {
    const html = panel(false);
    expect(html).toContain('aria-label="코칭 단계"');
    expect(html).toContain('<li class="flow-stage is-current" aria-current="step">2 함께 구체화</li>');
    expect(html).toContain('<li class="flow-stage">1 내 요청</li>');
    expect(html).toContain('<li class="flow-stage">3 결과 만들기</li>');
  });

  it("요청 → 질문(번호·상태) → 답변 확인 순서로 그린다", () => {
    const html = panel(false);
    expect(html).toContain("스탠다드 · 질문 3/5");
    expect(html).toContain("01 요청 정리 · 완료");
    expect(html).toContain("02 사용자 · 완료");
    expect(html).toContain("03 사용 상황 · 아직 미정");
    expect(html).toContain("04 고객 문제 · 현재 질문");
    expect(html).toContain("05 핵심 가치 · 예정");
    expect(html).toContain('aria-current="step"');
    expect(html).toContain("다음 · 답변 확인 → 초안 만들기");
  });

  it("오른쪽 패널은 단계와 현재 위치만 보인다: 답 수정·이전 단계 버튼이 없다(12.05 04·11)", () => {
    const html = panel(false);
    expect(html).not.toContain("<button");
    expect(html).not.toContain("답변 수정");
    expect(html).not.toContain("이전 단계");
  });

  it("항목마다 단계 표시를 붙인다: 요청·답한·미정은 완료, 지금은 진행 중, 예정·확인은 대기(C03 연결형 흐름)", () => {
    const states = [...panel(false).matchAll(/step-indicator is-(\w+)/g)].map((m) => m[1]);
    expect(states).toEqual(["complete", "complete", "complete", "current", "upcoming", "upcoming"]);
    expect([...panel(true).matchAll(/step-indicator is-(\w+)/g)].map((m) => m[1]).at(-1)).toBe("current");
  });

  it("답변 확인 화면에서는 확인이 현재 단계다", () => {
    expect(panel(true)).toContain("현재 · 답변 확인 → 초안 만들기");
  });
});

describe("FlowSummary·CriteriaBox", () => {
  it("답한 질문만 요약한다", () => {
    const html = renderToString(
      <FlowSummary flow={[makeFlowItem({ label: "사용자", status: "answered", answer: "부모" }), makeFlowItem({ label: "사용 상황", status: "skipped" }), makeFlowItem({ status: "upcoming", label: "예정 항목" })]} />,
    );
    expect(html).toContain("부모");
    expect(html).toContain("아직 미정");
    expect(html).not.toContain("예정 항목");
    const paused = renderToString(<FlowSummary flow={[makeFlowItem({ label: "사용 상황", status: "paused" })]} />);
    expect(paused).toContain("사용 상황");
    expect(paused).toContain("잠시 멈춤");
    expect(renderToString(<FlowSummary flow={[]} />)).toContain("아직 답한 질문이 없어요.");
  });

  it("기준 상자는 값과 출처를 보여 준다", () => {
    const { summary } = makeSession();
    const html = renderToString(<CriteriaBox rows={criteriaRows(summary, [{ field: "mvp", label: "MVP 구성" }])} />);
    expect(html).toContain("내 답변에서 반영한 기준");
    expect(html).toContain("수제 향초");
    expect(html).toContain(" · 직접 입력");
    expect(html).toContain("아직 미정");
    expect(html).not.toContain("AI에 보내지 않음");
  });

  it("고칠 수 있는 행에만 수정 버튼이 붙는다(12.05 12)", () => {
    const { summary } = makeSession();
    const rows = criteriaRows(summary, [{ field: "mvp", label: "MVP 구성" }]);
    const none = renderToString(<CriteriaBox rows={rows} />);
    expect(none).not.toContain("<button");
    const html = renderToString(<CriteriaBox rows={rows} edit={{ fields: ["mvp"], busy: false, onEdit: noop }} />);
    expect(html.match(/<button/g)).toHaveLength(1);
    expect(html).toContain('aria-label="MVP 구성 답변 수정"');
  });

  it("AI에 보내지 않은 행에는 표시가 붙는다", () => {
    const { summary } = makeSession();
    const html = renderToString(<CriteriaBox rows={criteriaRows([{ ...summary[0], private: true }], [])} />);
    expect(html).toContain("AI에 보내지 않음");
  });
});

describe("ResultDocument", () => {
  it("제목·기준·번호 매긴 섹션·가정·검토 항목", () => {
    const result = makeResult();
    result.result.assumptions = [{ field: "price", label: "가격 방향", value: "1~3만원", reason: "", requires_confirmation: true }];
    const html = renderToString(
      <ResultDocument
        title="상품기획 초안"
        kicker="V1 · 첫 초안 / 상품 콘셉트 · 첫 제작 기획서"
        rows={[]}
        result={result.result}
        issues={[{ rule: "r", message: "근거 없는 숫자가 있어요.", severity: "warning" }]}
        supplements={[]}
        images={{}}
        trailing={[]}
        glossary={[]}
      />,
    );
    expect(html).toContain("상품기획 초안");
    expect(html).toContain("V1 · 첫 초안 / 상품 콘셉트 · 첫 제작 기획서");
    expect(html).toContain('<span class="section-number">01</span>');
    expect(html).toContain("진단");
    expect(html).toContain("가격 방향: 1~3만원 (확인 필요)");
    expect(html).toContain("근거 없는 숫자가 있어요.");
  });
});

describe("용어 풀이·왜 묻나요?", () => {
  const IR_TERM: GlossaryTerm = { term: "IR", aliases: [], meaning: "투자 설명", example: "투자자 앞 발표" };
  const HELP: QuestionHelpView = { why: "IR에 쓰려고 물어요", example: "월 매출 300만원" };
  const card = (help: QuestionHelpView | null, helpOpen: boolean) =>
    renderToString(
      <QuestionCard question={makeQuestion()} help={help} helpOpen={helpOpen} glossary={[IR_TERM]} text="" onTextChange={noop} kicker="핵심 질문" request="x" defaultPrivate={false} busy={false} onAnswer={noop} onExample={noop} onEarlyDraft={noop} />,
    );

  it("help가 있으면 '왜 묻나요?' 버튼을 그리고 없으면 그리지 않는다", () => {
    expect(card(HELP, false)).toMatch(/<button[^>]*aria-expanded="false"[^>]*>왜 묻나요\?<\/button>/);
    expect(card(null, false)).not.toContain("왜 묻나요?");
  });
  it("helpOpen이면 이유·예시·모르겠어요 안내가 보인다", () => {
    const html = card(HELP, true);
    expect(html).toContain("에 쓰려고 물어요");
    expect(html).toContain("예: 월 매출 300만원");
    expect(html).toContain("잘 모르겠으면 &#x27;아직 모르겠어요&#x27;를 눌러도 돼요.");
  });
  it("TermText는 용어 조각을 버튼으로 그린다", () => {
    const html = renderToString(<TermText pieces={[{ kind: "text", text: "다음 " }, { kind: "term", text: "IR", entry: IR_TERM }]} />);
    expect(html).toContain("다음 ");
    expect(html).toMatch(/<button[^>]*aria-expanded="false"[^>]*>IR<\/button>/);
  });
  it("TermPopover는 용어·풀이·예시를 그린다", () => {
    const html = renderToString(<TermPopover entry={IR_TERM} />);
    expect(html).toContain("IR");
    expect(html).toContain("투자 설명");
    expect(html).toContain("예: 투자자 앞 발표");
  });
});

describe("용어 표시 범위", () => {
  const IR_TERM: GlossaryTerm = { term: "IR", aliases: [], meaning: "투자 설명", example: "투자자 앞 발표" };
  const countTerms = (html: string) => (html.match(/class="term"/g) ?? []).length;

  it("ResultDocument는 섹션마다 같은 용어를 처음 한 번만 표시하고 이미지 설명에는 표시하지 않는다", () => {
    const result = makeResult();
    const section = (order: number, extra: { type: "image"; asset_id: string; alt: string; caption: string; origin: "ai_generated" }[]) => ({
      order,
      heading: `섹션 ${order}`,
      kind: "suggestion" as const,
      blocks: [
        { type: "text" as const, text: "IR 자료를 준비해요" },
        { type: "text" as const, text: "IR 순서를 정해요" },
        ...extra,
      ],
    });
    const image = { type: "image" as const, asset_id: "a", alt: "IR 참고 이미지", caption: "IR 설명", origin: "ai_generated" as const };
    const shown = { ...result, result: { ...result.result, evidence: [], sections: [section(1, [image]), section(2, [])] } };
    const html = renderToString(<ResultDocument {...documentContent(makeTask(), shown, false, { a: "data:image/svg+xml;base64,AA" })} glossary={[IR_TERM]} />);
    expect(countTerms(html)).toBe(2); // 섹션마다 한 번
    const figure = html.slice(html.indexOf("<figure"), html.indexOf("</figure>"));
    expect(figure).toContain("IR 참고 이미지");
    expect(countTerms(figure)).toBe(0);
  });

  it("QuestionCard는 질문 글에서 표시한 용어를 '왜 묻나요?' 도움말에서 다시 표시하지 않는다", () => {
    const html = renderToString(
      <QuestionCard question={makeQuestion({ text: "IR 자료가 있나요?" })} help={{ why: "IR에 쓰려고 물어요", example: "예" }} helpOpen glossary={[IR_TERM]} text="" onTextChange={noop} kicker="핵심 질문" request="x" defaultPrivate={false} busy={false} onAnswer={noop} onExample={noop} onEarlyDraft={noop} />,
    );
    expect(countTerms(html)).toBe(1);
    expect(html.indexOf('class="term"')).toBeLessThan(html.indexOf("왜 묻나요?"));
    expect(html).toContain('<h1 aria-label="IR 자료가 있나요?">'); // 풀이 버튼이 제목 이름에 섞이지 않는다
  });

  it("질문 글에 용어가 없으면 도움말에서 처음 한 번 표시한다", () => {
    const html = renderToString(
      <QuestionCard question={makeQuestion({ text: "자료가 있나요?" })} help={{ why: "IR에 쓰려고 물어요", example: "예" }} helpOpen glossary={[IR_TERM]} text="" onTextChange={noop} kicker="핵심 질문" request="x" defaultPrivate={false} busy={false} onAnswer={noop} onExample={noop} onEarlyDraft={noop} />,
    );
    expect(countTerms(html)).toBe(1);
  });
});

describe("Toast", () => {
  it("알림이 없으면 숨기되 읽기 영역은 남긴다", () => {
    expect(renderToString(<Toast message={null} />)).toContain('hidden=""');
    const html = renderToString(<Toast message="저장했어요." />);
    expect(html).toContain('aria-live="polite"');
    expect(html).toContain("저장했어요.");
    expect(html).not.toContain("hidden");
  });
});

const items: SupplementItem[] = [
  { name: "material", label: "소재", example: "면 100%", value: "면", private: false },
  { name: "size", label: "크기", example: "", value: null, private: false },
];

describe("SupplementPanel", () => {
  const html = (changed: boolean, current = items, canGenerate = true, apply: (() => void) | null = noop) =>
    renderToString(<SupplementPanel current={current} applied={[]} changed={changed} canGenerate={canGenerate} busy={false} onSave={noop} onApply={apply} />);

  it("입력 상태와 미확인 항목을 보이고, 반영할 것이 있을 때만 초안에 반영을 누를 수 있다", () => {
    expect(html(true)).toContain("입력 1/2 · 아직 초안에 미반영");
    expect(html(true)).toContain("확인 전: 크기");
    expect(html(true)).toContain('<button type="button" class="btn">초안에 반영</button>');
    expect(html(false)).toContain('<button type="button" class="btn" disabled="">초안에 반영</button>');
  });

  it("지금 생성할 수 없으면 바뀌었어도 초안에 반영을 누를 수 없다", () => {
    expect(html(true, items, false)).toContain('<button type="button" class="btn" disabled="">초안에 반영</button>');
  });

  it("onApply가 null이면 초안에 반영 버튼을 그리지 않는다(문구 수정 화면)", () => {
    const out = html(true, items, true, null);
    expect(out).not.toContain("초안에 반영</button>");
    expect(out).toContain("정보 입력·수정");
  });

  it("대화상자는 닫힌 채로 시작한다(양식을 그리지 않는다)", () => {
    expect(html(true)).toContain("<dialog");
    expect(html(true)).not.toContain("입력 내용 저장");
  });

  it("보완 항목이 없는 과제면 그리지 않는다", () => {
    expect(html(false, [])).toBe("");
  });
});

describe("SupplementForm", () => {
  const html = renderToString(<SupplementForm titleId="t" items={items} busy={false} onSave={noop} onCancel={noop} />);

  it("저장 중에는 닫기·취소도 누를 수 없다(저장이 끝나야 닫힌다)", () => {
    const saving = renderToString(<SupplementForm titleId="t" items={items} busy={true} onSave={noop} onCancel={noop} />);
    expect(saving).toMatch(/<button type="button" class="btn compact" aria-label="정보 입력 닫기" disabled="">/);
    expect(saving).toContain('<button type="button" class="btn" disabled="">취소</button>');
  });

  it("저장 중에는 비공개 체크 칸도 바꿀 수 없다", () => {
    const saving = renderToString(<SupplementForm titleId="t" items={items} busy={true} onSave={noop} onCancel={noop} />);
    expect(saving.match(/<input type="checkbox"[^>]*disabled=""/g)).toHaveLength(2);
    expect(html).not.toMatch(/<input type="checkbox"[^>]*disabled=""/);
  });

  it("처음에는 첫 칸(입력 중인 칸)에만 예시 넣기가 있고, 되돌리기는 값이 있는 칸에만 있다. 비공개 체크는 항목마다 묶음에 있다(12.05 13)", () => {
    expect(html.match(/class="field-tools"/g)).toHaveLength(2);
    expect(html.match(/예시 넣기/g)).toHaveLength(1);
    expect(html.match(/>되돌리기</g)).toHaveLength(1);
    expect(html).toContain('aria-label="소재 되돌리기"');
    expect(html.match(/class="privacy-toggle"/g)).toHaveLength(2);
  });

  it("항목마다 AI에 보내지 않기 체크 칸이 있고, 비공개 항목은 체크돼 있다", () => {
    expect(html.match(/AI에 보내지 않기/g)).toHaveLength(2);
    const hidden = renderToString(
      <SupplementForm titleId="t" items={items.map((i) => ({ ...i, private: i.name === "size" }))} busy={false} onSave={noop} onCancel={noop} />,
    );
    expect(hidden.match(/<input type="checkbox"[^>]*checked/g)).toHaveLength(1);
  });

  it("항목마다 지금 값(미확인은 빈 칸)", () => {
    expect(html).toContain('<h2 id="t">확인 전 정보를 채워 주세요</h2>');
    expect(html).toContain('value="면"');
    expect(html).toContain('placeholder="확인 전"');
  });

  it("열면 첫 입력칸에만 포커스가 간다", () => {
    expect(html.match(/autofocus/g)).toHaveLength(1);
    expect(html.indexOf("autofocus")).toBeLessThan(html.indexOf('placeholder="확인 전"', html.indexOf("autofocus") + 1));
    expect(html).toMatch(/<input[^>]*id="t-material"[^>]*autofocus|<input[^>]*autofocus[^>]*id="t-material"/);
  });

  it("예시가 없는 항목에는 예시 넣기를 두지 않는다", () => {
    expect(html).not.toContain('disabled="">예시 넣기');
    const noExample = renderToString(<SupplementForm titleId="t" items={[items[1], items[0]]} busy={false} onSave={noop} onCancel={noop} />);
    expect(noExample).not.toContain("예시 넣기"); // 첫 칸(크기)은 예시가 없다
  });

  it("확인 전임을 알리고 저장·취소가 있다", () => {
    expect(html).toContain("예시를 골라도 사실인지 확인한 것은 아니에요.");
    expect(html).toContain("입력 내용 저장");
    expect(html).toContain('aria-label="정보 입력 닫기"');
  });
});

describe("ResultDocument — 보완 정보", () => {
  it("반영한 보완 정보는 확인 전으로 따로 보인다", () => {
    const content = {
      ...documentContent(makeTask(), makeResult(), false, {}),
      supplements: [
        { label: "소재", value: "면", private: false },
        { label: "판매 가격", value: "18,000원", private: true },
      ],
    };
    const html = renderToString(<ResultDocument {...content} glossary={[]} />);
    expect(html).toContain("보완 정보 · 사용자 입력 / 확인 전");
    expect(html).toContain("<span>소재</span><span>면</span>");
    expect(html).toContain('<span>판매 가격</span><span>18,000원<span class="muted"> · AI에 보내지 않음</span></span>');
  });
});

describe("EditMain", () => {
  const section = { order: 1, heading: "상품 콘셉트", kind: "diagnosis" as const, blocks: [{ type: "text" as const, text: "한글 파우치 소개" }] };

  it("지금 문구를 보이고 입력창을 그 문구로 채운다", () => {
    const html = renderToString(<EditMain section={section} text="한글 파우치 소개" onTextChange={noop} busy={false} onSubmit={noop} onBack={noop} />);
    expect(html).toContain("상품 콘셉트");
    expect(html.match(/한글 파우치 소개/g)).toHaveLength(2); // 지금 문구와 입력창
    expect(html).toMatch(/maxlength="2500"/i);
    expect(html).toContain("문구 반영하기");
    expect(html).toContain("← 결과로 돌아가기");
  });

  it("글이 지금 문구와 같으면 문구 반영하기를 누를 수 없다", () => {
    const html = renderToString(<EditMain section={section} text="한글 파우치 소개" onTextChange={noop} busy={false} onSubmit={noop} onBack={noop} />);
    expect(html).toMatch(/<button type="submit"[^>]*disabled=""[^>]*>문구 반영하기/);
  });
});

describe("ResultDocument 이미지·근거 기록", () => {
  const result = makeResult();
  const shown = {
    ...result,
    result: {
      ...result.result,
      sections: [
        {
          order: 1,
          heading: "제작 방향",
          kind: "suggestion" as const,
          blocks: [
            { type: "text" as const, text: "방향" },
            { type: "image" as const, asset_id: "a", alt: "제작 방향 참고 이미지", caption: "AI 참고 이미지", origin: "ai_generated" as const },
          ],
        },
      ],
      evidence: [
        { source_id: "z", title: "제작 점검 항목", text: "여닫기를 점검합니다.", note: "제품 시험 전", source_title: "지퍼 사용상 주의", publisher: "YKK KOREA", url: "https://ykkkorea.com/a", section_kind: "suggestion" as const, section_order: 1 },
      ],
    },
  };

  it("이미지 상자는 왼쪽 이미지, 오른쪽 제목(대체 글)과 설명이다", () => {
    const html = renderToString(<ResultDocument {...documentContent(makeTask(), shown, false, { a: "data:image/svg+xml;base64,AA" })} glossary={[]} />);
    expect(html).toContain('<figure class="document-image">');
    expect(html).toContain('<div class="image-slot"><img src="data:image/svg+xml;base64,AA" alt="제작 방향 참고 이미지"/></div>');
    expect(html).toContain("<figcaption><h3>제작 방향 참고 이미지</h3><p>AI 참고 이미지</p></figcaption>");
  });

  it("아직 못 불러온 이미지는 자리 상자에 대체 글을 둔다", () => {
    const html = renderToString(<ResultDocument {...documentContent(makeTask(), shown, false, {})} glossary={[]} />);
    expect(html).not.toContain("<img");
    expect(html).toContain('<div class="image-slot" role="img" aria-label="제작 방향 참고 이미지"><span class="image-symbol" aria-hidden="true">▧</span>');
  });

  it("근거 기록은 섹션 뒤에 출처 링크(새 창)와 함께 둔다", () => {
    const html = renderToString(<ResultDocument {...documentContent(makeTask(), shown, false, {})} glossary={[]} />);
    expect(html).toContain("근거 검토 반영 · 제작 점검 항목");
    expect(html).toContain('href="https://ykkkorea.com/a" target="_blank" rel="noopener noreferrer"');
    expect(html.indexOf("방향")).toBeLessThan(html.indexOf("근거 검토 반영"));
  });
});

describe("근거 검토 화면", () => {
  const items: EvidenceItem[] = [
    { id: "zip", title: "제작 점검 · 지퍼", publisher: "YKK", meta: "제조사 안내", summary: "요약", scope: "적용 범위", url: "https://x.kr", applies_to: "suggestion", record: { title: "제작 점검 항목", text: "점검 문구", note: "제품 시험 전", caution: "검증된 것은 아니에요." } },
    { id: "fair", title: "시장 배경", publisher: "진흥원", meta: "보도자료", summary: "요약2", scope: "범위2", url: "javascript:x", applies_to: "diagnosis", record: null },
  ];

  it("자료마다 원문 링크를 두고 안전하지 않은 주소는 링크로 그리지 않는다", () => {
    const html = renderToString(<EvidenceMain items={items} />);
    expect(html).toContain("제작 점검 · 지퍼");
    expect(html).toContain('href="https://x.kr"');
    expect(html).not.toContain("javascript:x");
  });

  it("점검 문구가 있는 자료만 반영 버튼이 있고, 반영한 자료는 막는다", () => {
    const side = (applied: Set<string>) =>
      renderToString(<EvidenceSide flow={[]} items={items} applied={applied} busy={false} onApply={noop} onBack={noop} />);
    expect(side(new Set())).toContain("제작 점검 항목 반영");
    expect(side(new Set())).toContain("반영하지 않고 돌아가기");
    expect(side(new Set())).not.toContain("시장 배경 반영");
    expect(side(new Set(["zip"]))).toContain("반영했어요</button>");
    expect(side(new Set(["zip"]))).toContain("검토 기록 유지하고 돌아가기");
  });
});

describe("생성 중 화면 · 남은 시간", () => {
  it("예상이 있으면 남은 시간 문구와 진행 막대를 그린다", () => {
    const html = renderToString(<GeneratingMain generation="generate" startedAt={0} estimateSeconds={40} now={12000} />);
    expect(html).toContain("예상 남은 시간 약 25초");
    expect(html).toContain('role="progressbar"');
    expect(html).toContain('aria-valuenow="30"');
  });

  it("예상이 없으면 문구도 막대도 없다", () => {
    const html = renderToString(<GeneratingMain generation="generate" startedAt={0} estimateSeconds={null} now={12000} />);
    expect(html).not.toContain("progressbar");
    expect(html).not.toContain("예상");
  });

  it("고쳐 쓰는 중이면 머리말과 제목이 다르다", () => {
    const html = renderToString(<GeneratingMain generation="refine" startedAt={0} estimateSeconds={null} now={0} />);
    expect(html).toContain("고쳐 쓰는 중");
    expect(html).toContain("요청한 내용으로 초안을 고치고 있어요");
    expect(html).not.toContain("답변을 바탕으로");
  });
});

describe("생성 중 화면", () => {
  it("본문은 진행 상태를 알리고 취소 버튼이 없다", () => {
    const html = renderToString(<GeneratingMain generation="generate" startedAt={0} estimateSeconds={null} now={0} />);
    expect(html).not.toContain("aria-busy");
    expect(html).toMatch(/<h1[^>]*tabindex="-1"[^>]*>답변을 바탕으로/);
    expect(html).toContain("초안 만드는 중");
    expect(html).toContain("답변을 바탕으로 초안을 정리하고 있어요");
    expect(html).toContain('role="status"');
    expect(html).not.toContain("생성 취소");
    expect(html).not.toContain("<button");
  });

  it("옆 패널은 정리할 기준과 흐름 요약을 그린다", () => {
    const html = renderToString(<GeneratingSide flow={[makeFlowItem({ label: "사용자", status: "answered", answer: "부모" })]} />);
    expect(html).toContain("정리할 기준");
    expect(html).toContain("부모");
  });
});

describe("생성 실패 화면", () => {
  const props = { hasResult: false, busy: false, canGenerate: true, onRetry: noop, onConfirm: noop, onShowResult: noop };

  it("본문은 실패를 알리고 다시 시도·입력 확인을 준다", () => {
    const html = renderToString(<FailedMain {...props} />);
    expect(html).toContain("초안을 만들지 못했어요");
    expect(html).toContain("초안을 만들지 못했어요");
    expect(html).toContain('role="alert"');
    expect(html).toContain("초안을 끝까지 만들지 못했어요. 입력한 내용은 그대로 있으니 다시 시도해 주세요.");
    expect(html).toContain("다시 시도하기");
    expect(html).toContain("입력 내용 확인");
    expect(html).toContain("입력 내용과 저장한 결과는 삭제되지 않았어요.");
    expect(html).not.toContain("이전 결과 보기");
    expect(html).not.toContain("disabled");
  });

  it("이전 결과가 있을 때만 이전 결과 보기를 둔다", () => {
    expect(renderToString(<FailedMain {...props} hasResult />)).toContain("이전 결과 보기");
  });

  it("만들 수 없거나 요청 중이면 다시 시도하기가 막힌다", () => {
    const retry = (html: string) => /<button[^>]*disabled[^>]*>다시 시도하기/.test(html);
    expect(retry(renderToString(<FailedMain {...props} canGenerate={false} />))).toBe(true);
    expect(retry(renderToString(<FailedMain {...props} busy />))).toBe(true);
    expect(retry(renderToString(<FailedMain {...props} />))).toBe(false);
  });

  it("만들 수 없어서 막혔을 때만 이유를 알린다", () => {
    const reason = "지금은 다시 만들 수 없어요. 잠시 뒤에 다시 시도해 주세요.";
    expect(renderToString(<FailedMain {...props} canGenerate={false} />)).toContain(reason);
    expect(renderToString(<FailedMain {...props} />)).not.toContain(reason);
  });

  it("옆 패널은 유지된 답변과 흐름 요약을 그린다", () => {
    const html = renderToString(<FailedSide flow={[makeFlowItem({ label: "사용자", status: "answered", answer: "부모" })]} />);
    expect(html).toContain("유지된 답변");
    expect(html).toContain("부모");
  });
});

describe("ContextBox", () => {
  const html = (context = makeContext(), busy = false, outdated = false) => renderToString(<ContextBox context={context} busy={busy} outdated={outdated} onExclude={noop} />);

  it("라벨·제목·요약·항목 한 줄·제외 버튼", () => {
    const rendered = html(makeContext({ items: [
      { field: "a", label: "상품", value: "향초", private: false },
      { field: "b", label: "고객", value: "집들이", private: false },
    ] }));
    expect(rendered).toContain("이전 작업에서 가져온 기준");
    expect(rendered).toContain("사업계획");
    expect(rendered).toContain("가져올 내용 요약");
    expect(rendered).toContain("상품: 향초 · 고객: 집들이");
    expect(rendered).toContain("가져온 내용 제외");
    expect(rendered).not.toContain("disabled");
  });

  it("가져온 작업에 새 버전이 있을 때만 안내한다", () => {
    expect(html(makeContext(), false, true)).toContain("가져온 작업에 새 버전이 있어요");
    expect(html()).not.toContain("가져온 작업에 새 버전이 있어요");
  });

  it("이전 작업에서 비공개였던 항목에는 'AI에 보내지 않음'을 붙인다", () => {
    const rendered = html(makeContext({ items: [
      { field: "a", label: "상품", value: "향초", private: true },
      { field: "b", label: "고객", value: "집들이", private: false },
    ] }));
    expect(rendered).toContain("상품: 향초 (AI에 보내지 않음) · 고객: 집들이");
  });

  it("항목이 없으면 항목 줄이 없고, 처리 중이면 제외를 막는다", () => {
    expect(html(makeContext({ items: [] })).match(/class="small muted"/g)).toHaveLength(1);
    expect(html(makeContext({ items: [], summary: "" }))).not.toContain("small muted");
    expect(html(makeContext(), true)).toContain('disabled=""');
  });
});

describe("CarryFailedNotice", () => {
  it("안내와 가져오지 않고 계속 버튼", () => {
    const rendered = renderToString(<CarryFailedNotice busy={false} onContinue={noop} />);
    expect(rendered).toContain("이전 작업을 불러오지 못했어요. 가져오지 않고 계속할 수 있어요.");
    expect(rendered).toContain("가져오지 않고 계속");
  });
});

describe("DownloadMenu", () => {
  it("닫혀 있으면 버튼만 있다", () => {
    const html = renderToString(<DownloadMenu onDownload={noop} />);
    expect(html).toContain("문서 내려받기");
    expect(html).toContain('aria-expanded="false"');
    expect(html).not.toContain("Word(.docx)");
  });

  it("열면 PDF · Word · HTML을 고를 수 있다", () => {
    const html = renderToString(<DownloadMenu initialOpen onDownload={noop} />);
    expect(html).toContain('aria-expanded="true"');
    expect(html.indexOf(">PDF<")).toBeLessThan(html.indexOf(">Word(.docx)<"));
    expect(html.indexOf(">Word(.docx)<")).toBeLessThan(html.indexOf(">HTML<"));
  });

  it("막혀 있으면 열린 상태여도 목록을 그리지 않고 안내를 잇는다", () => {
    const html = renderToString(<DownloadMenu initialOpen disabled describedBy="hint" onDownload={noop} />);
    expect(html).toContain("disabled");
    expect(html).toContain('aria-describedby="hint"');
    expect(html).not.toContain(">PDF<");
  });
});

describe("작업 이름·삭제 대화상자", () => {
  it("RenameForm은 지금 이름을 채우고 40자까지, 빈 이름이면 저장을 막는다", () => {
    const html = renderToString(<RenameForm titleId="t" name="수제 향초" busy={false} onSave={noop} onCancel={noop} />);
    expect(html).toContain('value="수제 향초"');
    expect(html).toContain('maxLength="40"');
    expect(html).not.toContain("disabled");
    const empty = renderToString(<RenameForm titleId="t" name="  " busy={false} onSave={noop} onCancel={noop} />);
    expect(empty).toMatch(/<button[^>]*disabled[^>]*>저장</);
    const busy = renderToString(<RenameForm titleId="t" name="a" busy={true} onSave={noop} onCancel={noop} />);
    expect(busy).toMatch(/<button[^>]*disabled[^>]*>저장</);
  });

  it("DeleteConfirm은 확인 문구와 삭제·취소", () => {
    const html = renderToString(<DeleteConfirm titleId="t" name="수제 향초" busy={false} onDelete={noop} onCancel={noop} />);
    expect(html).toContain("&quot;수제 향초&quot; 작업을 삭제할까요?");
    expect(html).toContain("질문·결과·저장한 버전이 모두 지워지고 되돌릴 수 없어요.");
    expect(html).toContain(">삭제<");
    expect(html).toContain(">취소<");
  });

  it("WorkItemActions는 이름 바꾸기·삭제를 카드별 더보기 메뉴 하나로 묶고, busy면 막는다(12.05 16)", () => {
    const summary = makeSessionSummary();
    const on = renderToString(<WorkItemActions summary={summary} busy={false} onRename={noop} onDelete={noop} />);
    expect(on).toContain(`aria-label="${summary.name} 더보기"`);
    expect(on).toContain('aria-haspopup="menu"');
    expect(on).not.toContain("이름 바꾸기"); // 메뉴를 열기 전에는 항목이 없다
    expect(on).not.toContain("disabled");
    const off = renderToString(<WorkItemActions summary={summary} busy={true} onRename={noop} onDelete={noop} />);
    expect(off.match(/disabled/g)).toHaveLength(1);
  });
});

describe("SavedMain", () => {
  const html = () =>
    renderToString(<SavedMain task={makeTask()} version={makeVersionView()} finished={false} steps={<p>세 갈래 자리</p>} onDocuments={noop} onOpen={noop} onDownload={noop} />);

  it("버튼 줄 하나에 목록·다시 보기·내려받기 메뉴가 같이 있고, 세 갈래는 그 아래에 놓인다", () => {
    const out = html();
    expect(out.match(/class="saved-actions"/g)).toHaveLength(1);
    const group = out.match(/<div class="saved-actions">.*?<\/div><\/div>/)?.[0] ?? "";
    expect(group).toContain("결과물 목록 보기");
    expect(group).toContain("저장한 결과 다시 보기");
    expect(group).toContain('class="download-menu stack8"');
    expect(group).not.toContain("시작");
    expect(out.indexOf("세 갈래 자리")).toBeGreaterThan(out.indexOf("saved-actions"));
  });

  it("저장한 결과 다시 보기가 맨 앞이고 주 버튼이다. 마무리한 뒤에는 주 버튼이 아니다(12.05 14)", () => {
    const out = html();
    expect(out.indexOf("저장한 결과 다시 보기")).toBeLessThan(out.indexOf("결과물 목록 보기"));
    expect(out).toMatch(/class="btn primary"[^>]*>저장한 결과 다시 보기/);
    const done = renderToString(<SavedMain task={makeTask()} version={makeVersionView()} finished steps={<p>세 갈래 자리</p>} onDocuments={noop} onOpen={noop} onDownload={noop} />);
    expect(done).not.toContain("primary");
  });

  it("결과물 목록 보기는 주 버튼이 아니다", () => {
    expect(html()).toMatch(/class="btn"[^>]*>결과물 목록 보기/);
  });

  it("내려받기 버튼은 다른 버튼처럼 칸 폭을 채운다(full)", () => {
    expect(html()).toMatch(/class="btn full"[^>]*>문서 내려받기/);
  });
});

describe("과제 소개", () => {
  it("홈은 과제 카드마다 '이게 뭐예요?' 버튼을 그린다", () => {
    const tasks = [makeTask(), makeTask({ task_type: "branding", title: "브랜딩" })];
    const html = renderToString(<HomeScreen tasks={tasks} sessions={[]} onStart={() => {}} onResume={() => {}} onWork={() => {}} />);
    expect(html.split("이게 뭐예요?").length - 1).toBe(2);
  });

  it("GuideContent는 제목·요약·소요·목록 세 개를 그린다", () => {
    const task = makeTask();
    const html = renderToString(<GuideContent title={task.title} guide={task.guide} titleId="t" />);
    expect(html).toContain("이런 작업이에요 · 상품기획");
    expect(html).toContain(task.guide.summary);
    expect(html).toContain(task.guide.effort);
    for (const text of [...task.guide.when, ...task.guide.receive, ...task.guide.prepare]) expect(html).toContain(text);
    for (const heading of ["이럴 때 써요", "이런 걸 받아요", "준비하면 좋아요"]) expect(html).toContain(heading);
  });
});
