import { describe, expect, it } from "vitest";

import { HOME } from "../lib/routes";
import type { Route } from "../lib/routes";
import type { EvidenceItem, MediaJob, MediaJobsView } from "../api/types";
import { makeContext, makeForm, makeResult, makeSession, makeSessionSummary, makeTask, makeVersionView } from "../testing/factories";
import { initialState, isBusy, reducer } from "./state";
import type { AppState } from "./state";

const question: Route = { name: "question", sessionId: "sess_1" };
const confirm: Route = { name: "confirm", sessionId: "sess_1" };
const result: Route = { name: "result", sessionId: "sess_1" };

function waiting(state: AppState, seq: number, load: string | null = null): AppState {
  return reducer(state, { type: "requested", seq, load, generating: null, startedAt: 0 });
}

it("requested가 generating을 inflight에 남긴다", () => {
  const state = reducer(initialState(HOME), { type: "requested", seq: 1, load: null, generating: "generate", startedAt: 0 });
  expect(state.inflight?.generating).toBe("generate");
  expect(state.inflight?.startedAt).toBe(0);
});

describe("생성 요청 기록", () => {
  const generating = () => reducer(initialState(confirm), { type: "requested", seq: 1, load: null, generating: "generate", startedAt: 0 });

  it("응답이 오면 성공이든 실패든 inflight가 비워진다", () => {
    const done = reducer(generating(), { type: "resultLoaded", seq: 1, result: makeResult(), next: result, outdatesSession: true, notice: null });
    expect(done.inflight).toBeNull();
    const failed = reducer(generating(), { type: "failed", seq: 1, message: "x", outdatesSession: true, next: null });
    expect(failed.inflight).toBeNull();
  });

  it("다른 세션으로 옮기면 비워진다", () => {
    const moved = reducer(generating(), { type: "navigated", route: { name: "question", sessionId: "sess_2" } });
    expect(moved.inflight).toBeNull();
  });
});

