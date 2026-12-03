import type { Estimates, EvidenceItem, GlossaryTerm, MediaJob, MediaJobsView, NextTaskItem, ResultView, SessionContext, SessionSummary, SessionView, TaskForm, TaskSummary, VersionView } from "../api/types";
import { carryIsFrom } from "../lib/carry";
import type { Images } from "../lib/document";
import type { GenerationKind } from "../lib/remaining";
import { contextOf, isListRoute, sessionIdOf, taskOf, toHash } from "../lib/routes";
import type { Route } from "../lib/routes";

/** 기다리는 요청. seq가 다른 응답은 늦게 온 것이라 버린다. load는 화면을 그리려고 부른 요청의 이름(loadKey)이다. */
export type Inflight = { seq: number; load: string | null; generating: GenerationKind | null; startedAt: number };

export type AppState = {
  route: Route;
  tasks: TaskSummary[] | null; // 아직 받지 않았으면 null
  estimates: Record<string, Estimates>; // 과제별 예상 걸리는 시간(초). 화면 불러오기와 따로 받고, 못 받으면 없다(남은 시간 줄만 빠진다)
  glossary: GlossaryTerm[]; // 용어 풀이. 화면 불러오기와 따로 받고, 못 받으면 비어 있다(표시만 빠진다)
  sessions: SessionSummary[] | null; // 내 세션 목록. 목록 화면(홈·내 작업·결과물)에 새로 들어올 때마다 다시 받는다
  form: TaskForm | null; // 지금 과제의 입력 양식(요청 화면)
  session: SessionView | null;
  sessionOutdated: boolean; // 결과를 만들었거나 생성이 실패해 서버 세션이 바뀌었다. 다시 받아야 한다
  result: ResultView | null;
  version: VersionView | null; // 버전 보기·저장 완료 화면의 버전
  carry: { task: string; key: string; context: SessionContext } | null; // 이어 갈 이전 작업에서 가져올 내용 미리보기(요청 화면)
  evidence: { sessionId: string; items: EvidenceItem[] } | null; // 근거 검토 화면의 자료
  nextTasks: { sessionId: string; version: number; items: NextTaskItem[] } | null; // 과제 고르기 목록(그 결과 버전에서 이어 갈 과제)
  media: { sessionId: string; view: MediaJobsView } | null; // 이 세션의 이미지 작업 목록(결과 화면의 이미지 패널). 화면 불러오기와 따로 받는다
  assets: Images; // 결과 이미지(asset_id → data URL). 화면 불러오기와 따로 받는다
  drafts: Record<string, string>; // 쓰다 만 글: 과제별 요청 글(키=과제)과 입력 초안(키=lib/drafts의 answerDraftKey 등)
  notices: Record<string, boolean>; // 과제별 외부 전송 고지 확인(세션을 만들 때 서버에 알린다)
  guideSeen: Record<string, boolean>; // 과제별 소개를 본 적이 있는지(키가 없으면 아직 읽지 않았다). false면 요청 화면이 소개 창을 자동으로 연다
  inflight: Inflight | null;
  stalled: string | null; // 실패한 불러오기(loadKey). 같은 화면에서는 다시 부르지 않는다
  exporting: boolean; // 내려받을 문서를 만드는 중(다시 누르면 경고만 한다)
  toast: string | null;
};

