import type { StepState } from "../lib/flowView";

/** Coaching / Step indicator(1348:10354): 완료=체크+연한 배경, 진행 중=블루+흰 점, 대기=빈 원+테두리. 상태는 옆 글이 알리므로 장식으로 숨긴다. */
export function StepIndicator({ state }: { state: StepState }) {
  return (
    <span className={`step-indicator is-${state}`} aria-hidden="true">
      {state === "complete" && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      )}
    </span>
  );
}
