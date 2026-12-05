import type { ApiResult } from "../api/client";
import {
  applyEvidence as applyEvidenceRequest,
  continueSession,
  clearContext as clearContextRequest,
  createSession,
  deepenSession,
  deleteSession as deleteSessionRequest,
  editResultSection,
  finishSession,
  generateResult,
  insertMedia,
  refineResult,
  requestImage as requestImageRequest,
  renameSession as renameSessionRequest,
  reviseAnswer,
  saveSupplements as saveSupplementsRequest,
  saveVersion as saveVersionRequest,
  showOriginalQuestion,
  submitAnswer,
  unsaveVersion as unsaveVersionRequest,
} from "../api/coaching";
import type { AnswerBody, SessionView } from "../api/types";
import type { DocumentFile } from "../lib/document";
import { EXPORTED_NOTICE, EXPORT_BUSY_NOTICE, EXPORT_FAILED_NOTICE } from "../lib/documentFormats";
import type { DocumentFormat } from "../lib/documentFormats";
import { EVIDENCE_APPLIED_NOTICE, versionBeforeEvidence } from "../lib/evidence";
import { answerDraftKey, refineDraftKey, reviseDraftKey, sectionDraftKey } from "../lib/drafts";
import type { CarrySource } from "../lib/carry";
import { IMAGE_INSERTED_NOTICE } from "../lib/media";
import { FINISHED_NOTICE } from "../lib/nextSteps";
import type { NextTaskRow } from "../lib/nextSteps";
import { HOME } from "../lib/routes";
import type { CarryScreen, Route } from "../lib/routes";
import { resumeRoute } from "../lib/sessions";
import type { NavKey } from "../lib/shell";
import { PLAIN } from "./requests";
import type { Runner } from "./requests";
import type { Action, AppState } from "./state";
import type { Handlers } from "./view";

export const NOTHING_LEFT_NOTICE = "더 물어볼 질문이 없어요.";
export const SUPPLEMENTS_SAVED_NOTICE = "입력 내용을 저장했어요. ‘초안에 반영’을 눌러 적용해 주세요.";
export const SUPPLEMENTS_APPLIED_NOTICE = "입력한 정보를 초안의 보완 기준에 반영했어요.";
export const CONTEXT_CLEARED_NOTICE = "가져온 내용을 뺐어요.";
export const SESSION_DELETED_NOTICE = "작업을 삭제했어요.";
export const SESSION_RENAMED_NOTICE = "작업 이름을 바꿨어요.";
export const VERSION_UNSAVED_NOTICE = "결과 보관함에서 뺐어요. 작업에서 다시 저장할 수 있어요.";
export const SECTION_EDITED_NOTICE = "문구를 반영했어요. 다른 기준과 검토 기록은 그대로예요.";

/** [순수] 답이 바뀐 세션의 다음 화면. 걸린 질문이 있으면 질문, 없으면 답변 확인. */
export function routeAfterSession(session: SessionView): Route {
  return session.next_question
    ? { name: "question", sessionId: session.session_id }
    : { name: "confirm", sessionId: session.session_id };
}

/** 질문을 더 받는 요청(이어 가기·질문 더 받기)의 응답: 질문이 생기면 질문으로, 없으면 알린다. */
const questionsResumed = (next: SessionView, seq: number): Action => ({
  type: "sessionLoaded",
  seq,
  session: next,
  next: next.next_question ? routeAfterSession(next) : null,
  noticeConsumed: null,
  notice: next.next_question ? null : NOTHING_LEFT_NOTICE,
});

const NAV_ROUTES: Record<NavKey, Route> = {
  home: HOME,
  work: { name: "work" },
  documents: { name: "documents" },
  inventory: { name: "inventory", tab: "stock" },
};

type Deps = {
  state: Pick<AppState, "session" | "drafts" | "result" | "notices" | "exporting">;
  /** 요청 화면이면 그 화면(과제·이어 가는 출처). 아니면 null. */
  carryScreen: CarryScreen | null;
  run: Runner;
  dispatch: (action: Action) => void;
  saveDraft: (task: string, text: string) => void;
  markGuideSeen: (task: string) => void;
  exportDocument: (file: DocumentFile, format: DocumentFormat) => Promise<void>;
};