export type Action =
  | { type: "guideSeenLoaded"; task: string; seen: boolean }
  | { type: "guideClosed"; task: string }
  | { type: "navigated"; route: Route }
  | { type: "requested"; seq: number; load: string | null; generating: GenerationKind | null; startedAt: number }
  | { type: "failed"; seq: number; message: string; outdatesSession: boolean; next: Route | null }
  | { type: "tasksLoaded"; seq: number; tasks: TaskSummary[] }
  | { type: "sessionsLoaded"; seq: number; sessions: SessionSummary[] }
  | { type: "formLoaded"; seq: number; form: TaskForm }
  | { type: "sessionLoaded"; seq: number; session: SessionView; next: Route | null; noticeConsumed: string | null; notice: string | null; clearedDraft?: string } // clearedDraft: 보내기가 성공해 비울 입력 초안 키. noticeConsumed: 세션을 새로 만든 과제(그 과제의 안내 확인을 지운다)
  | { type: "resultLoaded"; seq: number; result: ResultView; next: Route | null; outdatesSession: boolean; notice: string | null; clearedDraft?: string }
  | { type: "versionLoaded"; seq: number; version: VersionView }
  | { type: "versionSaved"; seq: number; version: VersionView; next: Route | null }
  | { type: "sessionDeleted"; seq: number; sessionId: string; notice: string }
  | { type: "summaryChanged"; seq: number; summary: SessionSummary; notice: string }
  | { type: "nextTasksLoaded"; seq: number; sessionId: string; version: number; items: NextTaskItem[] }
  | { type: "sessionFinished"; seq: number; session: SessionView; notice: string }
  | { type: "carryLoaded"; seq: number; task: string; key: string; context: SessionContext }
  | { type: "evidenceLoaded"; seq: number; sessionId: string; items: EvidenceItem[] }
  | { type: "mediaLoaded"; sessionId: string; view: MediaJobsView } // 요청 번호 없이: 조회는 버튼을 막지 않고, 지금 보는 세션이 아니면 버린다
  | { type: "mediaRequested"; seq: number; sessionId: string; job: MediaJob }
  | { type: "imageInserted"; seq: number; jobId: string; result: ResultView; notice: string }
  | { type: "assetRequested"; assetId: string }
  | { type: "assetLoaded"; assetId: string; url: string | null }
  | { type: "draftChanged"; key: string; text: string }
  | { type: "noticeChanged"; task: string; acknowledged: boolean }
  | { type: "noticed"; message: string }
  | { type: "toastClosed" }
  | { type: "exportStarted" }
  | { type: "exportFinished"; message: string }
  | { type: "glossaryLoaded"; glossary: GlossaryTerm[] }
  | { type: "estimatesLoaded"; task: string; estimates: Estimates }
  | { type: "retried" };

type Settled = Exclude<Extract<Action, { seq: number }>, { type: "requested" }>;

export function initialState(route: Route): AppState {
  return {
    route,
    tasks: null,
    estimates: {},
    glossary: [],
    sessions: null,
    form: null,
    session: null,
    sessionOutdated: false,
    result: null,
    version: null,
    evidence: null,
    carry: null,
    nextTasks: null,
    media: null,
    assets: {},
    drafts: {},
    notices: {},
    guideSeen: {},
    inflight: null,
    stalled: null,
    exporting: false,
    toast: null,
  };
}

export function isBusy(state: AppState): boolean {
  return state.inflight !== null;
}

/** 앱 상태는 여기서만 바뀐다(순수). 응답은 지금 기다리는 요청(inflight.seq)의 것일 때만 받는다. */
export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "navigated":
      return navigate(state, action.route);
    case "requested":
      // 버튼 요청은 이전 알림을 지운다. 불러오기는 지우지 않는다(생성 실패 알림 뒤 곧바로 세션을 다시 받는다)
      return { ...state, inflight: { seq: action.seq, load: action.load, generating: action.generating, startedAt: action.startedAt }, toast: action.load === null ? null : state.toast };
    case "draftChanged":
      return { ...state, drafts: { ...state.drafts, [action.key]: action.text } };
    case "guideSeenLoaded":
      return { ...state, guideSeen: { ...state.guideSeen, [action.task]: action.seen } };
    case "guideClosed":
      return { ...state, guideSeen: { ...state.guideSeen, [action.task]: true } };
    case "noticeChanged":
      return { ...state, notices: { ...state.notices, [action.task]: action.acknowledged } };
    case "noticed":
      return { ...state, toast: action.message };
    case "mediaLoaded":
      // 목록 조회는 세션 id로 가린다. 다른 세션으로 떠난 뒤 온 것은 버린다
      return action.sessionId === sessionIdOf(state.route)
        ? { ...state, media: { sessionId: action.sessionId, view: mergeMedia(state.media, action.sessionId, action.view) } }
        : state;
    case "assetRequested":
      return { ...state, assets: { ...state.assets, [action.assetId]: null } };
    case "assetLoaded":
      // 이미지는 id로 가려서 늦게 와도 맞는 자리에 들어간다. 다른 세션으로 떠난 뒤 온 것은 버린다
      return action.assetId in state.assets ? { ...state, assets: { ...state.assets, [action.assetId]: action.url } } : state;
    case "glossaryLoaded":
      return { ...state, glossary: action.glossary };
    case "estimatesLoaded":
      return { ...state, estimates: { ...state.estimates, [action.task]: action.estimates } };
    case "toastClosed":
      return { ...state, toast: null };
    case "exportStarted":
      return { ...state, exporting: true };
    case "exportFinished":
      return { ...state, exporting: false, toast: action.message };
    case "retried":
      return { ...state, stalled: null };
    default: {
      const inflight = state.inflight;
      if (inflight === null || inflight.seq !== action.seq) return state;
      return settle({ ...state, inflight: null }, inflight, action);
    }
  }
}

