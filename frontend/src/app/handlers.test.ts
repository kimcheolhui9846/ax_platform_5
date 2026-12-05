import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../api/coaching", () => ({
  clearContext: vi.fn(),
  createSession: vi.fn(),
  submitAnswer: vi.fn(),
  reviseAnswer: vi.fn(),
  generateResult: vi.fn(),
  continueSession: vi.fn(),
  showOriginalQuestion: vi.fn(),
  saveVersion: vi.fn(),
  deleteSession: vi.fn(),
  renameSession: vi.fn(),
  unsaveVersion: vi.fn(),
  saveSupplements: vi.fn(),
  editResultSection: vi.fn(),
  applyEvidence: vi.fn(),
  finishSession: vi.fn(),
  deepenSession: vi.fn(),
  refineResult: vi.fn(),
  listNextTasks: vi.fn(),
  requestImage: vi.fn(),
  insertMedia: vi.fn(),
}));

import { applyEvidence, insertMedia, requestImage, deepenSession, finishSession, refineResult, clearContext, continueSession, createSession, deleteSession, editResultSection, generateResult, reviseAnswer, saveSupplements, saveVersion, showOriginalQuestion, submitAnswer, unsaveVersion, renameSession } from "../api/coaching";
import { EVIDENCE_APPLIED_NOTICE } from "../lib/evidence";
import { IMAGE_INSERTED_NOTICE } from "../lib/media";
import { refineDraftKey } from "../lib/drafts";
import { FINISHED_NOTICE } from "../lib/nextSteps";
import { HOME, carryScreenOf } from "../lib/routes";
import { documentContent } from "../lib/document";
import type { DocumentFile } from "../lib/document";
import { makeQuestion, makeResult, makeSession, makeSessionSummary, makeTask, makeVersionView } from "../testing/factories";
import { EXPORTED_NOTICE, EXPORT_BUSY_NOTICE, EXPORT_FAILED_NOTICE } from "../lib/documentFormats";
import type { DocumentFormat } from "../lib/documentFormats";
import { CONTEXT_CLEARED_NOTICE, NOTHING_LEFT_NOTICE, SECTION_EDITED_NOTICE, SESSION_DELETED_NOTICE, SESSION_RENAMED_NOTICE, VERSION_UNSAVED_NOTICE, SUPPLEMENTS_APPLIED_NOTICE, SUPPLEMENTS_SAVED_NOTICE, makeHandlers, routeAfterSession } from "./handlers";
import type { Call, Runner } from "./requests";
import { criteriaRows } from "../lib/criteria";
import { initialState, reducer } from "./state";
import type { Action, AppState } from "./state";

beforeEach(() => vi.clearAllMocks());

function setup(patch: Partial<AppState> = {}, fail = false) {
  const calls: Call<unknown>[] = [];
  const actions: Action[] = [];
  const saved: [string, string][] = [];
  const seen: string[] = [];
  const exported: [DocumentFile, DocumentFormat][] = [];
  const run: Runner = async <T>(call: Call<T>) => {
    calls.push(call as unknown as Call<unknown>);
  };
  const on = makeHandlers({
    state: { ...initialState(HOME), ...patch },
    carryScreen: carryScreenOf(patch.route ?? HOME),
    run,
    dispatch: (action) => actions.push(action),
    saveDraft: (task, text) => saved.push([task, text]),
    markGuideSeen: (task) => seen.push(task),
    exportDocument: async (file, format) => {
      if (fail) throw new Error("x");
      exported.push([file, format]);
    },
  });
  return { on, calls, actions, saved, exported, seen };
}

const session = makeSession({ session_id: "sess_1", next_question: makeQuestion({ question_id: "q_1" }) });

it("문구 수정 알림 문구", () => {
  expect(SECTION_EDITED_NOTICE).toBe("문구를 반영했어요. 다른 기준과 검토 기록은 그대로예요.");
});