describe("reducer", () => {
  it("같은 주소로 옮기면 상태가 그대로다", () => {
    const state = initialState(HOME);
    expect(reducer(state, { type: "navigated", route: { name: "home" } })).toBe(state);
  });

  it("버튼 요청을 시작하면 처리 중이고 이전 알림은 지운다", () => {
    const state = waiting({ ...initialState(HOME), toast: "이전 알림" }, 1);
    expect(isBusy(state)).toBe(true);
    expect(state.toast).toBeNull();
  });

  // 생성 실패 알림 바로 뒤에 세션을 다시 불러오므로, 불러오기가 알림을 지우면 알림이 한순간에 사라진다
  it("불러오기를 시작해도 알림은 지우지 않는다", () => {
    const state = waiting({ ...initialState(HOME), toast: "결과를 만들지 못했습니다." }, 1, "session:sess_1");
    expect(isBusy(state)).toBe(true);
    expect(state.toast).toBe("결과를 만들지 못했습니다.");
  });

  it("보내기가 성공해야 입력 초안을 비운다(실패하면 남는다)", () => {
    const drafts = { "input:answer:sess_1:q_1": "쓰던 답", "input:section:sess_1:v1:1": "문구", branding: "요청" };
    const base = { ...initialState(question), drafts };
    const sent = reducer(waiting(base, 1), { type: "sessionLoaded", seq: 1, session: makeSession(), next: null, noticeConsumed: null, notice: null, clearedDraft: "input:answer:sess_1:q_1" });
    expect(sent.drafts).toEqual({ "input:section:sess_1:v1:1": "문구", branding: "요청" });
    const edited = reducer(waiting(base, 2), { type: "resultLoaded", seq: 2, result: makeResult(), next: null, outdatesSession: false, notice: null, clearedDraft: "input:section:sess_1:v1:1" });
    expect(edited.drafts).toEqual({ "input:answer:sess_1:q_1": "쓰던 답", branding: "요청" });
    const failed = reducer(waiting(base, 3), { type: "failed", seq: 3, message: "실패", outdatesSession: false, next: null });
    expect(failed.drafts).toBe(drafts);
    const loaded = reducer(waiting(base, 4), { type: "sessionLoaded", seq: 4, session: makeSession(), next: null, noticeConsumed: null, notice: null });
    expect(loaded.drafts).toBe(drafts);
  });

  it("기다리는 요청의 응답만 받는다", () => {
    const session = makeSession();
    const state = waiting(initialState(question), 2);
    expect(reducer(state, { type: "sessionLoaded", seq: 1, session, next: null, noticeConsumed: null, notice: null })).toBe(state);

    const done = reducer(state, { type: "sessionLoaded", seq: 2, session, next: null, noticeConsumed: null, notice: null });
    expect(done.session).toBe(session);
    expect(isBusy(done)).toBe(false);
  });

  it("세션 묶음을 떠나면 기다리던 응답을 버린다", () => {
    const left = reducer(waiting(initialState(question), 1), { type: "navigated", route: HOME });
    expect(isBusy(left)).toBe(false);
    expect(reducer(left, { type: "sessionLoaded", seq: 1, session: makeSession(), next: question, noticeConsumed: null, notice: null })).toBe(left);
  });

  it("같은 세션 안에서 옮기면 기다리던 응답을 받는다", () => {
    const moved = reducer(waiting(initialState(question), 1), { type: "navigated", route: confirm });
    expect(isBusy(moved)).toBe(true);

    const done = reducer(moved, { type: "sessionLoaded", seq: 1, session: makeSession(), next: null, noticeConsumed: null, notice: null });
    expect(done.route).toEqual(confirm);
    expect(done.session?.session_id).toBe("sess_1");
  });

  it("응답이 다음 화면을 정한다", () => {
    const start: Route = { name: "request", task: "product_planning", from: null };
    const done = reducer(waiting(initialState(start), 1), { type: "sessionLoaded", seq: 1, session: makeSession(), next: question, noticeConsumed: null, notice: null });
    expect(done.route).toEqual(question);
  });

  it("세션을 새로 만든 응답만 그 과제의 안내 확인을 지운다(만들 때마다 새로 확인)", () => {
    const state = { ...waiting(initialState(question), 1), notices: { product_planning: true, branding: true } };
    const created = reducer(state, { type: "sessionLoaded", seq: 1, session: makeSession(), next: null, noticeConsumed: "product_planning", notice: null });
    expect(created.notices).toEqual({ product_planning: false, branding: true });
  });

  it("기존 세션 열기·답하기 응답은 안내 확인을 그대로 둔다", () => {
    const state = { ...waiting(initialState(question), 1), notices: { product_planning: true, branding: true } };
    const opened = reducer(state, { type: "sessionLoaded", seq: 1, session: makeSession(), next: null, noticeConsumed: null, notice: null });
    expect(opened.notices).toEqual({ product_planning: true, branding: true });
  });

  it("알림이 있는 세션 응답은 알림을 띄운다", () => {
    const done = reducer(waiting(initialState(result), 1), {
      type: "sessionLoaded",
      seq: 1,
      session: makeSession({ next_question: null }),
      next: null,
      noticeConsumed: null,
      notice: "더 물어볼 질문이 없어요.",
    });
    expect(done.toast).toBe("더 물어볼 질문이 없어요.");
    expect(done.route).toEqual(result);
  });

  it("불러오기가 실패하면 알림을 띄우고 같은 화면에서 다시 부르지 않게 표시한다", () => {
    const failed = reducer(waiting(initialState(question), 1, "session:sess_1"), {
      type: "failed",
      seq: 1,
      message: "세션을 찾을 수 없습니다.",
      outdatesSession: false,
      next: null,
    });
    expect(failed.toast).toBe("세션을 찾을 수 없습니다.");
    expect(failed.stalled).toBe("session:sess_1");
    expect(reducer(failed, { type: "navigated", route: HOME }).stalled).toBeNull();
  });

  it("다시 시도하면 실패한 불러오기 표시를 지운다", () => {
    const stalled: AppState = { ...initialState(HOME), stalled: "tasks" };
    expect(reducer(stalled, { type: "retried" }).stalled).toBeNull();
  });

  it("생성이 실패하면 실패 주소로 옮기고 알림은 메시지로 둔다, next가 없으면 주소는 그대로다", () => {
    const base = waiting({ ...initialState(confirm), session: makeSession() }, 1);
    const failedRoute: Route = { name: "failed", sessionId: "sess_1" };
    const moved = reducer(base, { type: "failed", seq: 1, message: "만들지 못했어요", outdatesSession: true, next: failedRoute });
    expect(moved.route).toEqual(failedRoute);
    expect(moved.toast).toBe("만들지 못했어요");
    const stay = reducer(base, { type: "failed", seq: 1, message: "x", outdatesSession: true, next: null });
    expect(stay.route).toEqual(confirm);
  });

  it("버튼 요청이 실패하면 불러오기 실패로 표시하지 않는다", () => {
    const failed = reducer(waiting(initialState(question), 1), { type: "failed", seq: 1, message: "x", outdatesSession: false, next: null });
    expect(failed.stalled).toBeNull();
  });

  it("결과를 만들거나 생성이 실패하면 세션을 다시 받게 한다", () => {
    const base: AppState = { ...initialState(confirm), session: makeSession() };
    const made = reducer(waiting(base, 1), { type: "resultLoaded", seq: 1, result: makeResult(), next: result, outdatesSession: true, notice: null });
    expect(made.sessionOutdated).toBe(true);
    expect(made.route).toEqual(result);

    const failed = reducer(waiting(base, 2), { type: "failed", seq: 2, message: "결과를 만들지 못했습니다.", outdatesSession: true, next: null });
    expect(failed.sessionOutdated).toBe(true);

    const fresh = reducer(waiting(made, 3), {
      type: "sessionLoaded",
      seq: 3,
      session: makeSession({ next_question: null, has_result: true }),
      next: null,
      noticeConsumed: null,
      notice: null,
    });
    expect(fresh.sessionOutdated).toBe(false);
    expect(fresh.result).not.toBeNull();
  });

  it("결과가 없는 세션을 받으면 남은 결과를 버린다", () => {
    const state: AppState = { ...initialState(question), result: makeResult() };
    const done = reducer(waiting(state, 1), { type: "sessionLoaded", seq: 1, session: makeSession({ has_result: false }), next: null, noticeConsumed: null, notice: null });
    expect(done.result).toBeNull();
  });

  it("다른 세션으로 옮기면 그 세션·결과·양식을 비운다", () => {
    const state: AppState = { ...initialState(question), session: makeSession(), result: makeResult(), form: makeForm() };
    const other = reducer(state, { type: "navigated", route: { name: "question", sessionId: "sess_2" } });
    expect([other.session, other.result, other.form]).toEqual([null, null, null]);
  });

  it("같은 과제 안에서는 양식을 그대로 둔다", () => {
    const state: AppState = { ...initialState({ name: "request", task: "product_planning", from: null }), form: makeForm() };
    expect(reducer(state, { type: "navigated", route: { name: "request", task: "product_planning", from: null } }).form).not.toBeNull();
    expect(reducer(state, { type: "navigated", route: { name: "request", task: "branding", from: null } }).form).toBeNull();
  });

  it("과제 목록·양식을 받는다", () => {
    const tasks = [makeTask()];
    const listed = reducer(waiting(initialState(HOME), 1, "tasks"), { type: "tasksLoaded", seq: 1, tasks });
    expect(listed.tasks).toBe(tasks);
    const form = makeForm();
    const formed = reducer(waiting(listed, 2, "form:product_planning"), { type: "formLoaded", seq: 2, form });
    expect(formed.form).toBe(form);
  });

  it("쓰다 만 요청 글을 과제별로 두고, 알림을 띄우고 닫는다", () => {
    const drafted = reducer(initialState(HOME), { type: "draftChanged", key: "branding", text: "한글 파우치" });
    expect(drafted.drafts).toEqual({ branding: "한글 파우치" });
    const noticed = reducer(drafted, { type: "noticed", message: "알림" });
    expect(noticed.toast).toBe("알림");
    expect(reducer(noticed, { type: "toastClosed" }).toast).toBeNull();
  });

  it("문서를 만드는 동안 표시하고, 끝나면 풀고 알린다", () => {
    expect(initialState(HOME).exporting).toBe(false);
    const started = reducer(initialState(HOME), { type: "exportStarted" });
    expect(started.exporting).toBe(true);
    // 다른 화면으로 가도 만드는 중은 그대로다(내보내기는 화면과 상관없이 끝난다)
    const moved = reducer(started, { type: "navigated", route: { name: "work" } });
    expect(moved.exporting).toBe(true);
    const finished = reducer(moved, { type: "exportFinished", message: "끝" });
    expect(finished.exporting).toBe(false);
    expect(finished.toast).toBe("끝");
  });

  it("guideSeenLoaded는 본 기록을 넣고 guideClosed는 본 것으로 바꾼다", () => {
    const loaded = reducer(initialState(HOME), { type: "guideSeenLoaded", task: "ir_pitch", seen: false });
    expect(loaded.guideSeen).toEqual({ ir_pitch: false });
    expect(reducer(loaded, { type: "guideClosed", task: "ir_pitch" }).guideSeen).toEqual({ ir_pitch: true });
    expect(initialState(HOME).guideSeen).toEqual({});
  });

  it("noticeChanged는 그 과제의 고지 확인만 바꾼다", () => {
    const on = reducer(initialState(HOME), { type: "noticeChanged", task: "branding", acknowledged: true });
    expect(on.notices).toEqual({ branding: true });
    const other = reducer(on, { type: "noticeChanged", task: "marketing", acknowledged: true });
    expect(reducer(other, { type: "noticeChanged", task: "branding", acknowledged: false }).notices).toEqual({ branding: false, marketing: true });
  });

  it("목록 화면에 새로 들어오면 내 세션 목록을 다시 받고, 목록 화면끼리는 그대로 둔다", () => {
    const sessions = [makeSessionSummary()];
    const onQuestion: AppState = { ...initialState(question), sessions };
    expect(reducer(onQuestion, { type: "navigated", route: HOME }).sessions).toBeNull();
    const onHome: AppState = { ...initialState(HOME), sessions };
    expect(reducer(onHome, { type: "navigated", route: { name: "work" } }).sessions).toBe(sessions);
  });

  it("목록과 버전을 받는다", () => {
    const sessions = [makeSessionSummary()];
    const listed = reducer(waiting(initialState(HOME), 1, "sessions"), { type: "sessionsLoaded", seq: 1, sessions });
    expect(listed.sessions).toBe(sessions);
    const version = makeVersionView();
    const route: Route = { name: "version", sessionId: "sess_1", version: 1 };
    const opened = reducer(waiting(initialState(route), 2, "version:sess_1:1"), { type: "versionLoaded", seq: 2, version });
    expect(opened.version).toBe(version);
  });

  it("버전을 저장하면 저장 완료로 가고, 지금 결과는 다시 받는다", () => {
    const state: AppState = { ...initialState(result), session: makeSession({ has_result: true }), result: makeResult() };
    const version = makeVersionView({ version: { version: 1, created_at: "2026-10-16T09:00:00Z", reason: "first", saved: true } });
    const saved: Route = { name: "saved", sessionId: "sess_1", version: 1 };
    const done = reducer(waiting(state, 1), { type: "versionSaved", seq: 1, version, next: saved });
    expect(done.route).toEqual(saved);
    expect(done.version).toBe(version);
    expect(done.result).toBeNull();
    // 저장 완료에서 같은 번호의 버전 보기로 옮겨도 받은 버전을 그대로 쓴다
    expect(reducer(done, { type: "navigated", route: { name: "version", sessionId: "sess_1", version: 1 } }).version).toBe(version);
  });

  it("작업을 지우면 목록에서 빼고, 지금 보던 작업이면 세션·결과·버전·근거를 비운다", () => {
    const other = makeSessionSummary({ session_id: "sess_2" });
    const state: AppState = {
      ...initialState(result),
      sessions: [makeSessionSummary(), other],
      session: makeSession({ has_result: true }),
      result: makeResult(),
      version: makeVersionView(),
      evidence: { sessionId: "sess_1", items: [] },
    };
    const done = reducer(waiting(state, 1), { type: "sessionDeleted", seq: 1, sessionId: "sess_1", notice: "지웠어요" });
    expect(done.sessions).toEqual([other]);
    expect([done.session, done.result, done.version, done.evidence]).toEqual([null, null, null, null]);
    expect(done.toast).toBe("지웠어요");
    // 다른 작업을 지우면 보던 것은 그대로
    const kept = reducer(waiting(state, 2), { type: "sessionDeleted", seq: 2, sessionId: "sess_2", notice: "n" });
    expect(kept.session).toBe(state.session);
    expect(kept.sessions).toHaveLength(1);
    // 늦게 온 응답은 버린다
    expect(reducer(waiting(state, 3), { type: "sessionDeleted", seq: 9, sessionId: "sess_1", notice: "n" }).sessions).toBe(state.sessions);
  });

  it("지운 작업에서 이어 가던 미리보기는 비우고, 다른 작업의 것은 둔다", () => {
    const carry = { task: "branding", key: "branding:sess_1:2", context: makeContext() };
    const state: AppState = { ...initialState({ name: "request", task: "branding", from: null }), carry };
    expect(reducer(waiting(state, 1), { type: "sessionDeleted", seq: 1, sessionId: "sess_1", notice: "n" }).carry).toBeNull();
    expect(reducer(waiting(state, 2), { type: "sessionDeleted", seq: 2, sessionId: "sess_2", notice: "n" }).carry).toBe(carry);
  });

  it("작업 요약이 바뀌면 목록의 그 항목을 바꾸고, 지금 보던 작업이면 세션·결과·버전을 비운다", () => {
    const other = makeSessionSummary({ session_id: "sess_2" });
    const state: AppState = {
      ...initialState(result),
      sessions: [makeSessionSummary(), other],
      session: makeSession({ has_result: true }),
      result: makeResult(),
      version: makeVersionView(),
      evidence: { sessionId: "sess_1", items: [] },
    };
    const summary = makeSessionSummary({ name: "새 이름" });
    const done = reducer(waiting(state, 1), { type: "summaryChanged", seq: 1, summary, notice: "알림" });
    expect(done.sessions).toEqual([summary, other]);
    expect([done.session, done.result, done.version, done.evidence]).toEqual([null, null, null, null]);
    expect(done.toast).toBe("알림");
    const kept = reducer(waiting(state, 2), { type: "summaryChanged", seq: 2, summary: { ...other, name: "b" }, notice: "n" });
    expect(kept.session).toBe(state.session);
    expect(kept.evidence).toBe(state.evidence);
    expect(kept.sessions?.[1].name).toBe("b");
    expect(reducer(waiting(state, 3), { type: "summaryChanged", seq: 9, summary, notice: "n" }).sessions).toBe(state.sessions);
  });

  it("다른 버전으로 옮기면 보던 버전을 비운다", () => {
    const version = makeVersionView();
    const state: AppState = { ...initialState({ name: "version", sessionId: "sess_1", version: 1 }), version };
    expect(reducer(state, { type: "navigated", route: { name: "version", sessionId: "sess_1", version: 2 } }).version).toBeNull();
    expect(reducer(state, { type: "navigated", route: result }).version).toBeNull();
  });
});