/**
 * 화면 이동. 과제·세션 묶음(contextOf)을 떠나면 기다리던 요청의 응답을 버리고, 다른 과제·세션의 데이터는 비운다.
 * 목록 화면에 새로 들어오면 내 세션 목록을 다시 받는다(그사이 답하거나 저장했을 수 있다).
 */
function navigate(state: AppState, route: Route): AppState {
  if (toHash(route) === toHash(state.route)) return state;
  const sessionId = sessionIdOf(route);
  const sameSession = state.session !== null && state.session.session_id === sessionId;
  return {
    ...state,
    route,
    inflight: contextOf(route) === contextOf(state.route) ? state.inflight : null,
    stalled: null,
    sessions: isListRoute(route) && !isListRoute(state.route) ? null : state.sessions,
    form: state.form !== null && state.form.task_type === taskOf(route) ? state.form : null,
    session: sameSession ? state.session : null,
    sessionOutdated: sameSession && state.sessionOutdated,
    result: state.result !== null && state.result.session_id === sessionId ? state.result : null,
    version: sameVersion(state.version, route) ? state.version : null,
    evidence: state.evidence !== null && state.evidence.sessionId === sessionId ? state.evidence : null,
    carry: keepCarry(state.carry, route),
    nextTasks: keepNextTasks(state.nextTasks, route),
    media: state.media !== null && state.media.sessionId === sessionId ? state.media : null,
    assets: sameSession ? state.assets : {},
  };
}

/**
 * 받은 이미지 작업 목록. 조회가 요청보다 먼저 떠나 늦게 오면 방금 요청한 작업이 빠져 있을 수 있어,
 * 지금 목록에만 있는 작업은 앞에 남긴다(서버는 작업을 지우지 않는다).
 */
function mergeMedia(current: AppState["media"], sessionId: string, incoming: MediaJobsView): MediaJobsView {
  if (current === null || current.sessionId !== sessionId) return incoming;
  const known = new Set(incoming.jobs.map((job) => job.id));
  const newer = current.view.jobs.filter((job) => !known.has(job.id));
  return newer.length === 0 ? incoming : { ...incoming, jobs: [...newer, ...incoming.jobs] };
}

/** 이미지 작업을 요청해 받은 새 작업을 목록 맨 앞에 넣고 오늘 만든 수를 늘린다(그 세션의 목록을 이미 받았을 때만). */
function withRequestedJob(media: AppState["media"], sessionId: string, job: MediaJob): AppState["media"] {
  if (media === null || media.sessionId !== sessionId) return media;
  return { sessionId, view: { ...media.view, jobs: [job, ...media.view.jobs], used_today: media.view.used_today + 1 } };
}

/** 그 작업이 결과에 들어가 만든 버전을 적는다. */
function withInsertedJob(media: AppState["media"], jobId: string, version: number): AppState["media"] {
  if (media === null) return media;
  return { ...media, view: { ...media.view, jobs: media.view.jobs.map((job) => (job.id === jobId ? { ...job, inserted_version: version } : job)) } };
}

/** 같은 과제의 요청 화면으로 옮기면 미리보기를 둔다. */
function keepCarry(carry: AppState["carry"], route: Route): AppState["carry"] {
  const task = taskOf(route);
  return carry !== null && carry.task === task ? carry : null;
}

/** 과제 고르기 목록은 같은 세션 안에서는 두고, 다른 버전의 과제 고르기로 가면 버린다. */
function keepNextTasks(nextTasks: AppState["nextTasks"], route: Route): AppState["nextTasks"] {
  if (nextTasks === null || sessionIdOf(route) !== nextTasks.sessionId) return null;
  return route.name === "next" && route.version !== nextTasks.version ? null : nextTasks;
}

/** 이동한 주소가 지금 들고 있는 버전을 보는 주소인지. */
function sameVersion(version: VersionView | null, route: Route): boolean {
  return (
    version !== null &&
    (route.name === "version" || route.name === "saved") &&
    version.session_id === route.sessionId &&
    version.version.version === route.version
  );
}

/** 키의 초안을 뺀 목록(키가 없으면 그대로). 빈 글을 남기지 않고 빼야 고치기 화면이 지금 값으로 다시 채워진다. */
function withoutDraft(drafts: Record<string, string>, key: string | undefined): Record<string, string> {
  if (key === undefined || !(key in drafts)) return drafts;
  const { [key]: _removed, ...rest } = drafts;
  return rest;
}

