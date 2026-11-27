import { useId } from "react";

import type { NextStep } from "../lib/nextSteps";

type Props = { steps: NextStep[]; onAct: (action: NextStep["action"]) => void };

/** '다음에 할 일' 세 갈래(마무리·더 보완하기·다른 과제). 결과 화면과 저장 완료 화면이 같이 쓴다. */
export function NextSteps({ steps, onAct }: Props) {
  const hintId = useId();
  const labelId = `${hintId}-label`;
  return (
    <section className="stack8" aria-labelledby={labelId}>
      <p id={labelId} className="label">다음에 할 일</p>
      {steps.map((step) => (
        <div key={step.action} className="stack8">
          <button
            type="button"
            className={step.primary ? "btn primary full" : "btn full"}
            disabled={step.disabled}
            aria-describedby={step.hint ? `${hintId}-${step.action}` : undefined}
            onClick={() => onAct(step.action)}
          >
            {step.label}
          </button>
          {step.hint && (
            <p id={`${hintId}-${step.action}`} className="small muted">
              {step.hint}
            </p>
          )}
        </div>
      ))}
    </section>
  );
}