describe("reducer — 알림이 있는 결과", () => {
  it("알림이 있는 결과 응답은 알림을 띄운다", () => {
    const route: Route = { name: "edit", sessionId: "sess_1", order: 1 };
    const next = reducer(waiting(initialState(route), 1), {
      type: "resultLoaded",
      seq: 1,
      result: makeResult({ session_id: "sess_1" }),
      next: { name: "result", sessionId: "sess_1" },
      outdatesSession: false,
      notice: "문구를 반영했어요.",
    });
    expect(next.toast).toBe("문구를 반영했어요.");
    expect(next.route).toEqual({ name: "result", sessionId: "sess_1" });
  });
});

describe("reducer — 근거·이미지", () => {
  const items = [{ source_id: "zip" }] as unknown as EvidenceItem[];

  it("기다리던 요청의 근거 자료만 받는다", () => {
    const state = waiting(initialState(result), 2);
    expect(reducer(state, { type: "evidenceLoaded", seq: 1, sessionId: "sess_1", items }).evidence).toBeNull();
    const done = reducer(state, { type: "evidenceLoaded", seq: 2, sessionId: "sess_1", items });
    expect(done.evidence).toEqual({ sessionId: "sess_1", items });
    expect(isBusy(done)).toBe(false);
  });

  it("이미지는 요청 번호 없이 id로 가려 받는다(불러오는 중은 null, 실패도 null)", () => {
    const requested = reducer(initialState(result), { type: "assetRequested", assetId: "a" });
    expect(requested.assets).toEqual({ a: null });
    const loaded = reducer(requested, { type: "assetLoaded", assetId: "a", url: "data:image/png;base64,AA" });
    expect(loaded.assets).toEqual({ a: "data:image/png;base64,AA" });
    expect(reducer(requested, { type: "assetLoaded", assetId: "a", url: null }).assets).toEqual({ a: null });
  });

  it("요청하지 않았거나 세션을 떠나 비워진 뒤 온 이미지는 버린다", () => {
    const state = initialState(result);
    expect(reducer(state, { type: "assetLoaded", assetId: "a", url: "data:x" })).toBe(state);
  });

  it("다른 세션으로 가면 이미지와 근거 자료를 비우고, 같은 세션 안에서는 둔다", () => {
    const session = makeSession({ session_id: "sess_1" });
    const base: AppState = { ...initialState(result), session, assets: { a: "data:x" }, evidence: { sessionId: "sess_1", items } };
    const same = reducer(base, { type: "navigated", route: { name: "evidence", sessionId: "sess_1" } });
    expect(same.assets).toEqual({ a: "data:x" });
    expect(same.evidence).toEqual({ sessionId: "sess_1", items });
    const other = reducer(base, { type: "navigated", route: { name: "result", sessionId: "sess_2" } });
    expect(other.assets).toEqual({});
    expect(other.evidence).toBeNull();
  });

  it("결과를 받아도 근거 자료는 건드리지 않는다", () => {
    const base: AppState = { ...waiting(initialState(result), 1), evidence: { sessionId: "sess_1", items } };
    const next = reducer(base, {
      type: "resultLoaded",
      seq: 1,
      result: makeResult({ session_id: "sess_1" }),
      next: null,
      outdatesSession: false,
      notice: null,
    });
    expect(next.evidence).toEqual({ sessionId: "sess_1", items });
  });
});

