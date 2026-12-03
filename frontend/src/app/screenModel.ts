import type {
  EvidenceItem,
  MediaJobsView,
  NextTaskItem,
  Question,
  ResultSection,
  ResultView,
  SessionContext,
  SessionSummary,
  SessionView,
  TaskForm,
  TaskSummary,
  VersionView,
} from "../api/types";
import { sectionText } from "../lib/document";
import type { GenerationKind } from "../lib/remaining";
import type { Images } from "../lib/document";
import { answerDraftKey, refineDraftKey, reviseDraftKey, sectionDraftKey } from "../lib/drafts";
import { carryKey } from "../lib/carry";
import { isEditable } from "../lib/flowView";
import type { EditableFlowItem } from "../lib/flowView";
import type { AppState } from "./state";

/** 결과 화면의 이미지 패널 값. now는 미리보기가 시각을 고정할 때만. */
export type MediaModel = { view: MediaJobsView; estimateSeconds: number | null; now?: number };

/** 지금 그릴 화면과 그 화면에 필요한 값. 화면은 이 값만 보고 그린다. */
export type ScreenModel =
  | { kind: "loading" }
  | { kind: "unavailable" }
  | { kind: "home"; tasks: TaskSummary[]; sessions: SessionSummary[] }
  | { kind: "guide" }
  | { kind: "work"; sessions: SessionSummary[] }
  | { kind: "documents"; sessions: SessionSummary[] }
  | { kind: "request"; task: TaskSummary; form: TaskForm; draft: string; context: SessionContext | null; carryFailed: boolean; noticeAcknowledged: boolean; guideAutoOpen: boolean }
  | { kind: "question"; task: TaskSummary; session: SessionView; question: Question; draft: string; draftKey: string; helpOpen: boolean }
  | { kind: "revise"; task: TaskSummary; session: SessionView; item: EditableFlowItem; draft: string; draftKey: string }
  | { kind: "generating"; task: TaskSummary; session: SessionView; generation: GenerationKind; startedAt: number; estimateSeconds: number | null; now?: number } // now: 미리보기가 시각을 고정할 때만
  | { kind: "failed"; task: TaskSummary; session: SessionView }
  | { kind: "confirm"; task: TaskSummary; session: SessionView }
  | { kind: "result"; task: TaskSummary; session: SessionView; result: ResultView | null; images: Images; media?: MediaModel }
  | { kind: "edit"; task: TaskSummary; session: SessionView; result: ResultView; section: ResultSection; images: Images; draft: string; draftKey: string }
  | { kind: "evidence"; task: TaskSummary; session: SessionView; result: ResultView; items: EvidenceItem[] }
  | { kind: "refine"; task: TaskSummary; session: SessionView; result: ResultView; draft: string; draftKey: string }
  | { kind: "next"; task: TaskSummary; session: SessionView; version: number; items: NextTaskItem[] }
  | { kind: "saved"; task: TaskSummary; session: SessionView; version: VersionView; images: Images }
  | { kind: "version"; task: TaskSummary; session: SessionView; version: VersionView; images: Images };

const LOADING: ScreenModel = { kind: "loading" };

/** [순수] 이 화면의 보내기 전 입력 초안 키(입력 칸이 없는 화면이면 null). */
export function inputDraftKey(model: ScreenModel): string | null {
  return model.kind === "question" || model.kind === "revise" || model.kind === "edit" || model.kind === "refine" ? model.draftKey : null;
}

/** [순수] 지금 그릴 화면. 데이터가 모자라면 loading, 불러오기가 실패했으면 unavailable이다. */
export function screenModel(state: AppState): ScreenModel {
  const model = resolve(state);
  return model.kind === "loading" && state.stalled !== null ? { kind: "unavailable" } : model;
}

