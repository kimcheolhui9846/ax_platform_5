import type { ReactElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { STALE_NOTICE, STALE_SAVE_HINT } from "../lib/actions";
import { NOOP_HANDLERS } from "../preview/handlers";
import { TASKS } from "../preview/fixtures";
import { makeContext, makeFlowItem, makeForm, makeQuestion, makeResult, makeSession, makeSessionSummary, makeTask, makeVersionView } from "../testing/factories";
import type { ScreenModel } from "./screenModel";
import { AppView, pageTitle, projectOf, renderScreen, workHeadOf } from "./view";

const task = makeTask();
const form = makeForm();
const answered = makeFlowItem({ status: "answered", answer: "부모", question: makeQuestion({ question_id: "q_0" }) });

function draw(model: ScreenModel, busy = false) {
  const { main, side } = renderScreen(model, busy, NOOP_HANDLERS, []);
  return { main: renderToString(main), side: side === null ? null : renderToString(side) };
}

describe("renderScreen", () => {
  it("불러오는 중·불러오지 못함", () => {
    expect(draw({ kind: "loading" }).main).toContain("불러오는 중이에요");
    const unavailable = draw({ kind: "unavailable" });
    expect(unavailable.main).toContain("다시 시도");
    expect(unavailable.side).toBeNull();
  });

  it("홈은 과제 카드", () => {
    const { main, side } = draw({ kind: "home", tasks: [task], sessions: [] });
    expect(main).toContain("사용 장면과 핵심 기능, 제작 방향을 정리해요.");
    expect(main).toContain("완성할 것 · 상품 콘셉트 · 첫 제작 기획서");
    expect(main).toContain("선택한 작업 시작");
    expect(side).toBeNull();
  });

  it("홈은 API가 준 과제를 모두 카드로(IR 피치덱 포함)", () => {
    expect(TASKS.map((t) => t.task_type)).toEqual([
      "business_plan",
      "product_planning",
      "branding",
      "marketing_content",
      "ir_pitch",
    ]);
    const { main } = draw({ kind: "home", tasks: TASKS, sessions: [] });
    expect(main.match(/class="card task"/g)).toHaveLength(5);
    expect(main).toContain("IR 피치덱");
  });

  it("요청은 입력창과 예시", () => {
    const { main } = draw({ kind: "request", task, form, draft: "", context: null, carryFailed: false, noticeAcknowledged: true, guideAutoOpen: false });
    expect(main).toContain("상품기획에서 어떤 도움이 필요한가요?");
    expect(main).toContain('placeholder="예) 집들이 선물용 수제 향초"');
    expect(main).toContain("이 문장 넣기");
  });

  it("질문은 질문 카드와 흐름 패널", () => {
    const session = makeSession();
    const { main, side } = draw({ kind: "question", task, session, question: session.next_question!, draft: "", draftKey: "input:k", helpOpen: false });
    expect(main).toContain("◈ AI 코치 · 핵심 질문");
    expect(side).toContain("스탠다드 · 질문 1/5");
    expect(side).toContain("02 사용자 · 현재 질문");
  });

  it("답 고치기는 고치기 카드와 흐름 패널", () => {
    const session = makeSession({ flow: [answered] });
    const { main, side } = draw({ kind: "revise", task, session, item: { ...answered, question: answered.question! }, draft: "", draftKey: "input:k" });
    expect(main).toContain("◈ 답변 고치기 · 사용자");
    expect(side).toContain("질문과 답변 흐름");
  });

  it("답변 확인은 기준·결과 이름·버튼과 흐름 패널(확인이 현재 단계)", () => {
    const session = makeSession({ next_question: null, flow: [answered] });
    const { main, side } = draw({ kind: "confirm", task, session });
    expect(main).toContain("이렇게 이해했어요. 맞나요?");
    expect(main).toContain("상품 콘셉트 · 첫 제작 기획서");
    expect(main).toContain("맞아요 · 이 정보로 초안 만들기");
    expect(main).not.toContain("답변 바꿀게요");
    expect(main).not.toContain("남은 질문에 마저 답하기");
    expect(side).toContain("현재 · 답변 확인 → 초안 만들기");
  });

  it("답변 확인: 고칠 수 있는 답마다 본문에 수정 버튼이 있고 오른쪽 패널에는 없다(12.05 12)", () => {
    const flowItem = { ...answered, field: "product_idea" };
    const session = makeSession({ next_question: null, flow: [flowItem] });
    const { main, side } = draw({ kind: "confirm", task, session });
    expect(main).toContain('aria-label="상품 아이디어 답변 수정"');
    expect(main.match(/답변 수정"/g)).toHaveLength(1);
    expect(side).not.toContain("<button");
  });

  it("질문이 남은 채 확인하면 남은 질문으로 돌아갈 수 있다", () => {
    expect(draw({ kind: "confirm", task, session: makeSession() }).main).toContain("남은 질문에 마저 답하기");
  });

  it("결과는 문서와 다음 할 일, 결과가 없으면 답변 확인으로 안내", () => {
    const session = makeSession({ next_question: null, has_result: true, flow: [answered] });
    const { main, side } = draw({ kind: "result", task, session, result: makeResult(), images: {} });
    expect(main).toContain("상품기획 초안");
    expect(side).toContain("이 과제 더 보완하기");
    for (const moved of ["질문 이어 가기", "기준 답변 바꾸기", "소개 문구 수정하기"]) expect(side).not.toContain(moved);
    const empty = draw({ kind: "result", task, session, result: null, images: {} });
    expect(empty.main).toContain("아직 만든 결과가 없어요");
    expect(empty.side).toBeNull();
  });

  it("안내", () => {
    expect(draw({ kind: "guide" }).main).toContain("질문은 하나씩, 맥락은 끝까지");
  });

  it("홈은 진행 중인 세션이 있으면 이어하기를 따로 보이고 시작은 공통 버튼 하나다", () => {
    const sessions = [makeSessionSummary({ task_type: "product_planning" })];
    const { main } = draw({ kind: "home", tasks: [task], sessions });
    expect(main).toContain("진행 중인 상품기획 이어하기 →");
    expect(main).not.toContain("새로 시작하기");
    expect(main).toContain("코칭 작업실 보기");
    expect(draw({ kind: "home", tasks: [task], sessions: [] }).main).not.toContain("이어하기");
    const finished = [makeSessionSummary({ has_question: false, has_result: true })];
    expect(draw({ kind: "home", tasks: [task], sessions: finished }).main).toContain("상품기획 결과 이어 보기 →");
  });

  it("저장한 결과·시작한 작업이 없으면 왼쪽에 안내, 오른쪽 '작업 안내'에 '새 코칭'이 있고 '과제 선택하기' 한 장짜리 카드는 없다(12.05 2차 3)", () => {
    for (const kind of ["documents", "work"] as const) {
      const { main, side } = draw({ kind, sessions: [] });
      expect(main).not.toContain("과제 선택하기");
      expect(side).toContain("작업 안내");
      expect(side).toMatch(/class="btn primary full"[^>]*>새 코칭</);
    }
    // 있으면 오른쪽 패널은 없다
    expect(draw({ kind: "work", sessions: [makeSessionSummary()] }).side).toBeNull();
  });

  it("내 작업은 세션마다 진행 단계와 이어서 작업하기, 없으면 빈 안내", () => {
    const sessions = [makeSessionSummary({ name: "한글 파우치 계획", raw_input: "다른 글", has_question: false, has_result: true, latest_version: 2 })];
    const { main, side } = draw({ kind: "work", sessions });
    expect(main).toContain("한글 파우치 계획 · 상품기획");
    expect(main).not.toContain("다른 글");
    expect(main).toContain('aria-label="한글 파우치 계획 더보기"'); // 이름 바꾸기·삭제는 더보기 메뉴 안(12.05 16)
    expect(main).not.toContain(">삭제<");
    expect(main).toMatch(/class="btn primary grow"[^>]*>이어서 작업하기 →/);
    expect(main).toContain("스탠다드 · 결과 V2 · 2026.10.16 18:00");
    expect(main).toContain("이어서 작업하기 →");
    expect(main).toContain(">코칭 작업실</h1>");
    expect(side).toBeNull();
    expect(draw({ kind: "work", sessions: [] }).main).toContain("아직 시작한 작업이 없어요");
  });

  it("결과물은 저장한 버전마다 열기, 없으면 빈 안내", () => {
    const saved = { version: 2, created_at: "2026-10-16T10:00:00Z", reason: "regenerate" as const, saved: true };
    const { main } = draw({ kind: "documents", sessions: [makeSessionSummary({ saved_versions: [saved] })] });
    expect(main).toContain(">결과 보관함</h1>");
    expect(main).toContain("상품기획 초안 · V2");
    expect(main).toContain("수제 향초");
    expect(main).toContain("결과 보관함에서 빼기");
    expect(main).toContain("수제 향초 V2 결과 보관함에서 빼기");
    expect(main).toContain("V2 · 다시 만든 초안 · 2026.10.16 19:00");
    expect(main).toContain("이 버전 열기 →");
    expect(draw({ kind: "documents", sessions: [makeSessionSummary()] }).main).toContain("아직 저장한 결과가 없어요");
  });

  it("결과 화면 오른쪽에 현재 버전 저장과 문서 내려받기", () => {
    const session = makeSession({ next_question: null, has_result: true });
    const { main, side } = draw({ kind: "result", task, session, result: makeResult(), images: {} });
    expect(main).toContain("V1 · 첫 초안 / 상품 콘셉트 · 첫 제작 기획서");
    expect(side).toContain("현재 버전 저장");
    expect(side).toContain("문서 내려받기");
    const savedResult = makeResult({ version: { version: 1, created_at: "2026-10-16T09:00:00Z", reason: "first", saved: true } });
    expect(draw({ kind: "result", task, session, result: savedResult, images: {} }).side).toContain("저장한 버전이에요");
  });

  it("결과 화면 오른쪽 주 버튼은 한 번에 하나: 저장 전 저장 → 저장 뒤 없음(마무리는 테두리) → 마무리 뒤 다른 과제, 근거 검토는 글자 버튼(12.05 05·09)", () => {
    const primaries = (side: string | null | undefined) => [...(side ?? "").matchAll(/<button[^>]*class="btn primary[^"]*"[^>]*>([^<]*)</g)].map((m) => m[1]);
    const task2 = makeTask({ evidence_sources: 2 });
    const session = makeSession({ next_question: null, has_result: true });
    const unsaved = draw({ kind: "result", task: task2, session, result: makeResult(), images: {} }).side;
    expect(primaries(unsaved)).toEqual(["현재 버전 저장"]);
    expect(unsaved).toMatch(/<button[^>]*class="btn textbtn[^"]*"[^>]*>근거 자료 검토 · 2건</);
    // 저장 전에는 마무리·다른 과제가 보이지 않는다
    expect(unsaved).not.toContain("이 과제 마무리");
    expect(unsaved).not.toContain("다른 과제로 이어가기");
    const savedResult = makeResult({ version: { version: 1, created_at: "2026-10-16T09:00:00Z", reason: "first", saved: true } });
    const saved = draw({ kind: "result", task: task2, session, result: savedResult, images: {} }).side;
    expect(primaries(saved)).toEqual([]);
    expect(saved).toMatch(/<button[^>]*class="btn full"[^>]*>이 과제 마무리</);
    const finished = makeSession({ next_question: null, has_result: true, finished: true });
    const done = draw({ kind: "result", task: task2, session: finished, result: savedResult, images: {} }).side;
    expect(primaries(done)).toEqual(["다른 과제로 이어가기"]);
    expect(done).toContain("마무리했어요");
    expect(done).not.toMatch(/<button[^>]*>마무리했어요</);
    expect(done).not.toContain("이 과제 마무리");
  });

  it("저장·내려받기가 맨 앞이고, 보완 메뉴 입구와 근거 묶음은 그 뒤에 온다(12.05 09)", () => {
    const side = draw({ kind: "result", task: makeTask({ evidence_sources: 2 }), session: makeSession({ next_question: null, has_result: true }), result: makeResult(), images: {} }).side ?? "";
    const at = (text: string) => side.indexOf(text);
    expect(at("현재 버전 저장")).toBeLessThan(at("문서 내려받기"));
    expect(at("문서 내려받기")).toBeLessThan(at("이 과제 더 보완하기"));
    expect(at("이 과제 더 보완하기")).toBeLessThan(at("근거 자료 검토"));
  });

  it("낡은 결과는 본문 위 배너, 저장·내려받기는 막고 이유를 보인다", () => {
    const stale = makeSession({ next_question: null, has_result: true, result_stale: true });
    const { main, side } = draw({ kind: "result", task, session: stale, result: makeResult(), images: {} });
    expect(main).toContain('role="status"');
    expect(main).toContain("결과가 최신이 아니에요");
    expect(main).toContain("바뀐 내용으로 다시 만들기");
    expect(main.indexOf("stale-banner")).toBeLessThan(main.indexOf("상품기획 초안"));
    expect(side).toContain(STALE_SAVE_HINT);
    expect(side).not.toContain(STALE_NOTICE);
    expect(side).toMatch(/<button[^>]*disabled=""[^>]*>현재 버전 저장</);
    expect(side).toMatch(/<button[^>]*disabled=""[^>]*>문서 내려받기</);
    // 다시 만들기는 본문 배너 하나뿐이다(오른쪽 패널에는 없다)
    expect(side).not.toContain("다시 만들기");
    expect(side).not.toContain("btn primary"); // 오른쪽 패널에 주 버튼 없음(주 버튼은 본문 배너의 다시 만들기)
    // 막은 두 버튼은 이유 문단을 가리킨다
    const hintId = new RegExp(`<p id="([^"]+)"[^>]*>${STALE_SAVE_HINT}`).exec(side ?? "")?.[1];
    expect(hintId).toBeTruthy();
    expect(side).toMatch(new RegExp(`<button[^>]*aria-describedby="${hintId}"[^>]*>현재 버전 저장<`));
    expect(side).toMatch(new RegExp(`<button[^>]*aria-describedby="${hintId}"[^>]*>문서 내려받기<`));
    const fresh = draw({ kind: "result", task, session: makeSession({ next_question: null, has_result: true }), result: makeResult(), images: {} });
    expect(fresh.main).not.toContain("stale-banner");
    expect(fresh.side).not.toContain(STALE_SAVE_HINT);
    expect(fresh.side).not.toContain("aria-describedby");
    expect(fresh.side).not.toContain("다시 만들기"); // 최신일 때도 오른쪽에는 없고 보완 메뉴에 있다(12.05 답변 1)
    expect(fresh.side).not.toMatch(/<button[^>]*disabled=""[^>]*>문서 내려받기</);
  });

  it("배너 버튼은 처리 중이거나 만들 수 없으면 막힌다", () => {
    const banner = (html: string) => /<button[^>]*disabled=""[^>]*>바뀐 내용으로 다시 만들기</.test(html);
    const model = (can: boolean): ScreenModel => ({
      kind: "result",
      task,
      session: makeSession({ next_question: null, has_result: true, result_stale: true, can_generate: can }),
      result: makeResult(),
      images: {},
    });
    expect(banner(draw(model(true)).main)).toBe(false);
    expect(banner(draw(model(true), true).main)).toBe(true);
    expect(banner(draw(model(false)).main)).toBe(true);
  });

  it("배너·실패 화면의 버튼은 생성 핸들러에 이어진다", () => {
    const on = { ...NOOP_HANDLERS, generate: () => {} };
    const stale = makeSession({ next_question: null, has_result: true, result_stale: true });
    const result = renderScreen({ kind: "result", task, session: stale, result: makeResult(), images: {} }, false, on, []);
    expect((result.main as ReactElement<{ onRegenerate: unknown }>).props.onRegenerate).toBe(on.generate);
    const failed = renderScreen({ kind: "failed", task, session: makeSession() }, false, on, []);
    expect((failed.main as ReactElement<{ onRetry: unknown }>).props.onRetry).toBe(on.generate);
  });

  it("저장 완료는 결과물·다시 보기·내려받기", () => {
    const session = makeSession({ next_question: null, has_result: true });
    const { main, side } = draw({ kind: "saved", task, session, version: makeVersionView(), images: {} });
    expect(main).toMatch(/<h1[^>]*>✓ 저장 완료 · V1<\/h1>/);
    expect(main).toContain("상품기획 초안을 저장했어요.");
    expect(main).toContain("결과 보관함 보기");
    expect(main).toContain("저장한 결과 다시 보기");
    expect(main).toContain("문서 내려받기");
    expect(side).toContain("질문 흐름");
  });

  it("지난 버전의 저장 완료 화면은 마무리를 막고 최신 버전에서 하라고 알린다", () => {
    const session = makeSession({ next_question: null, has_result: true });
    const saved = { version: 1, created_at: "2026-10-16T09:00:00Z", reason: "first" as const, saved: true };
    const old = draw({ kind: "saved", task, session, version: makeVersionView({ latest: false, version: saved }), images: {} });
    expect(old.main).toContain("최신 버전에서 마무리할 수 있어요.");
    const latest = draw({ kind: "saved", task, session, version: makeVersionView({ version: saved }), images: {} });
    expect(latest.main).not.toContain("최신 버전에서 마무리할 수 있어요.");
  });

  it("버전 보기는 보기 전용 안내와 그 버전 문서", () => {
    const session = makeSession({ next_question: null, has_result: true });
    const old = makeVersionView({ latest: false });
    const { main, side } = draw({ kind: "version", task, session, version: old, images: {} });
    expect(main).toContain("보기 전용 · 지난 버전이에요");
    expect(main).toContain("현재 버전으로");
    expect(main).toContain("V1 · 첫 초안 / 상품 콘셉트 · 첫 제작 기획서 · 최신 아님");
    expect(side).toContain("문서 내려받기");
    expect(draw({ kind: "version", task, session, version: makeVersionView(), images: {} }).main).toContain("지금 결과와 같은 버전이에요.");
    const changed = makeSession({ next_question: null, has_result: true, result_stale: true });
    expect(draw({ kind: "version", task, session: changed, version: makeVersionView(), images: {} }).main).toContain(
      "지금 결과와 같은 버전이에요. 답이 바뀌어 최신은 아니에요.",
    );
  });
});

describe("renderScreen — 보완·문구 수정", () => {
  const supplements = [{ name: "material", label: "소재", example: "", value: null, private: false }];

  it("결과 오른쪽에 미확인 정보(문구 수정은 보완 메뉴로 옮겼다)", () => {
    const session = makeSession({ has_result: true, supplements });
    const { side } = draw({ kind: "result", task, session, result: makeResult(), images: {} });
    expect(side).toContain("확인 전 정보 채우기");
    expect(side).not.toContain("소개 문구 수정하기");
  });

  it("문구 수정은 수정 카드와 흐름 요약·미확인 정보", () => {
    const session = makeSession({ has_result: true, supplements });
    const result = makeResult();
    const { main, side } = draw({ kind: "edit", task, session, result, section: result.result.sections[0], images: {}, draft: "", draftKey: "input:k" });
    expect(main).toContain("문구 반영하기");
    expect(side).toContain("확인 전 정보 채우기");
  });
});

describe("AppView", () => {
  it("작업 패널 제목의 과제 이름·오른쪽 흐름 패널의 단계와 왼쪽 메뉴까지 그린다, 로고 아래 맥락 줄은 없다", () => {
    const session = makeSession();
    const html = renderToString(
      <AppView
        route={{ name: "question", sessionId: "sess_1" }}
        model={{ kind: "question", task, session, question: session.next_question!, draft: "", draftKey: "input:k", helpOpen: false }}
        busy={false}
        on={NOOP_HANDLERS}
        glossary={[]}
      />,
    );
    expect(html).toContain('<p class="work-title">상품기획</p>');
    expect(html).toContain('<li class="flow-stage is-current" aria-current="step">2 함께 구체화</li>');
    expect(html).not.toContain("header-context");
    expect(html).toContain("app-side");
  });

  it("요청 중에는 메뉴·과제 선택·흐름 안내를 막는다", () => {
    const session = makeSession();
    const html = renderToString(
      <AppView
        route={{ name: "question", sessionId: "sess_1" }}
        model={{ kind: "question", task, session, question: session.next_question!, draft: "", draftKey: "input:k", helpOpen: false }}
        busy
        on={NOOP_HANDLERS}
        glossary={[]}
      />,
    );
    expect(html).toContain('<button type="button" class="rail-help" disabled="">흐름 안내</button>');
    expect(html).toMatch(/<button type="button" class="btn" disabled="">과제 선택<\/button>/);
  });
});

describe("projectOf·pageTitle", () => {
  it("workHeadOf: 요청 화면과 과제 밖은 제목 줄이 없고 다른 과제 화면은 있다", () => {
    const request = { kind: "request", task, form, draft: "", context: null, carryFailed: false, noticeAcknowledged: true, guideAutoOpen: false } as const;
    expect(workHeadOf(request, false, () => {})).toBeNull();
    expect(workHeadOf({ kind: "home", tasks: [], sessions: [] }, false, () => {})).toBeNull();
    expect(workHeadOf({ kind: "confirm", task, session: makeSession() }, true, () => {})).toMatchObject({ title: "상품기획", pickDisabled: true });
  });

  it("과제 화면은 과제 이름", () => {
    expect(projectOf({ kind: "home", tasks: [], sessions: [] })).toBeNull();
    expect(projectOf({ kind: "request", task, form, draft: "", context: null, carryFailed: false, noticeAcknowledged: true, guideAutoOpen: false })).toBe("상품기획");
    expect(pageTitle({ kind: "guide" })).toBe("창작자 AX");
    expect(pageTitle({ kind: "work", sessions: [] })).toBe("창작자 AX · 코칭 작업실");
    expect(pageTitle({ kind: "documents", sessions: [] })).toBe("창작자 AX · 결과 보관함");
    expect(pageTitle({ kind: "request", task, form, draft: "", context: null, carryFailed: false, noticeAcknowledged: true, guideAutoOpen: false })).toBe("창작자 AX · 상품기획");
  });
});

describe("renderScreen — 근거 검토", () => {
  const evidenceRecord = {
    source_id: "z",
    title: "제작 점검 항목",
    text: "여닫기를 점검합니다.",
    note: "제품 시험 전",
    source_title: "지퍼 사용상 주의",
    publisher: "YKK KOREA",
    url: "https://ykkkorea.com/a",
    section_kind: "suggestion" as const,
    section_order: 1,
  };

  it("자료가 있는 과제의 결과 화면에는 근거 검토 버튼이 있고, 없는 과제에는 없다", () => {
    const session = makeSession({ has_result: true });
    const withSources = draw({ kind: "result", task: makeTask({ evidence_sources: 2 }), session, result: makeResult(), images: {} });
    expect(withSources.side).toContain("근거 자료 검토 · 2건");
    const without = draw({ kind: "result", task: makeTask({ evidence_sources: 0 }), session, result: makeResult(), images: {} });
    expect(without.side).not.toContain("근거 자료");
  });

  it("근거를 반영한 버전은 제목·다시 보기·반영 전 보기·출처 저장 버튼을 보인다", () => {
    const base = makeResult();
    const result = makeResult({
      version: { version: 3, created_at: "2026-10-16T09:00:00Z", reason: "evidence", saved: false },
      result: { ...base.result, evidence: [evidenceRecord] },
    });
    const { side } = draw({ kind: "result", task: makeTask({ evidence_sources: 2 }), session: makeSession({ has_result: true }), result, images: {} });
    expect(side).toContain("검토 내용을 반영했어요");
    expect(side).toContain("근거 자료 다시 보기");
    expect(side).toContain("근거 반영 전 보기");
    expect(side).toContain("출처와 함께 저장");
  });

  it("evidence 모델은 근거 검토 화면을 그린다", () => {
    const { main, side } = draw({ kind: "evidence", task, session: makeSession({ has_result: true }), result: makeResult(), items: [] });
    expect(main).toContain('aria-label="근거 검토"');
    expect(side).toContain("결과에 반영할 내용");
  });
});

describe("이어가기 화면", () => {
  const context = makeContext();

  it("요청은 입력 위에, 없으면 상자가 없다", () => {
    const withBox = draw({ kind: "request", task, form, draft: "", context, carryFailed: false, noticeAcknowledged: true, guideAutoOpen: false }).main;
    expect(withBox).toContain("이전 작업에서 가져온 기준");
    expect(withBox.indexOf("이전 작업에서 가져온 기준")).toBeLessThan(withBox.indexOf("내 질문 · 의견"));
    expect(draw({ kind: "request", task, form, draft: "", context: null, carryFailed: false, noticeAcknowledged: true, guideAutoOpen: false }).main).not.toContain("가져온 기준");
  });

  it("미리보기를 못 받았으면 안내와 가져오지 않고 계속 버튼", () => {
    const model: ScreenModel = { kind: "request", task, form, draft: "수제 향초", context: null, carryFailed: true, noticeAcknowledged: true, guideAutoOpen: false };
    const main = draw(model).main;
    expect(main).toContain("이전 작업을 불러오지 못했어요. 가져오지 않고 계속할 수 있어요.");
    expect(main).toContain("가져오지 않고 계속");
    expect(draw({ kind: "request", task, form, draft: "", context: null, carryFailed: false, noticeAcknowledged: true, guideAutoOpen: false }).main).not.toContain("불러오지 못했어요");
  });

  it("외부 전송 안내를 확인하기 전에는 요청 전송이 막히고, 확인하면 열린다", () => {
    const send = (ack: boolean) => draw({ kind: "request", task, form, draft: "수제 향초", context: null, carryFailed: false, noticeAcknowledged: ack, guideAutoOpen: false }).main;
    expect(send(false)).toContain("외부 AI 서비스로 전송될 수 있어요");
    expect(send(false)).toContain("확인했어요");
    expect(send(false)).toMatch(/<button type="submit"[^>]*disabled=""[^>]*>코칭 시작/);
    expect(send(true)).not.toMatch(/<button type="submit"[^>]*disabled=""/);
  });

  it("보완 정보 저장은 항목별 비공개 변경을 함께 넘긴다", () => {
    const calls: unknown[][] = [];
    const spy = { ...NOOP_HANDLERS, saveSupplements: (...args: unknown[]) => calls.push(args) };
    const side = renderScreen({ kind: "result", task, session: makeSession({ has_result: true }), result: makeResult(), images: {} }, false, spy, [])
      .side as ReactElement<{ supplements: { onSave: (v: Record<string, string | null>, p: Record<string, boolean>) => void } }>;
    side.props.supplements.onSave({ price: "1" }, { price: true });
    expect(calls).toEqual([[{ price: "1" }, { price: true }]]);
  });

  it("체크 칸은 acknowledgeNotice로 이어진다", () => {
    const calls: [string, boolean][] = [];
    const spy = { ...NOOP_HANDLERS, acknowledgeNotice: (t: string, a: boolean) => calls.push([t, a]) };
    const element = renderScreen({ kind: "request", task, form, draft: "", context: null, carryFailed: false, noticeAcknowledged: false, guideAutoOpen: false }, false, spy, [])
      .main as ReactElement<{ onAcknowledge: (a: boolean) => void }>;
    element.props.onAcknowledge(true);
    expect(calls).toEqual([["product_planning", true]]);
  });

  it("미리보기를 불러오지 못하면 코칭 시작을 막는다", () => {
    const start = (carryFailed: boolean) => draw({ kind: "request", task, form, draft: "수제 향초", context: null, carryFailed, noticeAcknowledged: true, guideAutoOpen: false }).main.match(/<button[^>]*>코칭 시작<\/button>/)?.[0] ?? "";
    expect(start(true)).toContain('disabled=""');
    expect(start(false)).not.toContain("disabled");
  });

  it("코칭 시작은 고른 모드로 pickMode에 이어진다", () => {
    const calls: [string, string][] = [];
    const spy = { ...NOOP_HANDLERS, pickMode: (t: string, m: string) => calls.push([t, m]) };
    const element = renderScreen({ kind: "request", task, form, draft: "x", context: null, carryFailed: false, noticeAcknowledged: true, guideAutoOpen: false }, false, spy, [])
      .main as ReactElement<{ onStart: (m: string) => void }>;
    element.props.onStart("precise");
    expect(calls).toEqual([["product_planning", "precise"]]);
  });

  it("제외 버튼은 요청은 dropCarry, 확인은 clearContext로 이어진다", () => {
    const calls: string[] = [];
    const spy = { ...NOOP_HANDLERS, dropCarry: (t: string) => calls.push(`drop:${t}`), clearContext: () => calls.push("clear") };
    (renderScreen({ kind: "request", task, form, draft: "", context, carryFailed: false, noticeAcknowledged: true, guideAutoOpen: false }, false, spy, []).main as ReactElement<{ onExcludeContext: () => void }>).props.onExcludeContext();
    const confirm = renderScreen({ kind: "confirm", task, session: makeSession({ context }) }, false, spy, []).main as ReactElement<{ onClearContext: () => void }>;
    expect(confirm.props.onClearContext).toBe(spy.clearContext);
    confirm.props.onClearContext();
    expect(calls).toEqual(["drop:product_planning", "clear"]);
  });

  it("가져온 작업에 새 버전이 있으면(context_outdated) 결과 화면 옆 패널도 안내한다", () => {
    const note = "가져온 작업에 새 버전이 있어요";
    const done = { kind: "result" as const, task, result: makeResult(), images: {} };
    const outdated = makeSession({ has_result: true, next_question: null, context, context_outdated: true });
    expect(draw({ ...done, session: outdated }).side).toContain(note);
    expect(draw({ ...done, session: makeSession({ has_result: true, next_question: null, context }) }).side).not.toContain(note);
  });

  it("답변 확인은 session.context가 있을 때만 기준 상자 위에 상자", () => {
    const main = draw({ kind: "confirm", task, session: makeSession({ context }) }).main;
    expect(main).toContain("이전 작업에서 가져온 기준");
    expect(draw({ kind: "confirm", task, session: makeSession() }).main).not.toContain("가져온 기준");
  });

  it("가져온 작업에 새 버전이 있으면(context_outdated) 답변 확인이 안내한다", () => {
    const note = "가져온 작업에 새 버전이 있어요";
    expect(draw({ kind: "confirm", task, session: makeSession({ context, context_outdated: true }) }).main).toContain(note);
    expect(draw({ kind: "confirm", task, session: makeSession({ context }) }).main).not.toContain(note);
  });

  it("마무리한 작업은 내 작업과 결과물 제목 줄에 '마무리'가 붙는다", () => {
    const saved = { version: 1, created_at: "2026-10-16T10:00:00Z", reason: "first" as const, saved: true };
    const finished = makeSessionSummary({ finished: true, saved_versions: [saved] });
    expect(draw({ kind: "work", sessions: [finished] }).main).toContain("마무리</span>");
    expect(draw({ kind: "work", sessions: [makeSessionSummary()] }).main).not.toContain("마무리</span>");
    expect(draw({ kind: "documents", sessions: [finished] }).main).toContain("마무리</span>");
    expect(draw({ kind: "documents", sessions: [makeSessionSummary({ saved_versions: [saved] })] }).main).not.toContain("마무리</span>");
  });

  describe("세 갈래·과제 고르기·보완 메뉴 연결", () => {
    type Props = Record<string, (...args: unknown[]) => void> & { from: unknown };
    const spyOn = () => {
      const names = Object.keys(NOOP_HANDLERS) as (keyof typeof NOOP_HANDLERS)[];
      return Object.fromEntries(names.map((name) => [name, vi.fn()])) as unknown as Record<keyof typeof NOOP_HANDLERS, ReturnType<typeof vi.fn>> & typeof NOOP_HANDLERS;
    };
    const propsOf = (element: unknown) => (element as ReactElement<Props>).props;

    it("결과 화면의 마무리·다른 과제(저장 뒤)는 보고 있는 버전에서 이어 가고, 보완은 입구 버튼이 연다", () => {
      const on = spyOn();
      const result = makeResult({ version: { version: 3, created_at: "2026-10-16T09:00:00Z", reason: "first", saved: true } });
      const { side } = renderScreen({ kind: "result", task, session: makeSession({ has_result: true }), result, images: {} }, false, on, []);
      const steps = propsOf(propsOf(side).next);
      steps.onAct("other");
      expect(on.openNext).toHaveBeenCalledWith(3);
      propsOf(side).onRefine();
      expect(on.openRefine).toHaveBeenCalled();
      steps.onAct("finish");
      expect(on.finish).toHaveBeenCalled();
    });

    it("저장 완료 화면의 다른 과제는 최신이 아니라 저장한 그 버전에서 이어 간다", () => {
      const on = spyOn();
      const version = makeVersionView({ version: { version: 2, created_at: "2026-10-16T09:00:00Z", reason: "first", saved: true }, latest: false });
      const { main } = renderScreen({ kind: "saved", task, session: makeSession({ has_result: true }), version, images: {} }, false, on, []);
      propsOf(propsOf(main).steps).onAct("other");
      expect(on.openNext).toHaveBeenCalledWith(2);
    });

    it("과제 고르기는 지금 세션·버전을 출처로 두고 고른 행을 알린다", () => {
      const on = spyOn();
      const items = [{ task_type: "branding", title: "브랜딩", description: "이름", carried_count: 4, started_session_id: null }];
      const { main } = renderScreen({ kind: "next", task, session: makeSession({ session_id: "sess_9" }), version: 2, items }, false, on, []);
      const props = propsOf(main);
      expect(props.from).toEqual({ sessionId: "sess_9", version: 2 });
      expect(props.rows).toHaveLength(1);
      const row = (props.rows as unknown as unknown[])[0];
      props.onPick(row, props.from);
      expect(on.pickNext).toHaveBeenCalledWith(expect.objectContaining({ taskType: "branding" }), { sessionId: "sess_9", version: 2 });
    });

    it("보완 메뉴는 입력을 draftKey 초안에 묶고 요청·다른 방법을 알린다", () => {
      const on = spyOn();
      const model: ScreenModel = { kind: "refine", task, session: makeSession({ has_result: true, can_generate: true }), result: makeResult(), draft: "", draftKey: "refine:sess_1" };
      const props = propsOf(renderScreen(model, false, on, []).main);
      props.onTextChange("x");
      expect(on.changeInput).toHaveBeenCalledWith("refine:sess_1", "x");
      props.onRefine("고쳐 줘", null);
      expect(on.refineRequest).toHaveBeenCalledWith("고쳐 줘", null);
      props.onItem("deepen");
      expect(on.deepen).toHaveBeenCalled();
      props.onItem("regenerate");
      expect(on.generate).toHaveBeenCalled();
    });
  });
});