it("guideClosed는 본 기록을 남기고 guideClosed 액션을 보낸다", () => {
  const { on, actions, seen } = setup();
  on.guideClosed("ir_pitch");
  expect(seen).toEqual(["ir_pitch"]);
  expect(actions).toEqual([{ type: "guideClosed", task: "ir_pitch" }]);
});

describe("routeAfterSession", () => {
  it("걸린 질문이 있으면 질문, 없으면 답변 확인", () => {
    expect(routeAfterSession(session)).toEqual({ name: "question", sessionId: "sess_1" });
    expect(routeAfterSession(makeSession({ next_question: null }))).toEqual({ name: "confirm", sessionId: "sess_1" });
  });
});

describe("makeHandlers — 이동", () => {
  it("과제 화면 이동", () => {
    const { on, actions } = setup();
    on.start("branding");
    on.guide();
    on.goHome();
    on.navigate("home");
    on.retry();
    expect(actions).toEqual([
      { type: "navigated", route: { name: "request", task: "branding", from: null } },
      { type: "navigated", route: { name: "guide" } },
      { type: "navigated", route: HOME },
      { type: "navigated", route: HOME },
      { type: "retried" },
    ]);
  });

  it("세션 화면 이동", () => {
    const { on, actions } = setup({ session });
    on.edit("q_0");
    on.earlyDraft();
    on.backToQuestions();
    on.showResult();
    on.confirm();
    expect(actions.map((a) => (a.type === "navigated" ? a.route : a))).toEqual([
      { name: "revise", sessionId: "sess_1", questionId: "q_0" },
      { name: "confirm", sessionId: "sess_1" },
      { name: "question", sessionId: "sess_1" },
      { name: "result", sessionId: "sess_1" },
      { name: "confirm", sessionId: "sess_1" },
    ]);
  });

  it("쓰다 만 요청 글은 상태와 저장소에 함께 둔다", () => {
    const { on, actions, saved } = setup();
    on.changeDraft("branding", "한글 파우치");
    expect(actions).toEqual([{ type: "draftChanged", key: "branding", text: "한글 파우치" }]);
    expect(saved).toEqual([["branding", "한글 파우치"]]);
  });

  it("입력 초안은 상태에만 둔다(저장소에는 App이 상태를 따라 쓴다)", () => {
    const { on, actions, saved } = setup();
    on.changeInput("input:answer:sess_1:q_1", "쓰던 답");
    expect(actions).toEqual([{ type: "draftChanged", key: "input:answer:sess_1:q_1", text: "쓰던 답" }]);
    expect(saved).toEqual([]);
  });

  it("답이 성공하면(직접·고르기·건너뛰기·다른 예시) 그 질문의 초안을 비우고, 답 고치기는 고치기 초안을 비운다", async () => {
    const { on, calls } = setup({ session });
    on.answer({ answer_type: "free_text", value: "내 답" });
    on.answer({ answer_type: "skip" });
    on.answer({ answer_type: "option", option_ids: ["o1"] });
    on.answer({ answer_type: "easier" });
    on.revise("q_0", { answer_type: "free_text", value: "고친 답" });
    const done = makeSession({ next_question: null });
    expect(calls[0].done(done, 1)).toMatchObject({ type: "sessionLoaded", clearedDraft: "input:answer:sess_1:q_1" });
    for (const index of [1, 2, 3]) {
      expect(calls[index].done(done, 1)).toMatchObject({ type: "sessionLoaded", clearedDraft: "input:answer:sess_1:q_1" });
    }
    expect(calls[4].done(done, 1)).toMatchObject({ type: "sessionLoaded", clearedDraft: "input:revise:sess_1:q_0" });
  });

  it("세션이 없으면 세션 동작은 아무것도 하지 않는다", () => {
    const { on, calls, actions } = setup();
    on.answer({ answer_type: "skip" });
    on.generate();
    on.earlyDraft();
    expect([calls, actions]).toEqual([[], []]);
  });
});

