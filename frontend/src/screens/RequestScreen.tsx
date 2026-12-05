import { useRef, useState } from "react";

import type { CoachingMode, SessionContext, TaskForm, TaskSummary } from "../api/types";
import { ChoiceCards } from "../components/ChoiceCards";
import { Composer } from "../components/Composer";
import { ContextBox } from "../components/ContextBox";
import { CarryFailedNotice } from "../components/CarryFailedNotice";
import { GuideDialog } from "../components/GuideDialog";
import { PrivacyToggle } from "../components/PrivacyToggle";
import { MODE_COPY, defaultMode } from "../lib/modes";
import { NOTICE_TEXT } from "../lib/privacy";

type Props = {
  task: TaskSummary;
  form: TaskForm;
  draft: string;
  context: SessionContext | null;
  carryFailed: boolean;
  acknowledged: boolean; // 외부 전송 안내를 확인했는지
  guideAutoOpen: boolean; // 처음 온 과제라 소개 창을 자동으로 연다
  busy: boolean;
  onPickTask: () => void; // 패널 맨 아래 '과제 선택'
  onGuideClosed: () => void;
  onAcknowledge: (acknowledged: boolean) => void;
  onExcludeContext: () => void;
  onChange: (text: string) => void;
  onStart: (mode: CoachingMode) => void;
  initialMode?: CoachingMode; // 미리보기에서 처음 고른 모드를 정한다
};

/** 01 내 요청: 하고 싶은 이야기를 쓰고 코칭 방식을 골라 시작한다. 글은 초안으로 남고, '코칭 시작'이 세션을 만든다. */
export function RequestScreen({ task, form, draft, context, carryFailed, acknowledged, guideAutoOpen, busy, onPickTask, onGuideClosed, onAcknowledge, onExcludeContext, onChange, onStart, initialMode }: Props) {
  const modes = form.modes.map((m) => m.mode);
  const [mode, setMode] = useState<CoachingMode>(initialMode ?? defaultMode(modes));
  const example = form.input_examples[0] ?? null;
  const [manual, setManual] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const open = guideAutoOpen || manual;
  const close = () => {
    setManual(false);
    onGuideClosed();
  };
  return (
    <section className="request stack">
      <div className="request-panel stack">
        <header className="request-head">
          <p className="small muted">01 / 내 요청</p>
          <h1>{`${task.title}에서 어떤 도움이 필요한가요?`}</h1>
          <button ref={opener} type="button" className="btn textbtn" onClick={() => setManual(true)}>
            이게 뭐예요?
          </button>
        </header>
        <GuideDialog title={task.title} guide={task.guide} open={open} onClose={close} opener={opener} />
        <p className="muted">질문이나 아이디어를 보내 주세요. 코칭 방식을 고르고 시작해요.</p>
        {carryFailed && <CarryFailedNotice busy={busy} onContinue={onExcludeContext} />}
        {context && <ContextBox context={context} busy={busy} outdated={false} onExclude={onExcludeContext} />}
        <Composer
          label="내 질문 · 의견"
          value={draft}
          placeholder={form.input_placeholder}
          rows={3}
          maxLength={2000}
          submitLabel={busy ? "코칭을 준비하는 중…" : "코칭 시작"}
          busy={busy}
          canSubmit={acknowledged && !carryFailed}
          hint={
            <div className="request-mode stack8">
              <ChoiceCards legend="코칭 방식" options={modes.map((m) => ({ value: m, label: MODE_COPY[m].name }))} value={mode} disabled={busy} onChange={setMode} />
              <p className="small muted">{`${MODE_COPY[mode].name} · ${MODE_COPY[mode].headline}`}</p>
            </div>
          }
          onChange={onChange}
          onSubmit={() => onStart(mode)}
        >
          <p className="small muted">짧게 적어도 괜찮아요.</p>
          {example && (
            <div className="request-example">
              <div className="stack8 grow">
                <p className="label">막막하다면 이렇게 시작해 보세요</p>
                <p>{example}</p>
              </div>
              <button type="button" className="btn" onClick={() => onChange(example)}>
                이 문장 넣기
              </button>
            </div>
          )}
        </Composer>
        <div className="request-notice stack8">
          <p className="label">외부 AI 전송 안내</p>
          <p>{NOTICE_TEXT}</p>
          <PrivacyToggle label="확인했어요" checked={acknowledged} onChange={onAcknowledge} />
        </div>
        <div className="request-footer">
          <button type="button" className="btn" disabled={busy} onClick={onPickTask}>
            과제 선택
          </button>
        </div>
      </div>
    </section>
  );
}