/** 화면 버튼 → 화면 이동(dispatch) 또는 API 요청(run). 상태는 리듀서만 바꾼다. */
export function makeHandlers({ state, carryScreen, run, dispatch, saveDraft, markGuideSeen, exportDocument }: Deps): Handlers {
  const session = state.session;
  const from = carryScreen?.from ?? null;
  const go = (route: Route) => dispatch({ type: "navigated", route });

  /** 세션을 바꾸는 요청. 응답 세션의 다음 화면(질문 또는 답변 확인)으로 간다. 세션을 새로 만들면 그 과제(noticeConsumed)의 안내 확인을 지운다. */
  const moveOn = (request: () => Promise<ApiResult<SessionView>>, noticeConsumed: string | null = null, clearedDraft?: string) =>
    void run({
      request,
      done: (next, seq) => ({ type: "sessionLoaded", seq, session: next, next: routeAfterSession(next), noticeConsumed, notice: null, clearedDraft }),
      ...PLAIN,
    });

  const answer = (body: AnswerBody) => {
    const question = session?.next_question;
    if (!session || !question) return;
    // 이 질문의 답이 성공하면(어떤 방식이든) 질문이 넘어가므로 그 질문의 초안을 지운다
    moveOn(() => submitAnswer(session.session_id, question.question_id, body), null, answerDraftKey(session.session_id, question.question_id));
  };

  /** 지금 정보로 결과를 만들고 결과 화면으로 간다. 성공이든 실패든 서버 세션이 바뀌었으니 다시 받는다. */
  const generateWith = (notice: string | null) => {
    if (!session) return;
    const sessionId = session.session_id;
    void run({
      request: () => generateResult(sessionId),
      done: (result, seq) => ({
        type: "resultLoaded",
        seq,
        result,
        next: { name: "result", sessionId },
        outdatesSession: true,
        notice,
      }),
      ...PLAIN,
      generating: "generate",
      failedRoute: { name: "failed", sessionId },
      outdatesSessionOnFail: true,
    });
  };

  return {
    navigate: (key) => go(NAV_ROUTES[key]),
    guide: () => go({ name: "guide" }),
    goHome: () => go(HOME),
    guideClosed: (task) => {
      markGuideSeen(task);
      dispatch({ type: "guideClosed", task });
    },
    retry: () => dispatch({ type: "retried" }),
    start: (task) => go({ name: "request", task, from: null }),
    changeDraft: (task, text) => {
      dispatch({ type: "draftChanged", key: task, text });
      saveDraft(task, text);
    },
    // 입력 초안은 상태만 바꾼다. 저장소에는 App이 상태 변화를 따라 쓴다(지울 때도 같다)
    changeInput: (key, text) => dispatch({ type: "draftChanged", key, text }),
    // 안내 확인 여부는 그대로 보낸다. 확인하지 않았으면 서버가 거절한다(판정은 서버 한 곳)
    pickMode: (task, mode) => moveOn(() => createSession(task, state.drafts[task] ?? "", mode, from, state.notices[task] === true), task),
    acknowledgeNotice: (task, acknowledged) => dispatch({ type: "noticeChanged", task, acknowledged }),
    dropCarry: (task) => {
      if (carryScreen !== null && carryScreen.task === task) go({ name: "request", task, from: null });
    },
    clearContext: () => {
      if (!session) return;
      const sessionId = session.session_id;
      void run({
        request: () => clearContextRequest(sessionId),
        done: (next, seq) => ({
          type: "sessionLoaded",
          seq,
          session: next,
          next: next.next_question ? routeAfterSession(next) : null,
          noticeConsumed: null,
          notice: CONTEXT_CLEARED_NOTICE,
        }),
        ...PLAIN,
      });
    },
    answer,
    example: (action, isPrivate) => {
      if (action === "easier") answer({ answer_type: "easier", private: isPrivate });
      else if (session) moveOn(() => showOriginalQuestion(session.session_id));
    },
    earlyDraft: () => {
      if (session) go({ name: "confirm", sessionId: session.session_id });
    },
    edit: (questionId) => {
      if (session) go({ name: "revise", sessionId: session.session_id, questionId });
    },
    revise: (questionId, body) => {
      if (session) moveOn(() => reviseAnswer(session.session_id, questionId, body), null, reviseDraftKey(session.session_id, questionId));
    },
    backToQuestions: () => {
      if (session) go(routeAfterSession(session));
    },
    generate: () => generateWith(null),
    showResult: () => {
      if (session) go({ name: "result", sessionId: session.session_id });
    },
    confirm: () => {
      if (session) go({ name: "confirm", sessionId: session.session_id });
    },
    continueQuestions: () => {
      if (!session) return;
      void run({
        request: () => continueSession(session.session_id),
        done: questionsResumed,
        ...PLAIN,
      });
    },
    finish: () => {
      if (!session) return;
      void run({
        request: () => finishSession(session.session_id),
        done: (next, seq) => ({ type: "sessionFinished", seq, session: next, notice: FINISHED_NOTICE }),
        ...PLAIN,
      });
    },
    openRefine: () => {
      if (session) go({ name: "refine", sessionId: session.session_id });
    },
    openNext: (version) => {
      if (session) go({ name: "next", sessionId: session.session_id, version });
    },
    refineRequest: (text, sectionOrder) => {
      const result = state.result;
      if (!session || !result) return;
      const sessionId = session.session_id;
      void run({
        request: () => refineResult(sessionId, text, sectionOrder),
        done: (next, seq) => ({
          type: "resultLoaded", seq, result: next, next: { name: "result", sessionId }, outdatesSession: true, notice: null,
          clearedDraft: refineDraftKey(sessionId, result.version.version),
        }),
        ...PLAIN,
        generating: "refine",
        failedRoute: { name: "refine", sessionId },
        outdatesSessionOnFail: true,
      });
    },
    deepen: () => {
      if (!session) return;
      void run({ request: () => deepenSession(session.session_id), done: questionsResumed, ...PLAIN });
    },
    pickNext: (row: NextTaskRow, source: CarrySource) =>
      go(row.startedSessionId !== null ? { name: "question", sessionId: row.startedSessionId } : { name: "request", task: row.taskType, from: source }),
    resume: (summary) => go(resumeRoute(summary)),
    openVersion: (sessionId, version) => go({ name: "version", sessionId, version }),
    saveVersion: () => {
      const result = state.result;
      if (!session || !result) return;
      const sessionId = session.session_id;
      const number = result.version.version;
      void run({
        request: () => saveVersionRequest(sessionId, number),
        done: (version, seq) => ({ type: "versionSaved", seq, version, next: { name: "saved", sessionId, version: number } }),
        ...PLAIN,
      });
    },
    deleteSession: (sessionId) =>
      void run({
        request: () => deleteSessionRequest(sessionId),
        done: (_, seq) => ({ type: "sessionDeleted", seq, sessionId, notice: SESSION_DELETED_NOTICE }),
        ...PLAIN,
      }),
    renameSession: (sessionId, name) =>
      void run({
        request: () => renameSessionRequest(sessionId, name),
        done: (summary, seq) => ({ type: "summaryChanged", seq, summary, notice: SESSION_RENAMED_NOTICE }),
        ...PLAIN,
      }),
    unsaveVersion: (sessionId, version) =>
      void run({
        request: () => unsaveVersionRequest(sessionId, version),
        done: (summary, seq) => ({ type: "summaryChanged", seq, summary, notice: VERSION_UNSAVED_NOTICE }),
        ...PLAIN,
      }),
    saveSupplements: (values, privacy) => {
      if (!session) return;
      const sessionId = session.session_id;
      void run({
        request: () => saveSupplementsRequest(sessionId, values, privacy),
        done: (next, seq) => ({ type: "sessionLoaded", seq, session: next, next: null, noticeConsumed: null, notice: SUPPLEMENTS_SAVED_NOTICE }),
        ...PLAIN,
      });
    },
    applySupplements: () => generateWith(SUPPLEMENTS_APPLIED_NOTICE),
    editSection: (order) => {
      if (session) go({ name: "edit", sessionId: session.session_id, order });
    },
    submitEdit: (order, text) => {
      const result = state.result;
      if (!session || !result) return;
      const sessionId = session.session_id;
      const version = result.version.version;
      void run({
        request: () => editResultSection(sessionId, order, text),
        // 문구 수정은 세션(답·보완 정보·최신 여부)을 바꾸지 않는다
        done: (result, seq) => ({
          type: "resultLoaded",
          seq,
          result,
          next: { name: "result", sessionId },
          outdatesSession: false,
          notice: SECTION_EDITED_NOTICE,
          clearedDraft: sectionDraftKey(sessionId, version, order),
        }),
        ...PLAIN,
      });
    },
    reviewEvidence: () => {
      if (session) go({ name: "evidence", sessionId: session.session_id });
    },
    applyEvidence: (sourceId) => {
      if (!session) return;
      const sessionId = session.session_id;
      void run({
        request: () => applyEvidenceRequest(sessionId, sourceId),
        // 근거 반영은 세션(답·보완 정보·최신 여부)을 바꾸지 않는다
        done: (result, seq) => ({
          type: "resultLoaded",
          seq,
          result,
          next: { name: "result", sessionId },
          outdatesSession: false,
          notice: EVIDENCE_APPLIED_NOTICE,
        }),
        ...PLAIN,
      });
    },
    requestImage: () => {
      const result = state.result;
      if (!session || !result) return;
      const sessionId = session.session_id;
      // 503(하루 한도)의 서버 문구는 알림으로 나간다. 작업은 곧바로 대기로 돌아오고, 그리는 일은 서버가 따로 한다
      void run({
        request: () => requestImageRequest(sessionId, result.version.version),
        done: (job, seq) => ({ type: "mediaRequested", seq, sessionId, job }),
        ...PLAIN,
      });
    },
    insertImage: (jobId) => {
      if (!session) return;
      const sessionId = session.session_id;
      void run({
        request: () => insertMedia(sessionId, jobId),
        done: (result, seq) => ({ type: "imageInserted", seq, jobId, result, notice: IMAGE_INSERTED_NOTICE }),
        ...PLAIN,
      });
    },
    openBeforeEvidence: () => {
      const before = state.result ? versionBeforeEvidence(state.result.version) : null;
      if (session && before !== null) go({ name: "version", sessionId: session.session_id, version: before });
    },
    download: (file, format) => {
      // 만드는 중(Word 라이브러리를 불러오는 동안 등)에 다시 누르면 파일이 두 번 생기지 않게 경고만 한다
      if (state.exporting) return dispatch({ type: "noticed", message: EXPORT_BUSY_NOTICE });
      dispatch({ type: "exportStarted" });
      exportDocument(file, format).then(
        () => dispatch({ type: "exportFinished", message: EXPORTED_NOTICE[format] }),
        () => dispatch({ type: "exportFinished", message: EXPORT_FAILED_NOTICE[format] }),
      );
    },
  };
}