describe("makeHandlers — 요청", () => {
  it("고지 확인 여부를 그대로 서버에 보낸다(판정은 서버가 한다)", async () => {
    const { on, calls } = setup({ drafts: { branding: "글" }, notices: { branding: false, marketing: true } });
    on.pickMode("branding", "quick");
    on.pickMode("marketing", "quick");
    on.pickMode("product_planning", "quick");
    for (const call of calls) await call.request();
    expect(createSession).toHaveBeenNthCalledWith(1, "branding", "글", "quick", null, false);
    expect(createSession).toHaveBeenNthCalledWith(2, "marketing", "", "quick", null, true);
    expect(createSession).toHaveBeenNthCalledWith(3, "product_planning", "", "quick", null, false);
  });

  it("acknowledgeNotice는 noticeChanged를 보낸다", () => {
    const { on, actions } = setup();
    on.acknowledgeNotice("branding", true);
    expect(actions).toEqual([{ type: "noticeChanged", task: "branding", acknowledged: true }]);
  });

  it("모드를 고르면 쓰다 만 요청 글로 세션을 만들고 첫 질문으로 간다", async () => {
    const { on, calls } = setup({ drafts: { branding: "한글 파우치" }, notices: { branding: true } });
    on.pickMode("branding", "precise");
    await calls[0].request();
    expect(createSession).toHaveBeenCalledWith("branding", "한글 파우치", "precise", null, true);
    expect(calls[0].done(session, 3)).toEqual({
      type: "sessionLoaded",
      seq: 3,
      session,
      next: { name: "question", sessionId: "sess_1" },
      noticeConsumed: "branding",
      notice: null,
    });
  });

  it("다른 예시 보기도 비공개 체크를 싣는다", async () => {
    const { on, calls } = setup({ session });
    on.example("easier", true);
    on.example("easier", false);
    for (const call of calls) await call.request();
    expect(submitAnswer).toHaveBeenNthCalledWith(1, "sess_1", "q_1", { answer_type: "easier", private: true });
    expect(submitAnswer).toHaveBeenNthCalledWith(2, "sess_1", "q_1", { answer_type: "easier", private: false });
  });

  it("답변 확인에서 한 답을 고치면 확인 화면으로 돌아와 고친 값만 바뀌고 다른 답은 그대로다(12.05 답 2)", () => {
    const row = (field: string, value: string) => ({ ...makeSession().summary[0], field, label: field, value });
    const before = makeSession({ next_question: null, status: "confirming", summary: [row("customer", "30대"), row("problem", "시간 부족")] });
    const after = makeSession({ next_question: null, status: "confirming", summary: [row("customer", "40대 부모"), row("problem", "시간 부족")] });
    const confirm = { name: "confirm" as const, sessionId: "sess_1" };
    const { on, calls } = setup({ session: before });
    on.revise("customer", { answer_type: "free_text", value: "40대 부모" });
    const action = calls[0].done(after, 1);
    expect(action).toMatchObject({ type: "sessionLoaded", next: confirm });
    const state = reducer({ ...initialState({ name: "revise", sessionId: "sess_1", questionId: "customer" }), session: before, inflight: { seq: 1, load: null, generating: null, startedAt: 0 } }, action);
    expect(state.route).toEqual(confirm);
    expect(criteriaRows(state.session!.summary, state.session!.unknowns).map((r) => [r.field, r.value])).toEqual([["customer", "40대 부모"], ["problem", "시간 부족"]]);
  });

  it("답하기·다른 예시·원래 예시·고치기는 바뀐 세션의 다음 화면으로 간다", async () => {
    const { on, calls } = setup({ session });
    on.answer({ answer_type: "option", option_ids: ["o1"] });
    on.example("easier", false);
    on.example("original", false);
    on.revise("q_0", { answer_type: "free_text", value: "부모" });
    for (const call of calls) await call.request();

    expect(submitAnswer).toHaveBeenNthCalledWith(1, "sess_1", "q_1", { answer_type: "option", option_ids: ["o1"] });
    expect(submitAnswer).toHaveBeenNthCalledWith(2, "sess_1", "q_1", { answer_type: "easier", private: false });
    expect(showOriginalQuestion).toHaveBeenCalledWith("sess_1");
    expect(reviseAnswer).toHaveBeenCalledWith("sess_1", "q_0", { answer_type: "free_text", value: "부모" });

    const done = makeSession({ next_question: null });
    for (const call of calls) {
      expect(call.done(done, 1)).toMatchObject({ type: "sessionLoaded", next: { name: "confirm", sessionId: "sess_1" } });
      expect(call.load).toBeNull();
      expect(call.generating).toBeNull();
      expect(call.failedRoute).toBeNull();
      expect(call.outdatesSessionOnFail).toBe(false);
    }
  });

  it("초안 만들기는 결과 화면으로 가고, 성공이든 실패든 세션을 다시 받는다", async () => {
    const { on, calls } = setup({ session });
    on.generate();
    await calls[0].request();
    expect(generateResult).toHaveBeenCalledWith("sess_1");
    expect(calls[0].generating).toBe("generate");
    expect(calls[0].failedRoute).toEqual({ name: "failed", sessionId: "sess_1" });
    expect(calls[0].outdatesSessionOnFail).toBe(true);
    expect(calls[0].done(makeResult(), 5)).toEqual({
      type: "resultLoaded",
      seq: 5,
      result: makeResult(),
      next: { name: "result", sessionId: "sess_1" },
      outdatesSession: true,
      notice: null,
    });
  });

  it("질문 이어 가기는 남은 질문이 있으면 질문으로, 없으면 알림만", async () => {
    const { on, calls } = setup({ session });
    on.continueQuestions();
    await calls[0].request();
    expect(continueSession).toHaveBeenCalledWith("sess_1");
    expect(calls[0].done(session, 1)).toEqual({
      type: "sessionLoaded",
      seq: 1,
      session,
      next: { name: "question", sessionId: "sess_1" },
      noticeConsumed: null,
      notice: null,
    });
    const nothing = makeSession({ next_question: null });
    expect(calls[0].done(nothing, 2)).toEqual({ type: "sessionLoaded", seq: 2, session: nothing, next: null, noticeConsumed: null, notice: NOTHING_LEFT_NOTICE });
  });

  it("왼쪽 메뉴의 재고는 재고 탭 첫 화면을 연다", () => {
    const { on, actions } = setup();
    on.navigate("inventory");
    expect(actions).toEqual([{ type: "navigated", route: { name: "inventory", tab: "stock" } }]);
  });

  it("왼쪽 메뉴는 홈·내 작업·결과물을 연다", () => {
    const { on, actions } = setup();
    on.navigate("home");
    on.navigate("work");
    on.navigate("documents");
    expect(actions.map((a) => (a.type === "navigated" ? a.route : a))).toEqual([HOME, { name: "work" }, { name: "documents" }]);
  });

  it("이어하기는 세션의 진행 단계로, 버전 열기는 버전 보기로 간다", () => {
    const { on, actions } = setup();
    on.resume(makeSessionSummary({ has_question: false, has_result: true }));
    on.openVersion("sess_9", 3);
    expect(actions.map((a) => (a.type === "navigated" ? a.route : a))).toEqual([
      { name: "result", sessionId: "sess_1" },
      { name: "version", sessionId: "sess_9", version: 3 },
    ]);
  });

  it("현재 버전 저장은 지금 결과의 버전을 저장하고 저장 완료로 간다", async () => {
    const result = makeResult({ version: { version: 2, created_at: "2026-10-16T10:00:00Z", reason: "regenerate", saved: false } });
    const { on, calls } = setup({ session, result });
    on.saveVersion();
    await calls[0].request();
    expect(saveVersion).toHaveBeenCalledWith("sess_1", 2);
    const view = makeVersionView();
    expect(calls[0].done(view, 4)).toEqual({ type: "versionSaved", seq: 4, version: view, next: { name: "saved", sessionId: "sess_1", version: 2 } });
    expect(calls[0].load).toBeNull();
  });

  it("작업 삭제·이름 바꾸기·결과 보관함에서 빼기는 각각 맞는 요청을 보내고 상태 액션으로 답한다", async () => {
    const { on, calls } = setup();
    on.deleteSession("sess_9");
    on.renameSession("sess_9", "새 이름");
    on.unsaveVersion("sess_9", 2);
    expect(calls).toHaveLength(3);
    for (const call of calls) await call.request();
    expect(deleteSession).toHaveBeenCalledWith("sess_9");
    expect(renameSession).toHaveBeenCalledWith("sess_9", "새 이름");
    expect(unsaveVersion).toHaveBeenCalledWith("sess_9", 2);
    expect(calls[0].done(undefined, 5)).toEqual({ type: "sessionDeleted", seq: 5, sessionId: "sess_9", notice: SESSION_DELETED_NOTICE });
    const summary = makeSessionSummary({ name: "새 이름" });
    expect(calls[1].done(summary, 6)).toEqual({ type: "summaryChanged", seq: 6, summary, notice: SESSION_RENAMED_NOTICE });
    expect(calls[2].done(summary, 7)).toEqual({ type: "summaryChanged", seq: 7, summary, notice: VERSION_UNSAVED_NOTICE });
    expect(SESSION_DELETED_NOTICE).toBe("작업을 삭제했어요.");
    expect(SESSION_RENAMED_NOTICE).toBe("작업 이름을 바꿨어요.");
    expect(VERSION_UNSAVED_NOTICE).toBe("결과 보관함에서 뺐어요. 작업에서 다시 저장할 수 있어요.");
    expect(calls.every((call) => call.load === null && call.generating === null)).toBe(true);
  });

  it("결과가 없으면 저장하지 않는다", () => {
    const { on, calls } = setup({ session });
    on.saveVersion();
    expect(calls).toEqual([]);
  });

  const file = { basename: "AX_product_planning_V1", content: { ...documentContent(makeTask(), makeResult(), false, {}), request: "r" } };
  const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

  it("문서 내려받기는 고른 형식으로 내보내고 형식에 맞게 알린다", async () => {
    const { on, exported, actions } = setup();
    on.download(file, "docx");
    on.download(file, "pdf");
    await settle();
    expect(exported).toEqual([[file, "docx"], [file, "pdf"]]);
    expect(actions).toEqual([
      { type: "exportStarted" },
      { type: "exportStarted" },
      { type: "exportFinished", message: EXPORTED_NOTICE.docx },
      { type: "exportFinished", message: EXPORTED_NOTICE.pdf },
    ]);
  });

  it("문서를 만들지 못하면 형식에 맞게 경고한다", async () => {
    const { on, actions } = setup({}, true);
    on.download(file, "docx");
    on.download(file, "pdf");
    await settle();
    expect(actions).toEqual([
      { type: "exportStarted" },
      { type: "exportStarted" },
      { type: "exportFinished", message: EXPORT_FAILED_NOTICE.docx },
      { type: "exportFinished", message: EXPORT_FAILED_NOTICE.pdf },
    ]);
  });

  it("만드는 중에 다시 누르면 또 만들지 않고 경고한다", async () => {
    const { on, exported, actions } = setup({ exporting: true });
    on.download(file, "docx");
    await settle();
    expect(exported).toEqual([]);
    expect(actions).toEqual([{ type: "noticed", message: EXPORT_BUSY_NOTICE }]);
  });
});

