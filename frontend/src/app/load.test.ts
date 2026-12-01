import { describe, expect, it } from "vitest";

import { HOME } from "../lib/routes";
import type { Route } from "../lib/routes";
import { makeContext, makeForm, makeResult, makeSession, makeSessionSummary, makeTask, makeVersionView } from "../testing/factories";
import { loadKey, needsLoad } from "./load";
import { initialState } from "./state";
import type { AppState } from "./state";

const tasks = [makeTask()];

function at(route: Route, patch: Partial<AppState> = {}): AppState {
  return { ...initialState(route), tasks, ...patch };
}

describe("needsLoad", () => {
  it("과제 목록이 먼저다", () => {
    expect(needsLoad(initialState(HOME))).toEqual({ kind: "tasks" });
    expect(needsLoad(at(HOME, { sessions: [] }))).toBeNull();
    // 받은 목록이 비어 있어도 다시 부르지 않는다(무한 요청 방지)
    expect(needsLoad({ ...initialState(HOME), tasks: [], sessions: [] })).toBeNull();
  });

  it("요청 화면은 그 과제의 입력 양식이 있어야 한다", () => {
    const request: Route = { name: "request", task: "product_planning", from: null };
    expect(needsLoad(at(request))).toEqual({ kind: "form", task: "product_planning" });
    expect(needsLoad(at(request, { form: makeForm() }))).toBeNull();
    expect(needsLoad(at({ name: "request", task: "branding", from: null }, { form: makeForm() }))).toEqual({ kind: "form", task: "branding" });
  });

  it("세션 화면은 그 세션이 있어야 하고, 낡았으면 다시 받는다", () => {
    const question: Route = { name: "question", sessionId: "sess_1" };
    expect(needsLoad(at(question))).toEqual({ kind: "session", sessionId: "sess_1" });
    expect(needsLoad(at(question, { session: makeSession() }))).toBeNull();
    expect(needsLoad(at(question, { session: makeSession({ session_id: "sess_2" }) }))).toEqual({ kind: "session", sessionId: "sess_1" });
    expect(needsLoad(at(question, { session: makeSession(), sessionOutdated: true }))).toEqual({ kind: "session", sessionId: "sess_1" });
  });

  it("결과 화면은 결과가 있는 세션이면 결과까지 받는다", () => {
    const result: Route = { name: "result", sessionId: "sess_1" };
    const done = makeSession({ next_question: null, has_result: true });
    expect(needsLoad(at(result, { session: done }))).toEqual({ kind: "result", sessionId: "sess_1" });
    expect(needsLoad(at(result, { session: done, result: makeResult() }))).toBeNull();
    expect(needsLoad(at(result, { session: makeSession({ has_result: false }) }))).toBeNull();
  });

  it("문구 수정 화면도 결과가 있어야 한다", () => {
    const route: Route = { name: "edit", sessionId: "sess_1", order: 1 };
    const withSession = at(route, { session: makeSession({ session_id: "sess_1", has_result: true }) });
    expect(needsLoad(withSession)).toEqual({ kind: "result", sessionId: "sess_1" });
    expect(needsLoad({ ...withSession, result: makeResult({ session_id: "sess_1" }) })).toBeNull();
  });

  it("근거 검토 화면은 세션, 결과, 근거 자료 순서로 모자란 것을 고른다", () => {
    const route: Route = { name: "evidence", sessionId: "sess_1" };
    const done = makeSession({ session_id: "sess_1", has_result: true });
    expect(needsLoad(at(route))).toEqual({ kind: "session", sessionId: "sess_1" });
    expect(needsLoad(at(route, { session: done }))).toEqual({ kind: "result", sessionId: "sess_1" });
    const withResult = at(route, { session: done, result: makeResult({ session_id: "sess_1" }) });
    expect(needsLoad(withResult)).toEqual({ kind: "evidence", sessionId: "sess_1" });
    expect(needsLoad({ ...withResult, evidence: { sessionId: "sess_1", items: [] } })).toBeNull();
    // 결과가 없는 세션이면 근거를 부르지 않는다
    expect(needsLoad(at(route, { session: makeSession({ session_id: "sess_1", has_result: false }) }))).toBeNull();
  });

  it("기다리는 요청이 있거나 같은 불러오기가 실패했으면 부르지 않는다", () => {
    const question: Route = { name: "question", sessionId: "sess_1" };
    expect(needsLoad(at(question, { inflight: { seq: 1, load: null, generating: null, startedAt: 0 } }))).toBeNull();
    expect(needsLoad(at(question, { stalled: "session:sess_1" }))).toBeNull();
    expect(needsLoad(at(question, { stalled: "form:branding" }))).toEqual({ kind: "session", sessionId: "sess_1" });
  });
});

