import { headerSteps } from "../lib/shell";
import type { Phase } from "../lib/shell";

export type HeaderProps = {
  project: string | null;
  phase: Phase | null;
  onPickTask: () => void;
  pickDisabled?: boolean;
  /** 단계가 없을 때 보이는 안내(기본은 코칭 시작 안내). */
  hint?: string;
};

export function Header({ project, phase, onPickTask, pickDisabled = false, hint = "하고 싶은 작업 하나부터 시작하세요." }: HeaderProps) {
  const steps = headerSteps(phase);
  return (
    <header className="app-header">
      <div className="header-logo">
        <div className="header-brand">창작자 AX</div>
        <div className="header-tagline">창작자를 위한 AI 코칭</div>
      </div>
      <div className="header-context">
        <div className="header-project">{project ?? "내 창작 작업 공간"}</div>
        <div className="header-steps">
          {steps.length === 0
            ? hint
            : steps.map(({ label, current }, i) => (
                <span key={label} className={current ? "header-step is-current" : "header-step"}>
                  {`${i + 1} ${label}`}
                </span>
              ))}
        </div>
        <button type="button" className="btn" disabled={pickDisabled} onClick={onPickTask}>
          과제 선택
        </button>
      </div>
    </header>
  );
}