describe("makeHandlers — 보완·문구 수정", () => {
  it("미확인 정보를 저장하면 지금 화면에 머물며 반영을 안내한다", async () => {
    const { on, calls } = setup({ session });
    on.saveSupplements({ material: "면", size: null }, { sale_price: true });
    await calls[0].request();
    expect(saveSupplements).toHaveBeenCalledWith("sess_1", { material: "면", size: null }, { sale_price: true });
    const next = makeSession({ session_id: "sess_1" });
    expect(calls[0].done(next, 7)).toEqual({ type: "sessionLoaded", seq: 7, session: next, next: null, noticeConsumed: null, notice: SUPPLEMENTS_SAVED_NOTICE });
  });

  it("초안에 반영은 생성이고, 결과 화면에서 반영했다고 알린다", async () => {
    const { on, calls } = setup({ session });
    on.applySupplements();
    await calls[0].request();
    expect(generateResult).toHaveBeenCalledWith("sess_1");
    const result = makeResult();
    expect(calls[0].done(result, 3)).toEqual({
      type: "resultLoaded",
      seq: 3,
      result,
      next: { name: "result", sessionId: "sess_1" },
      outdatesSession: true,
      notice: SUPPLEMENTS_APPLIED_NOTICE,
    });
    expect(calls[0].generating).toBe("generate");
    expect(calls[0].failedRoute).toEqual({ name: "failed", sessionId: "sess_1" });
    expect(calls[0].outdatesSessionOnFail).toBe(true);
  });

  it("문구 수정하기는 그 섹션의 수정 화면으로, 반영하면 결과로 돌아와 알린다", async () => {
    const { on, calls, actions } = setup({ session, result: makeResult() });
    on.editSection(1);
    expect(actions).toEqual([{ type: "navigated", route: { name: "edit", sessionId: "sess_1", order: 1 } }]);
    on.submitEdit(1, "고친 문구");
    await calls[0].request();
    expect(editResultSection).toHaveBeenCalledWith("sess_1", 1, "고친 문구");
    const result = makeResult();
    expect(calls[0].done(result, 4)).toEqual({
      type: "resultLoaded",
      seq: 4,
      result,
      next: { name: "result", sessionId: "sess_1" },
      outdatesSession: false,
      notice: SECTION_EDITED_NOTICE,
      clearedDraft: "input:section:sess_1:v1:1", // 결과 버전 1의 섹션 1
    });
  });

  it("세션이 없으면 아무것도 하지 않는다", () => {
    const { on, calls, actions } = setup();
    on.saveSupplements({}, {});
    on.applySupplements();
    on.editSection(1);
    on.submitEdit(1, "x");
    expect([calls, actions]).toEqual([[], []]);
  });
});

