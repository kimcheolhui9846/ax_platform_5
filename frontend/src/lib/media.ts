import type { MediaJob, MediaJobsView } from "../api/types";
import { durationText, remainingView } from "./remaining";
import type { RemainingView } from "./remaining";

export const MEDIA_POLL_MS = 3000;
const LOAD_ATTEMPTS = 2; // 처음 받기가 실패했을 때 포기하기까지 시도 횟수

export const IMAGE_BUTTON = "이미지 만들기";
export const IMAGE_CONFIRM_TITLE = "이미지를 만들까요?";
export const IMAGE_CONFIRM_ACTION = "만들기";
export const IMAGE_CONFIRM_CLOSE = "닫기";
export const LIMIT_TEXT = "오늘 만들 수 있는 이미지를 모두 만들었어요. 내일 다시 만들 수 있어요.";
export const IMAGE_INSERTED_NOTICE = "결과에 이미지를 넣었어요.";

const isActive = (job: MediaJob) => job.status === "queued" || job.status === "running";

/** [순수] 진행 중(대기·만드는 중) 작업이 있으면 다음 조회까지 밀리초, 없으면 null(조회를 멈춘다). */
export function mediaPollDelay(jobs: MediaJob[]): number | null {
  return jobs.some(isActive) ? MEDIA_POLL_MS : null;
}

/**
 * [순수] 이미지 작업 목록을 다음에 받을 때까지 밀리초(null이면 받지 않는다).
 * sessionId는 이미지 패널이 보이는 세션(아니면 null), jobs는 그 세션의 받은 목록(아직 없으면 null).
 * 처음 받기는 바로, 두 번 실패하면 그만두고, 받은 뒤에는 진행 중인 작업이 있을 때만 이어 받는다.
 */
export function mediaFetchDelay({ sessionId, jobs, failures }: { sessionId: string | null; jobs: MediaJob[] | null; failures: number }): number | null {
  if (sessionId === null) return null;
  if (jobs === null) return failures < LOAD_ATTEMPTS ? 0 : null;
  return mediaPollDelay(jobs);
}

/** [순수] 오늘 더 만들 수 있는 장수. */
export function mediaLeft(view: Pick<MediaJobsView, "daily_limit" | "used_today">): number {
  return Math.max(0, view.daily_limit - view.used_today);
}

/** [순수] 확인 창 본문. 예상 시간을 모르면 시간 문장을 뺀다. */
export function imageConfirmText(estimateSeconds: number | null, left: number): string {
  const time = estimateSeconds === null ? "" : ` 약 ${durationText(estimateSeconds)} 걸려요.`;
  return `결과의 첫 내용을 바탕으로 참고 이미지 한 장을 만들어요.${time} 오늘 ${left}장 더 만들 수 있어요.`;
}

export type MediaCard = {
  id: string;
  title: string;
  detail: string | null; // 실패 사유(서버 문구)
  remaining: RemainingView | null; // 대기·만드는 중일 때만
  assetId: string | null; // 미리보기로 보일 이미지
  action: { kind: "insert" | "retry"; label: string } | null;
};

/** [순수] 작업 하나의 카드. now는 밀리초. */
function cardOf(job: MediaJob, estimateSeconds: number | null, now: number): MediaCard {
  const base = { id: job.id, detail: null, remaining: null, assetId: null, action: null };
  if (isActive(job)) {
    const startedAt = Date.parse(job.started_at ?? job.created_at);
    return { ...base, title: "이미지를 만들고 있어요", remaining: remainingView(startedAt, now, estimateSeconds) };
  }
  if (job.status === "failed") {
    return { ...base, title: "이미지를 만들지 못했어요", detail: job.error, action: { kind: "retry", label: "다시 만들기" } };
  }
  const inserted = job.inserted_version !== null;
  return {
    ...base,
    title: inserted ? "결과에 넣었어요" : "이미지가 준비됐어요",
    assetId: job.asset_id,
    action: inserted ? null : { kind: "insert", label: "결과에 넣기" },
  };
}

/** [순수] 작업 목록(최근 것 먼저) → 카드 목록. */
export function mediaCards(view: MediaJobsView, estimateSeconds: number | null, now: number): MediaCard[] {
  return view.jobs.map((job) => cardOf(job, estimateSeconds, now));
}