function resolve(state: AppState): ScreenModel {
  const { route } = state;
  switch (route.name) {
    case "home": {
      // 내 세션 목록을 못 받았어도 홈은 이어하기 없이 연다(새 과제는 시작할 수 있다)
      const sessions = state.sessions ?? (state.stalled === "sessions" ? [] : null);
      return state.tasks === null || sessions === null ? LOADING : { kind: "home", tasks: state.tasks, sessions };
    }
    case "guide":
      return { kind: "guide" };
    case "inventory":
      return LOADING; // 재고 화면은 App이 따로 그린다
    case "work":
    case "documents":
      if (state.sessions === null) return LOADING;
      return route.name === "work" ? { kind: "work", sessions: state.sessions } : { kind: "documents", sessions: state.sessions };
    case "request": {
      const task = findTask(state.tasks, route.task);
      if (task === null || state.form === null || state.form.task_type !== route.task) return LOADING;
      // 이어 가는 화면은 가져올 내용 미리보기가 올 때까지 기다린다. 못 받았으면 가져오지 않고 계속할 수 있게 연다
      const from = route.from;
      const key = from !== null ? carryKey(route.task, from) : null;
      const loaded = key !== null && state.carry?.key === key;
      const carryFailed = key !== null && !loaded && state.stalled === `carry:${key}`;
      if (key !== null && !loaded && !carryFailed) return LOADING;
      const context = loaded ? (state.carry?.context ?? null) : null;
      const data = { task, form: state.form, draft: state.drafts[route.task] ?? "", context, carryFailed, noticeAcknowledged: state.notices[route.task] === true };
      return { kind: "request", ...data, guideAutoOpen: state.guideSeen[route.task] === false };
    }
    default: {
      const session = state.session;
      if (session === null || session.session_id !== route.sessionId) return LOADING;
      const task = findTask(state.tasks, session.task_type);
      if (task === null) return LOADING;
      // 초안을 만드는 동안은 어느 세션 화면이든 생성 중 화면이다(주소는 그대로)
      const inflight = state.inflight;
      if (inflight?.generating) {
        const estimateSeconds = state.estimates[session.task_type]?.[inflight.generating] ?? null;
        return { kind: "generating", task, session, generation: inflight.generating, startedAt: inflight.startedAt, estimateSeconds };
      }
      if (route.name === "failed") return { kind: "failed", task, session };
      if (route.name === "next") {
        const list = state.nextTasks;
        const loaded = list !== null && list.sessionId === session.session_id && list.version === route.version;
        return loaded ? { kind: "next", task, session, version: route.version, items: list.items } : LOADING;
      }
      if (route.name === "version" || route.name === "saved") {
        const version = state.version;
        const loaded = version !== null && version.session_id === session.session_id && version.version.version === route.version;
        if (!loaded) return LOADING;
        // 저장하지 않은 번호로 저장 완료 주소를 열었으면(직접 입력·북마크) 버전 보기로 보여 준다
        const saved = route.name === "saved" && version.version.saved;
        return saved ? { kind: "saved", task, session, version, images: state.assets }
          : { kind: "version", task, session, version, images: state.assets };
      }
      if (route.name === "result" || route.name === "edit" || route.name === "evidence" || route.name === "refine") {
        const result = state.result !== null && state.result.session_id === session.session_id ? state.result : null;
        // 첫 생성 직후에는 세션을 다시 받기 전이라 has_result가 아직 false다: 받은 결과가 이 세션 것이면 그것을 그린다
        if (!session.has_result && result === null) return { kind: "result", task, session, result: null, images: state.assets };
        if (result === null) return LOADING;
        if (route.name === "refine") {
          const draftKey = refineDraftKey(session.session_id, result.version.version);
          return { kind: "refine", task, session, result, draft: state.drafts[draftKey] ?? "", draftKey };
        }
        if (route.name === "evidence") {
          const evidence = state.evidence !== null && state.evidence.sessionId === session.session_id ? state.evidence : null;
          return evidence === null ? LOADING : { kind: "evidence", task, session, result, items: evidence.items };
        }
        // 없는 섹션 번호로 문구 수정 주소를 열었으면(직접 입력·지난 주소) 결과 화면으로 보여 준다
        const section = route.name === "edit" ? result.result.sections.find((s) => s.order === route.order) : undefined;
        const draftKey = sectionDraftKey(session.session_id, result.version.version, section?.order ?? 0);
        return section
          ? { kind: "edit", task, session, result, section, images: state.assets, draft: state.drafts[draftKey] ?? sectionText(section), draftKey }
          : { kind: "result", task, session, result, images: state.assets, media: mediaOf(state, task, session) };
      }
      if (route.name === "revise") {
        const item = session.flow.find((i) => i.question?.question_id === route.questionId);
        if (item !== undefined && isEditable(item)) {
          const draftKey = reviseDraftKey(session.session_id, item.question.question_id);
          return { kind: "revise", task, session, item, draft: state.drafts[draftKey] ?? item.answer ?? "", draftKey };
        }
      }
      if (route.name !== "confirm" && session.next_question !== null) {
        const question = session.next_question;
        const draftKey = answerDraftKey(session.session_id, question.question_id);
        return { kind: "question", task, session, question, draft: state.drafts[draftKey] ?? "", draftKey, helpOpen: false };
      }
      return { kind: "confirm", task, session };
    }
  }
}

/** [순수] 이미지 패널 값. 이 과제에서 이미지를 쓸 수 있고 이 세션의 목록을 받았을 때만 있다(아니면 없음). */
function mediaOf(state: AppState, task: TaskSummary, session: SessionView): MediaModel | undefined {
  const media = state.media;
  if (!task.image || media === null || media.sessionId !== session.session_id) return undefined;
  return { view: media.view, estimateSeconds: state.estimates[session.task_type]?.image ?? null };
}

function findTask(tasks: TaskSummary[] | null, taskType: string): TaskSummary | null {
  return tasks?.find((t) => t.task_type === taskType) ?? null;
}