describe("이어가기 미리보기", () => {
  const request: Route = { name: "request", task: "branding", from: { sessionId: "s1", version: 2 } };

  it("기다리던 응답이 carry를 둔다", () => {
    const context = makeContext();
    const state = waiting(initialState(request), 1, "carry:branding:s1:2");
    expect(reducer(state, { type: "carryLoaded", seq: 1, task: "branding", key: "branding:s1:2", context }).carry).toEqual({ task: "branding", key: "branding:s1:2", context });
    expect(reducer(state, { type: "carryLoaded", seq: 9, task: "branding", key: "branding:s1:2", context }).carry).toBeNull();
  });

  it("같은 과제·출처의 요청 이동은 두고, 과제가 바뀌면 비운다", () => {
    const state: AppState = { ...initialState(request), carry: { task: "branding", key: "branding:s1:2", context: makeContext() } };
    const same = reducer(state, { type: "navigated", route: { name: "request", task: "branding", from: request.from } });
    expect(same.carry).not.toBeNull();
    expect(reducer(state, { type: "navigated", route: { name: "request", task: "marketing_content", from: null } }).carry).toBeNull();
    expect(reducer(state, { type: "navigated", route: HOME }).carry).toBeNull();
  });
});

describe("과제 단위 흐름", () => {
  const route: Route = { name: "next", sessionId: "sess_1", version: 1 };
  const items = [{ task_type: "branding", title: "브랜딩", description: "d", carried_count: 2, started_session_id: null }];

  it("과제 고르기 목록을 받는다", () => {
    let state = reducer(initialState(route), { type: "requested", seq: 1, load: "nextTasks:sess_1:1", generating: null, startedAt: 0 });
    state = reducer(state, { type: "nextTasksLoaded", seq: 1, sessionId: "sess_1", version: 1, items });
    expect(state.nextTasks).toEqual({ sessionId: "sess_1", version: 1, items });
  });

  it("다른 세션·버전으로 옮기면 목록을 버린다", () => {
    const state = { ...initialState(route), nextTasks: { sessionId: "sess_1", version: 1, items } };
    expect(reducer(state, { type: "navigated", route: { name: "next", sessionId: "sess_1", version: 2 } }).nextTasks).toBeNull();
    expect(reducer(state, { type: "navigated", route: { name: "result", sessionId: "sess_1" } }).nextTasks).toEqual(state.nextTasks);
    expect(reducer(state, { type: "navigated", route: { name: "result", sessionId: "sess_2" } }).nextTasks).toBeNull();
  });

  it("마무리하면 결과물로 가고 목록·결과를 다시 받는다", () => {
    const session = makeSession({ session_id: "sess_1", finished: true });
    let state: AppState = { ...initialState({ name: "result", sessionId: "sess_1" }), result: makeResult(), sessions: [] };
    state = reducer(state, { type: "requested", seq: 1, load: null, generating: null, startedAt: 0 });
    state = reducer(state, { type: "sessionFinished", seq: 1, session, notice: "n" });
    expect(state.route).toEqual({ name: "documents" });
    expect(state.session).toEqual(session);
    expect(state.result).toBeNull();
    expect(state.sessions).toBeNull();
    expect(state.toast).toBe("n");
  });

  it("마무리 이동은 화면 이동처럼 남은 값을 정리한다", () => {
    const session = makeSession({ session_id: "sess_1", finished: true });
    const base: AppState = { ...initialState(route), session: makeSession({ session_id: "sess_1" }), stalled: "nextTasks:sess_1:1", nextTasks: { sessionId: "sess_1", version: 1, items } };
    const state = reducer(waiting(base, 1), { type: "sessionFinished", seq: 1, session, notice: "n" });
    expect(state.stalled).toBeNull();
    expect(state.nextTasks).toBeNull();
    expect(state.route).toEqual({ name: "documents" });
  });

  it("지운 작업이 지금 세션이면 목록도 버린다", () => {
    const base: AppState = { ...initialState(route), session: makeSession({ session_id: "sess_1" }), nextTasks: { sessionId: "sess_1", version: 1, items } };
    const state = reducer(waiting(base, 1), { type: "sessionDeleted", seq: 1, sessionId: "sess_1", notice: "x" });
    expect(state.nextTasks).toBeNull();
  });
});