describe("loadKey", () => {
  it("불러오기마다 다른 이름이다", () => {
    expect(loadKey({ kind: "tasks" })).toBe("tasks");
    expect(loadKey({ kind: "form", task: "branding" })).toBe("form:branding");
    expect(loadKey({ kind: "session", sessionId: "s" })).toBe("session:s");
    expect(loadKey({ kind: "result", sessionId: "s" })).toBe("result:s");
    expect(loadKey({ kind: "evidence", sessionId: "s1" })).toBe("evidence:s1");
  });
});

describe("needsLoad — 묶음 2 화면", () => {
  it("홈·내 작업·결과물은 내 세션 목록이 있어야 한다", () => {
    for (const route of [HOME, { name: "work" }, { name: "documents" }] as Route[]) {
      expect(needsLoad(at(route))).toEqual({ kind: "sessions" });
      expect(needsLoad(at(route, { sessions: [makeSessionSummary()] }))).toBeNull();
    }
  });

  it("저장 완료 화면은 저장한 그 버전이 있어야 한다", () => {
    const saved: Route = { name: "saved", sessionId: "sess_1", version: 1 };
    const done = makeSession({ next_question: null, has_result: true });
    expect(needsLoad(at(saved, { session: done }))).toEqual({ kind: "version", sessionId: "sess_1", version: 1 });
    expect(needsLoad(at(saved, { session: done, version: makeVersionView() }))).toBeNull();
  });

  it("버전 보기는 세션 다음에 그 버전", () => {
    const route: Route = { name: "version", sessionId: "sess_1", version: 2 };
    expect(needsLoad(at(route))).toEqual({ kind: "session", sessionId: "sess_1" });
    const session = makeSession({ next_question: null, has_result: true });
    expect(needsLoad(at(route, { session }))).toEqual({ kind: "version", sessionId: "sess_1", version: 2 });
    const two = makeVersionView({ version: { version: 2, created_at: "2026-10-16T10:00:00Z", reason: "regenerate", saved: false } });
    expect(needsLoad(at(route, { session, version: two }))).toBeNull();
    expect(needsLoad(at(route, { session, version: makeVersionView() }))).toEqual({ kind: "version", sessionId: "sess_1", version: 2 });
  });

  it("목록·버전 불러오기의 이름", () => {
    expect(loadKey({ kind: "sessions" })).toBe("sessions");
    expect(loadKey({ kind: "version", sessionId: "s", version: 3 })).toBe("version:s:3");
  });
});

describe("needsLoad — 이어가기 미리보기", () => {
  const from = { sessionId: "s1", version: 2 };
  const route: Route = { name: "request", task: "branding", from };
  const form = makeForm({ task_type: "branding" });

  it("양식 다음에 부른다", () => {
    expect(needsLoad(at(route))).toEqual({ kind: "form", task: "branding" });
    expect(needsLoad(at(route, { form }))).toEqual({ kind: "carry", task: "branding", from });
    expect(loadKey({ kind: "carry", task: "branding", from })).toBe("carry:branding:s1:2");
  });

  it("이미 받았거나 출처가 없으면 부르지 않는다", () => {
    expect(needsLoad(at(route, { form, carry: { task: "branding", key: "branding:s1:2", context: makeContext() } }))).toBeNull();
    expect(needsLoad(at({ name: "request", task: "branding", from: null }, { form }))).toBeNull();
  });
});

describe("재고 주소", () => {
  it("코칭 데이터를 부르지 않는다", () => {
    expect(needsLoad(initialState({ name: "inventory", tab: "stock" }))).toBeNull();
  });
});

describe("과제 단위 흐름 불러오기", () => {
  it("과제 고르기는 세션 다음에 목록을 부른다", () => {
    const route: Route = { name: "next", sessionId: "sess_1", version: 2 };
    const state = at(route, { session: makeSession({ session_id: "sess_1", has_result: true }) });
    expect(needsLoad(state)).toEqual({ kind: "nextTasks", sessionId: "sess_1", version: 2 });
    expect(loadKey({ kind: "nextTasks", sessionId: "sess_1", version: 2 })).toBe("nextTasks:sess_1:2");
    expect(needsLoad({ ...state, nextTasks: { sessionId: "sess_1", version: 2, items: [] } })).toBeNull();
    expect(needsLoad({ ...state, nextTasks: { sessionId: "sess_1", version: 1, items: [] } })).toEqual({ kind: "nextTasks", sessionId: "sess_1", version: 2 });
  });

  it("보완 메뉴는 결과까지 부른다", () => {
    const route: Route = { name: "refine", sessionId: "sess_1" };
    const state = at(route, { session: makeSession({ session_id: "sess_1", has_result: true }) });
    expect(needsLoad(state)).toEqual({ kind: "result", sessionId: "sess_1" });
  });
});
