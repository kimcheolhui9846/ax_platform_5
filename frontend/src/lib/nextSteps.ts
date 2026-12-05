import type { NextTaskItem, SessionView } from "../api/types";

/** 결과·저장 완료 화면의 '다음에 할 일' 세 갈래. */
export type NextStep = { action: "finish" | "refine" | "other"; label: string; primary: boolean; disabled: boolean; hint: string | null; status: boolean }; // status: 버튼이 아니라 상태 글로 보인다(마무리했어요)

export const FINISH_STALE_HINT = "바뀐 기준으로 결과를 먼저 다시 만들어야 마무리할 수 있어요.";
export const FINISH_OLD_VERSION_HINT = "최신 버전에서 마무리할 수 있어요.";
export const FINISHED_NOTICE = "이 과제를 마무리했어요. 결과 보관함에서 다시 볼 수 있어요.";
export const REFINE_REQUEST_MAX = 500; // 백엔드 RefineRequest와 같다

/**
 * [순수] 세 갈래 버튼. 마무리는 결과가 최신일 때만(낡은 결과는 저장할 수 없다).
 * 주 버튼은 한 번에 하나다: 저장 전에는 '현재 버전 저장'(saveButton)이라 세 갈래는 모두 보조다. 저장한 뒤에도 마무리는 테두리 보조 버튼이고(12.05 05), 마무리한 뒤에는 마무리가 상태 글이 되고 다른 과제가 주 버튼이다.
 * 지금 보는 버전의 저장 여부는 더 이상 주 버튼을 정하지 않는다(저장 뒤에도 마무리는 보조 버튼).
 * shownIsLatest는 지금 보는 버전이 마지막 버전인지다. 마무리는 늘 마지막 버전에 걸리므로 지난 버전을 보는 중에는 막는다.
 */
export function nextSteps(session: Pick<SessionView, "finished" | "result_stale">, busy: boolean, shownIsLatest: boolean, _shownSaved: boolean): NextStep[] {
  const finish: NextStep = session.finished
    ? { action: "finish", label: "마무리했어요", primary: false, disabled: true, hint: null, status: true }
    : {
        action: "finish",
        label: "이 과제 마무리",
        primary: false,
        disabled: busy || session.result_stale || !shownIsLatest,
        hint: !shownIsLatest ? FINISH_OLD_VERSION_HINT : session.result_stale ? FINISH_STALE_HINT : null,
        status: false,
      };
  return [
    finish,
    { action: "refine", label: "이 과제 더 보완하기", primary: false, disabled: busy, hint: null, status: false },
    { action: "other", label: "다른 과제로 이어가기", primary: session.finished, disabled: busy, hint: null, status: false },
  ];
}

/** 보완 메뉴의 방법 하나('고쳐 달라고 말하기'는 메뉴 위 입력 칸이라 여기 없다). */
export type RefineItem = {
  action: "deepen" | "change_answers" | "supplements" | "edit_text" | "evidence" | "continue" | "regenerate";
  label: string;
  description: string;
  disabled: boolean;
};

export type RefineInput = {
  busy: boolean;
  canGenerate: boolean;
  resultStale: boolean; // 낡은 결과의 다시 만들기는 본문 배너가 맡으므로 메뉴에 없다
  hasEditableAnswer: boolean;
  supplementCount: number; // 이 과제의 미확인 정보 항목 수(0이면 메뉴에 없다)
  evidenceSources: number; // 이 과제의 근거 자료 수(0이면 메뉴에 없다)
};

/** [순수] 보완 메뉴 항목. 이 과제에 없는 방법은 빼고, 지금 쓸 수 없는 방법은 막는다. */
export function refineItems(input: RefineInput): RefineItem[] {
  const { busy } = input;
  const items: (RefineItem | null)[] = [
    { action: "deepen", label: "질문 더 받기", description: "아직 묻지 않은 내용을 더 물어봐요. 답한 뒤 초안을 다시 만들어요.", disabled: busy || !input.canGenerate },
    { action: "change_answers", label: "답 고치기", description: "이미 한 답을 바꿔요.", disabled: busy || !input.hasEditableAnswer },
    input.supplementCount > 0
      ? { action: "supplements", label: "보완 정보 채우기", description: "확인하지 못한 정보를 직접 적어요.", disabled: busy }
      : null,
    { action: "edit_text", label: "문구 직접 고치기", description: "결과 글을 직접 바꿔요. AI를 부르지 않아요.", disabled: busy },
    input.evidenceSources > 0
      ? { action: "evidence", label: "근거 자료 검토", description: "참고 자료로 결과를 점검해요.", disabled: busy }
      : null,
    { action: "continue", label: "질문 이어 가기", description: "남은 질문이 있으면 이어서 물어봐요.", disabled: busy },
    input.resultStale
      ? null
      : { action: "regenerate", label: "초안 다시 만들기", description: "지금 기준으로 초안을 새로 만들어요. 새 버전으로 쌓여요.", disabled: busy || !input.canGenerate },
  ];
  return items.filter((item): item is RefineItem => item !== null);
}

/** 과제 고르기 목록의 행. */
export type NextTaskRow = { taskType: string; title: string; description: string; carried: string; started: boolean; startedSessionId: string | null; actionLabel: string; actionName: string }; // actionName: 화면 읽기 도구용 버튼 이름(과제 이름 포함)

/** [순수] 과제 고르기 행. 이미 이어 온 과제는 그 작업으로 이어서 간다. */
export function nextTaskRows(items: NextTaskItem[]): NextTaskRow[] {
  return items.map((item) => {
    const actionLabel = item.started_session_id !== null ? "이어서 하기" : "이 결과로 시작";
    return {
      taskType: item.task_type,
      title: item.title,
      description: item.description,
      carried: item.carried_count > 0 ? `가져올 수 있는 내용 ${item.carried_count}개` : "가져올 내용이 없어요",
      started: item.started_session_id !== null,
      startedSessionId: item.started_session_id,
      actionLabel,
      actionName: `${item.title}: ${actionLabel}`,
    };
  });
}