describe("makeHandlers — 근거 검토", () => {
  it("근거 검토 화면으로 간다", () => {
    const { on, actions } = setup({ session });
    on.reviewEvidence();
    expect(actions).toEqual([{ type: "navigated", route: { name: "evidence", sessionId: "sess_1" } }]);
  });

  it("근거를 반영하면 세션은 그대로 두고 결과 화면으로 알림과 함께 간다", async () => {
    const { on, calls } = setup({ session });
    on.applyEvidence("zip");
    await calls[0].request();
    expect(applyEvidence).toHaveBeenCalledWith("sess_1", "zip");
    const result = makeResult();
    expect(calls[0].done(result, 3)).toEqual({
      type: "resultLoaded",
      seq: 3,
      result,
      next: { name: "result", sessionId: "sess_1" },
      outdatesSession: false,
      notice: EVIDENCE_APPLIED_NOTICE,
    });
    expect(calls[0].load).toBeNull();
    expect(calls[0].generating).toBeNull();
    expect(calls[0].failedRoute).toBeNull();
    expect(calls[0].outdatesSessionOnFail).toBe(false);
  });

  it("근거 반영 전 보기는 근거 버전의 바로 앞 버전을 연다", () => {
    const evidenceVersion = makeResult({ version: { version: 3, created_at: "2026-10-16T10:00:00Z", reason: "evidence", saved: false } });
    const { on, actions } = setup({ session, result: evidenceVersion });
    on.openBeforeEvidence();
    expect(actions).toEqual([{ type: "navigated", route: { name: "version", sessionId: "sess_1", version: 2 } }]);

    const plain = setup({ session, result: makeResult() });
    plain.on.openBeforeEvidence();
    expect(plain.actions).toEqual([]);
  });

  it("세션이 없으면 아무것도 하지 않는다", () => {
    const { on, calls, actions } = setup();
    on.reviewEvidence();
    on.applyEvidence("zip");
    on.openBeforeEvidence();
    expect(calls).toEqual([]);
    expect(actions).toEqual([]);
  });
});

