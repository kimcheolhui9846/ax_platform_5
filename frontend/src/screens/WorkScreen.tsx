import type { JSX } from "react";

import type { SessionSummary } from "../api/types";
import { formatDate } from "../lib/format";
import { modeName } from "../lib/modes";
import { useFocusOnShrink } from "../lib/useFocusOnShrink";
import { stageLabel } from "../lib/sessions";
import { WorkItemActions } from "../components/WorkItemDialogs";
import { EmptyMain, EmptySide } from "./EmptyState";

type Props = {
  sessions: SessionSummary[];
  busy: boolean;
  onResume: (summary: SessionSummary) => void;
  onRename: (sessionId: string, name: string) => void;
  onDelete: (sessionId: string) => void;
};

/** 시작한 작업이 없을 때 오른쪽에 '작업 안내'와 '새 코칭'을 두는 패널. 작업이 있으면 null(패널 자체를 그리지 않는다). */
export function workSide(sessions: SessionSummary[], onNewCoaching: () => void): JSX.Element | null {
  return sessions.length === 0 ? <EmptySide guide="자동 저장된 단계부터 이어서 작업하세요." onNewCoaching={onNewCoaching} /> : null;
}

/** 내 작업: 세션마다 진행 단계와 이어서 작업하기. */
export function WorkScreen({ sessions, busy, onResume, onRename, onDelete }: Props) {
  const heading = useFocusOnShrink(sessions.length);
  if (sessions.length === 0) return <EmptyMain title="아직 시작한 작업이 없어요" body="과제를 고르고 요청을 보내면 여기에 모여요." headingRef={heading} />;
  return (
    <section className="list stack">
      <p className="small">MY WORK</p>
      <h1 ref={heading} tabIndex={-1} className="screen-title">코칭 작업실</h1>
      <p className="muted">자동 저장된 단계부터 이어서 작업하세요.</p>
      {sessions.map((summary) => (
          <article key={summary.session_id} className="card listitem">
            <div className="grow stack8">
              <div className="row">
                <h2>{`${summary.name} · ${summary.title}`}</h2>
                {summary.finished && <span className="small">마무리</span>}
              </div>
              <p className="muted">{`${modeName(summary.mode)} · ${stageLabel(summary)} · ${formatDate(summary.updated_at)}`}</p>
            </div>
            <div className="work-item-buttons">
              <button type="button" className="btn primary grow" onClick={() => onResume(summary)}>
                이어서 작업하기 →
              </button>
              <WorkItemActions
                summary={summary}
                busy={busy}
                onRename={(name) => onRename(summary.session_id, name)}
                onDelete={() => onDelete(summary.session_id)}
              />
            </div>
          </article>
        ))}
      <p className="small muted">작업은 이 브라우저의 익명 사용자로 서버에 저장돼요. 문서를 내려받으면 따로 보관할 수 있어요.</p>
    </section>
  );
}