function settle(done: AppState, inflight: Inflight, action: Settled): AppState {
  switch (action.type) {
    case "failed":
      return {
        ...done,
        route: action.next ?? done.route,
        toast: action.message,
        stalled: inflight.load ?? done.stalled,
        sessionOutdated: done.sessionOutdated || action.outdatesSession,
      };
    case "tasksLoaded":
      return { ...done, tasks: action.tasks };
    case "sessionsLoaded":
      return { ...done, sessions: action.sessions };
    case "formLoaded":
      return { ...done, form: action.form };
    case "sessionLoaded":
      return {
        ...done,
        route: action.next ?? done.route,
        session: action.session,
        sessionOutdated: false,
        // 세션을 새로 만들 때마다 안내를 새로 확인한다(기존 세션 열기·답하기는 확인을 그대로 둔다)
        notices: action.noticeConsumed === null ? done.notices : { ...done.notices, [action.noticeConsumed]: false },
        result: matchingResult(done.result, action.session),
        drafts: withoutDraft(done.drafts, action.clearedDraft),
        toast: action.notice ?? done.toast,
      };
    case "resultLoaded":
      return {
        ...done,
        route: action.next ?? done.route,
        result: action.result,
        sessionOutdated: done.sessionOutdated || action.outdatesSession,
        drafts: withoutDraft(done.drafts, action.clearedDraft),
        toast: action.notice ?? done.toast,
      };
    case "sessionDeleted": {
      const current = done.session?.session_id === action.sessionId;
      return {
        ...done,
        sessions: done.sessions && done.sessions.filter((item) => item.session_id !== action.sessionId),
        session: current ? null : done.session,
        result: current ? null : done.result,
        version: current ? null : done.version,
        evidence: current ? null : done.evidence,
        nextTasks: current ? null : done.nextTasks,
        media: current ? null : done.media,
        carry: done.carry !== null && carryIsFrom(done.carry.key, action.sessionId) ? null : done.carry,
        toast: action.notice,
      };
    }
    case "summaryChanged": {
      // 이름·저장 표시가 낡지 않게, 지금 보던 작업이면 다음에 다시 받는다
      const current = done.session?.session_id === action.summary.session_id;
      return {
        ...done,
        sessions: done.sessions && done.sessions.map((item) => (item.session_id === action.summary.session_id ? action.summary : item)),
        session: current ? null : done.session,
        result: current ? null : done.result,
        version: current ? null : done.version,
        evidence: current ? null : done.evidence,
        nextTasks: current ? null : done.nextTasks,
        media: current ? null : done.media,
        toast: action.notice,
      };
    }
    case "mediaRequested":
      return { ...done, media: withRequestedJob(done.media, action.sessionId, action.job) };
    case "imageInserted": {
      // 이미지 넣기는 근거 반영처럼 세션(답·보완 정보·최신 여부)을 바꾸지 않는다
      const next = settle(done, inflight, { type: "resultLoaded", seq: action.seq, result: action.result, next: null, outdatesSession: false, notice: action.notice });
      return { ...next, media: withInsertedJob(next.media, action.jobId, action.result.version.version) };
    }
    case "nextTasksLoaded":
      return { ...done, nextTasks: { sessionId: action.sessionId, version: action.version, items: action.items } };
    case "sessionFinished":
      // 저장 표시가 바뀌었으니 결과는 다시 받고, 결과물 목록은 새로 받는다
      // 이동은 navigate를 거쳐 stalled·목록·이미지 같은 남은 값도 정리한다. 받은 세션은 그대로 둔다(다시 열 때 마무리 표시가 맞다)
      return { ...navigate(done, { name: "documents" }), session: action.session, sessionOutdated: false, result: null, version: null, sessions: null, toast: action.notice };
    case "carryLoaded":
      return { ...done, carry: { task: action.task, key: action.key, context: action.context } };
    case "evidenceLoaded":
      return { ...done, evidence: { sessionId: action.sessionId, items: action.items } };
    case "versionLoaded":
      return { ...done, version: action.version };
    case "versionSaved":
      // 지금 결과의 저장 표시가 바뀌었으므로 결과는 다시 받는다
      return { ...done, route: action.next ?? done.route, version: action.version, result: null };
  }
}

/** 받은 세션에 맞는 결과만 남긴다(다른 세션이거나 결과가 없어졌으면 버린다). */
function matchingResult(result: ResultView | null, session: SessionView): ResultView | null {
  return result !== null && result.session_id === session.session_id && session.has_result ? result : null;
}
