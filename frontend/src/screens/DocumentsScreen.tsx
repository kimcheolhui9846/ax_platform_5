import type { JSX } from "react";

import type { SessionSummary } from "../api/types";
import { formatDate } from "../lib/format";
import { useFocusOnShrink } from "../lib/useFocusOnShrink";
import { savedDocuments, versionLine } from "../lib/sessions";
import { EmptyMain, EmptySide } from "./EmptyState";

type Props = {
  sessions: SessionSummary[];
  busy: boolean;
  onOpen: (sessionId: string, version: number) => void;
  onUnsave: (sessionId: string, version: number) => void;
};

const EMPTY_TITLE = "아직 저장한 결과가 없어요";
const EMPTY_BODY = "코칭을 진행하고 결과에서 '현재 버전 저장'을 눌러 주세요.";

/** 저장한 결과가 없을 때 오른쪽에 '작업 안내'와 '새 코칭'을 두는 패널. 결과가 있으면 null(패널 자체를 그리지 않는다). */
export function documentsSide(sessions: SessionSummary[], onNewCoaching: () => void): JSX.Element | null {
  return savedDocuments(sessions).length === 0 ? <EmptySide guide="저장한 버전을 골라 다시 확인하세요." onNewCoaching={onNewCoaching} /> : null;
}

/** 결과물: 저장한 버전을 최근에 만든 순서로. */
export function DocumentsScreen({ sessions, busy, onOpen, onUnsave }: Props) {
  const documents = savedDocuments(sessions);
  const heading = useFocusOnShrink(documents.length);
  if (documents.length === 0) return <EmptyMain title={EMPTY_TITLE} body={EMPTY_BODY} headingRef={heading} />;
  return (
    <section className="list stack">
      <p className="small">MY DOCUMENTS</p>
      <h1 ref={heading} tabIndex={-1} className="screen-title">결과 보관함</h1>
      <p className="muted">저장한 버전을 골라 다시 확인하세요.</p>
      {documents.map(({ session, version }) => (
          <article key={`${session.session_id}-${version.version}`} className="card listitem">
            <div className="grow stack8">
              <div className="row">
                <h2>{session.name}</h2>
                {session.finished && <span className="small">마무리</span>}
              </div>
              <p className="muted">{`${session.title} 초안 · V${version.version}`}</p>
              <p className="small muted">{`${versionLine(version)} · ${formatDate(version.created_at)}`}</p>
            </div>
            <div className="item-buttons">
              <button type="button" className="btn" onClick={() => onOpen(session.session_id, version.version)}>
                이 버전 열기 →
              </button>
              <button
                type="button"
                className="btn compact"
                aria-label={`${session.name} V${version.version} 결과 보관함에서 빼기`}
                disabled={busy} onClick={() => onUnsave(session.session_id, version.version)}>
                결과 보관함에서 빼기
              </button>
            </div>
          </article>
        ))}
    </section>
  );
}