describe("estimatesLoaded", () => {
  it("그 과제의 예상을 둔다", () => {
    const state = reducer(initialState(HOME), { type: "estimatesLoaded", task: "ir", estimates: { generate: 30, refine: 20, image: 3 } });
    expect(state.estimates).toEqual({ ir: { generate: 30, refine: 20, image: 3 } });
    expect(reducer(state, { type: "estimatesLoaded", task: "product", estimates: { generate: 3, refine: 3, image: 3 } }).estimates.ir).toEqual({ generate: 30, refine: 20, image: 3 });
  });
});

describe("glossaryLoaded", () => {
  it("용어 풀이를 바꾼다(요청 번호 없이)", () => {
    const glossary = [{ term: "IR", aliases: [], meaning: "투자 설명", example: "예" }];
    expect(initialState(HOME).glossary).toEqual([]);
    expect(reducer(initialState(HOME), { type: "glossaryLoaded", glossary }).glossary).toEqual(glossary);
  });
});

describe("이미지 작업 상태", () => {
  const job = (id: string, overrides: Partial<MediaJob> = {}): MediaJob => ({
    id, kind: "image", status: "queued", version: 1, section_order: null, created_at: "2026-12-02T05:00:00Z",
    started_at: null, finished_at: null, asset_id: null, error: null, inserted_version: null, ...overrides,
  });
  const view = (jobs: MediaJob[], used = 0): MediaJobsView => ({ jobs, daily_limit: 10, used_today: used });
  const base = (): AppState => ({ ...initialState(result), session: makeSession({ session_id: "sess_1" }) });

  it("mediaLoaded는 지금 보는 세션의 목록만 받는다(늦은 응답은 세션 id로 버린다)", () => {
    const a = view([job("m1")]);
    expect(reducer(base(), { type: "mediaLoaded", sessionId: "sess_1", view: a }).media).toEqual({ sessionId: "sess_1", view: a });
    expect(reducer(base(), { type: "mediaLoaded", sessionId: "sess_other", view: a }).media).toBeNull();
  });

  it("늦게 온 조회가 방금 요청한 작업을 지우지 않는다", () => {
    const requested = reducer(waiting({ ...base(), media: { sessionId: "sess_1", view: view([]) } }, 1), { type: "mediaRequested", seq: 1, sessionId: "sess_1", job: job("m2") });
    const stale = reducer(requested, { type: "mediaLoaded", sessionId: "sess_1", view: view([job("m1", { status: "done" })], 1) });
    expect(stale.media?.view.jobs.map((j) => j.id)).toEqual(["m2", "m1"]);
  });

  it("mediaRequested는 새 작업을 맨 앞에 넣고 오늘 수를 늘린다", () => {
    const state = waiting({ ...base(), media: { sessionId: "sess_1", view: view([job("m1")], 2) } }, 1);
    const done = reducer(state, { type: "mediaRequested", seq: 1, sessionId: "sess_1", job: job("m2") });
    expect(done.media?.view).toMatchObject({ used_today: 3, jobs: [{ id: "m2" }, { id: "m1" }] });
    expect(done.inflight).toBeNull();
  });

  it("요청 번호가 다르면 mediaRequested를 버린다", () => {
    const state = waiting({ ...base(), media: { sessionId: "sess_1", view: view([]) } }, 2);
    expect(reducer(state, { type: "mediaRequested", seq: 1, sessionId: "sess_1", job: job("m2") })).toBe(state);
  });

  it("imageInserted는 결과를 바꾸고 그 작업에 넣은 버전을 적는다", () => {
    const state = waiting({ ...base(), media: { sessionId: "sess_1", view: view([job("m1", { status: "done" })]) } }, 1);
    const next = makeResult({ version: { ...makeResult().version, version: 4 } });
    const done = reducer(state, { type: "imageInserted", seq: 1, jobId: "m1", result: next, notice: "넣었어요" });
    expect(done.result).toBe(next);
    expect(done.toast).toBe("넣었어요");
    expect(done.media?.view.jobs[0].inserted_version).toBe(4);
    expect(done.sessionOutdated).toBe(false);
  });

  it("같은 세션 안에서는 목록을 두고 다른 세션으로 가면 버린다", () => {
    const state: AppState = { ...base(), media: { sessionId: "sess_1", view: view([]) } };
    expect(reducer(state, { type: "navigated", route: confirm }).media).toBe(state.media);
    expect(reducer(state, { type: "navigated", route: { name: "result", sessionId: "sess_2" } }).media).toBeNull();
  });

  it("작업을 지우면 그 세션의 목록도 지운다", () => {
    const state = waiting({ ...base(), media: { sessionId: "sess_1", view: view([]) } }, 1);
    expect(reducer(state, { type: "sessionDeleted", seq: 1, sessionId: "sess_1", notice: "x" }).media).toBeNull();
  });
});
