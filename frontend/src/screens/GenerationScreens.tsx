import { useEffect, useRef } from "react";
import type { FlowItem } from "../api/types";
import { FlowSummary } from "../components/FlowSummary";
import { remainingView } from "../lib/remaining";
import { useClock } from "../lib/useClock";
import type { GenerationKind } from "../lib/remaining";

/** 초안 만드는 중. 서버가 끝까지 처리하는 요청이라 취소 버튼은 두지 않는다. */
export function GeneratingMain({ generation, startedAt, estimateSeconds, now }: { generation: GenerationKind; startedAt: number; estimateSeconds: number | null; now?: number }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const clock = useClock(now);
  const remaining = remainingView(startedAt, clock, estimateSeconds);
  const refining = generation === "refine";
  // 누른 버튼이 사라지므로 화면이 바뀌면 제목으로 초점을 옮긴다
  useEffect(() => heading.current?.focus(), []);
  return (
    <section className="card generation-card stack">
      <div className="spinner" aria-hidden="true" />
      <p className="small">{refining ? "고쳐 쓰는 중" : "초안 만드는 중"}</p>
      <h1 ref={heading} tabIndex={-1}>{refining ? "요청한 내용으로 초안을 고치고 있어요" : "답변을 바탕으로 초안을 정리하고 있어요"}</h1>
      <p className="muted" role="status">
        선택한 기준과 보완 정보를 확인하고 있어요. 잠시만 기다려 주세요.
      </p>
      {remaining && (
        <div className="remaining">
          <div className="progress" role="progressbar" aria-label="진행 정도" aria-valuemin={0} aria-valuemax={100} aria-valuenow={remaining.percent} aria-valuetext={remaining.text}>
            <span style={{ width: `${remaining.percent}%` }} />
          </div>
          <p className="small muted">{remaining.text}</p>
        </div>
      )}
      <div className="skeleton" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="small muted">입력 내용과 이전 결과는 그대로 유지돼요.</p>
    </section>
  );
}

export function GeneratingSide({ flow }: { flow: FlowItem[] }) {
  return (
    <section className="card side-card stack" aria-label="정리할 기준">
      <h2>정리할 기준</h2>
      <FlowSummary flow={flow} />
    </section>
  );
}

type FailedProps = {
  hasResult: boolean;
  busy: boolean;
  canGenerate: boolean;
  onRetry: () => void;
  onConfirm: () => void;
  onShowResult: () => void;
};

/**
 * 초안을 만들지 못했어요. 구체 사유는 알림으로 나가고, 여기서는 입력이 남아 있음을 알리고 다시 시도하게 한다.
 * 오류 설명과 입력 유지 안내를 먼저 모으고, 버튼은 카드 오른쪽 아래 한 줄에 둔다.
 * 순서는 디자이너 요청(12.05 2차 12 C05-error)을 따라 '다시 시도하기'(주) → '입력 내용 확인'(보조)이다.
 * 일반 규칙(보조 → 주, 주 버튼이 맨 뒤)과 다른 화면 하나뿐인 예외다. 이전 결과 보기는 그 뒤에 붙는다.
 */
export function FailedMain({ hasResult, busy, canGenerate, onRetry, onConfirm, onShowResult }: FailedProps) {
  return (
    <section className="card generation-card stack">
      <p className="small">초안 만들기</p>
      <h1>초안을 만들지 못했어요</h1>
      <div className="stack8 failed-notes">
        <p className="muted" role="alert">
          초안을 끝까지 만들지 못했어요. 입력한 내용은 그대로 있으니 다시 시도해 주세요.
        </p>
        <p className="small muted">입력 내용과 저장한 결과는 삭제되지 않았어요.</p>
        {!canGenerate && <p className="small muted">지금은 다시 만들 수 없어요. 잠시 뒤에 다시 시도해 주세요.</p>}
      </div>
      <div className="state-actions failed-actions">
        <button type="button" className="btn primary" disabled={busy || !canGenerate} onClick={onRetry}>
          다시 시도하기
        </button>
        <button type="button" className="btn" disabled={busy} onClick={onConfirm}>
          입력 내용 확인
        </button>
        {hasResult && (
          <button type="button" className="btn" disabled={busy} onClick={onShowResult}>
            이전 결과 보기
          </button>
        )}
      </div>
    </section>
  );
}

export function FailedSide({ flow }: { flow: FlowItem[] }) {
  return (
    <section className="card side-card stack" aria-label="유지된 답변">
      <h2>유지된 답변</h2>
      <FlowSummary flow={flow} />
    </section>
  );
}