describe("makeHandlers — 이어가기", () => {
  const from = { sessionId: "s1", version: 2 };

  it("dropCarry는 지금 주소를 출처 없이 연다", () => {
    const here = setup({ route: { name: "request", task: "branding", from } });
    here.on.dropCarry("branding");
    expect(here.actions).toEqual([{ type: "navigated", route: { name: "request", task: "branding", from: null } }]);
    const other = setup({ route: { name: "request", task: "branding", from } });
    other.on.dropCarry("marketing_content");
    expect(other.actions).toEqual([]);
  });

  it("코칭 시작(모드 선택)이 출처를 잇는다", async () => {
    const { on, calls } = setup({ route: { name: "request", task: "branding", from }, drafts: { branding: "글" }, notices: { branding: true } });
    on.pickMode("branding", "quick");
    await calls[0].request();
    expect(createSession).toHaveBeenCalledWith("branding", "글", "quick", from, true);
  });

  it("clearContext는 가져온 내용을 빼고 세션을 갱신한다", async () => {
    const { on, calls } = setup({ session });
    on.clearContext();
    await calls[0].request();
    expect(clearContext).toHaveBeenCalledWith("sess_1");
    expect(calls[0].done(session, 4)).toEqual({ type: "sessionLoaded", seq: 4, session, next: { name: "question", sessionId: "sess_1" }, noticeConsumed: null, notice: CONTEXT_CLEARED_NOTICE });
    expect(CONTEXT_CLEARED_NOTICE).toBe("가져온 내용을 뺐어요.");
  });

  it("clearContext 응답에 걸린 질문이 없으면 지금 화면에 머문다", () => {
    const { on, calls } = setup({ session });
    on.clearContext();
    const done = makeSession({ session_id: "sess_1", next_question: null });
    expect(calls[0].done(done, 5)).toEqual({ type: "sessionLoaded", seq: 5, session: done, next: null, noticeConsumed: null, notice: CONTEXT_CLEARED_NOTICE });
  });
});

