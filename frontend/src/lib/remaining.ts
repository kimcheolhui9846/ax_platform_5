/** 생성 요청의 종류. 예상 시간도 종류별로 따로 둔다. */
export type GenerationKind = "generate" | "refine";

export type RemainingView = { text: string; percent: number };

const STEP_SECONDS = 5;
const MAX_PERCENT = 95;
const SECONDS_PER_MINUTE = 60;
const OVER_TEXT = "예상보다 조금 더 걸려요. 거의 다 됐어요.";
const LONG_TEXT = "예상보다 오래 걸리고 있어요. 입력한 내용은 그대로 있어요.";

/** [순수] 남은 초를 5초 단위로 내림(최소 5초)해 '40초'·'1분 30초'·'2분'으로. */
export function durationText(seconds: number): string {
  const rounded = Math.max(STEP_SECONDS, Math.floor(seconds / STEP_SECONDS) * STEP_SECONDS);
  if (rounded < SECONDS_PER_MINUTE) return `${rounded}초`;
  const minutes = Math.floor(rounded / SECONDS_PER_MINUTE);
  const rest = rounded % SECONDS_PER_MINUTE;
  return rest === 0 ? `${minutes}분` : `${minutes}분 ${rest}초`;
}

/**
 * [순수] 생성 중 화면의 남은 시간 문구와 진행 막대 값.
 * 예상을 모르면 null(문구도 막대도 그리지 않는다). 시각은 밀리초.
 */
export function remainingView(startedAt: number, now: number, estimateSeconds: number | null): RemainingView | null {
  if (estimateSeconds === null) return null;
  const elapsed = Math.max(0, (now - startedAt) / 1000);
  if (elapsed >= estimateSeconds * 2) return { text: LONG_TEXT, percent: MAX_PERCENT };
  if (elapsed > estimateSeconds) return { text: OVER_TEXT, percent: MAX_PERCENT };
  const percent = Math.min(MAX_PERCENT, Math.floor((elapsed / estimateSeconds) * 100));
  return { text: `예상 남은 시간 약 ${durationText(estimateSeconds - elapsed)}`, percent };
}