describe("makeHandlers — 과제 단위 흐름", () => {
  const done = makeSession({ session_id: "sess_1", next_question: null, has_result: true });
  const result = makeResult({ session_id: "sess_1" }); // version.version = 1

  it("마무리하면 결과물로 간다", async () => {
    const { on, calls } = setup({ session: done, result });
    on.finish();
    await calls[0].request();
    expect(finishSession).toHaveBeenCalledWith("sess_1");
    expect(calls[0].done(done, 1)).toEqual({ type: "sessionFinished", seq: 1, session: done, notice: FINISHED_NOTICE });
  });

  it("보완 메뉴·과제 고르기 주소로 간다", () => {
    const { on, actions } = setup({ session: done, result });
    on.openRefine();
    on.openNext(1);
    expect(actions).toEqual([
      { type: "navigated", route: { name: "refine", sessionId: "sess_1" } },
      { type: "navigated", route: { name: "next", sessionId: "sess_1", version: 1 } },
    ]);
  });

  it("고쳐 달라고 말하기는 생성처럼 돌고 그 초안을 지운다", async () => {
    const { on, calls } = setup({ session: done, result });
    on.refineRequest("더 짧게", 2);
    await calls[0].request();
    expect(refineResult).toHaveBeenCalledWith("sess_1", "더 짧게", 2);
    expect(calls[0]).toMatchObject({ generating: "refine", failedRoute: { name: "refine", sessionId: "sess_1" }, outdatesSessionOnFail: true });
    expect(calls[0].done(result, 3)).toEqual({
      type: "resultLoaded", seq: 3, result, next: { name: "result", sessionId: "sess_1" }, outdatesSession: true, notice: null,
      clearedDraft: refineDraftKey("sess_1", 1),
    });
  });

  it("질문 더 받기: 질문이 생기면 질문으로, 없으면 알린다", async () => {
    const { on, calls } = setup({ session: done, result });
    on.deepen();
    await calls[0].request();
    expect(deepenSession).toHaveBeenCalledWith("sess_1");
    expect(calls[0].done(session, 1)).toMatchObject({ type: "sessionLoaded", next: { name: "question", sessionId: "sess_1" }, notice: null });
    expect(calls[0].done(done, 2)).toMatchObject({ type: "sessionLoaded", next: null, notice: NOTHING_LEFT_NOTICE });
  });

  it("과제 고르기: 새 과제는 이어가기 요청 화면, 이미 한 과제는 그 작업", () => {
    const { on, actions } = setup({ session: done, result });
    const from = { sessionId: "sess_1", version: 1 };
    on.pickNext({ taskType: "branding", title: "", description: "", carried: "", started: false, startedSessionId: null, actionLabel: "", actionName: "" }, from);
    on.pickNext({ taskType: "ir_pitch", title: "", description: "", carried: "", started: true, startedSessionId: "sess_9", actionLabel: "", actionName: "" }, from);
    expect(actions).toEqual([
      { type: "navigated", route: { name: "request", task: "branding", from } },
      { type: "navigated", route: { name: "question", sessionId: "sess_9" } },
    ]);
  });
});

describe("makeHandlers — 이미지 만들기", () => {
  const session = makeSession({ session_id: "sess_1" });
  const job = { id: "media_1", kind: "image" as const, status: "queued" as const, version: 2, section_order: null, created_at: "2026-12-02T05:00:00Z", started_at: null, finished_at: null, asset_id: null, error: null, inserted_version: null };

  it("지금 보는 버전으로 요청하고 받은 작업을 목록에 넣는 액션이 된다", async () => {
    const result = makeResult({ version: { version: 2, created_at: "2026-12-02T05:00:00Z", reason: "first", saved: false } });
    const { on, calls } = setup({ session, result });
    on.requestImage();
    await calls[0].request();
    expect(requestImage).toHaveBeenCalledWith("sess_1", 2);
    expect(calls[0].done(job, 4)).toEqual({ type: "mediaRequested", seq: 4, sessionId: "sess_1", job });
    expect(calls[0].generating).toBeNull();
    expect(calls[0].failedRoute).toBeNull();
  });

  it("결과에 넣으면 세션은 그대로 두고 결과를 바꾸는 액션이 된다", async () => {
    const { on, calls } = setup({ session });
    on.insertImage("media_1");
    await calls[0].request();
    expect(insertMedia).toHaveBeenCalledWith("sess_1", "media_1");
    const result = makeResult();
    expect(calls[0].done(result, 5)).toEqual({ type: "imageInserted", seq: 5, jobId: "media_1", result, notice: IMAGE_INSERTED_NOTICE });
  });

  it("세션이나 결과가 없으면 아무것도 하지 않는다", () => {
    const { on, calls } = setup();
    on.requestImage();
    on.insertImage("media_1");
    expect(calls).toEqual([]);
    const noResult = setup({ session });
    noResult.on.requestImage();
    expect(noResult.calls).toEqual([]);
  });
});
