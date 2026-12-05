import { useId } from "react";
import type { JSX } from "react";
import type { GlossaryTerm, ResultView, SessionView, TaskSummary, VersionSummary } from "../api/types";
import { ContextOutdatedNote } from "../components/ContextOutdatedNote";
import { FlowSummary } from "../components/FlowSummary";
import { DownloadMenu } from "../components/DownloadMenu";
import { ResultDocument } from "../components/ResultDocument";
import { SupplementPanel } from "../components/SupplementPanel";
import { STALE_BANNER, STALE_SAVE_HINT, REGENERATE_ACTION, actionState, saveButton } from "../lib/actions";
import { documentContent } from "../lib/document";
import type { Images } from "../lib/document";
import type { SupplementProps } from "./EditScreen";
import type { DocumentFormat } from "../lib/documentFormats";

type MainProps = {
  task: TaskSummary;
  session: SessionView;
  result: ResultView | null;
  images: Images;
  glossary: GlossaryTerm[];
  busy: boolean;
  onConfirm: () => void;
  onRegenerate: () => void;
};

type BannerProps = { busy: boolean; canGenerate: boolean; onRegenerate: () => void };

/** 결과가 최신이 아님(답·보완 정보가 바뀜). 아래 문서는 바뀌기 전 결과다. */
export function StaleBanner({ busy, canGenerate, onRegenerate }: BannerProps) {
  return (
    <section className="stale-banner" role="status">
      <div className="stack8">
        <h2>{STALE_BANNER.title}</h2>
        <p>{STALE_BANNER.text}</p>
      </div>
      <button type="button" className="btn primary" disabled={busy || !canGenerate} onClick={onRegenerate}>
        {STALE_BANNER.action}
      </button>
    </section>
  );
}

/** 결과 문서. 아직 결과가 없으면 답변 확인으로 안내한다. */
export function ResultMain({ task, session, result, images, glossary, busy, onConfirm, onRegenerate }: MainProps) {
  if (result === null) {
    return (
      <section className="card confirm stack">
        <h1>아직 만든 결과가 없어요</h1>
        <p className="muted">답변을 확인하고 초안을 만들어 주세요.</p>
        <button type="button" className="btn primary" disabled={busy} onClick={onConfirm}>
          답변 확인으로
        </button>
      </section>
    );
  }
  const document = <ResultDocument {...documentContent(task, result, session.result_stale, images)} glossary={glossary} />;
  if (!session.result_stale) return document;
  return (
    <div className="stack">
      <StaleBanner busy={busy} canGenerate={session.can_generate} onRegenerate={onRegenerate} />
      {document}
    </div>
  );
}

type SideProps = {
  session: SessionView;
  version: VersionSummary;
  heading: string;
  withSources: boolean;
  evidence: { label: string; onReview: () => void } | null;
  onBeforeEvidence: (() => void) | null;
  busy: boolean;
  supplements: SupplementProps;
  media: JSX.Element | null; // 이미지 패널(이 과제에서 이미지를 쓸 수 있고 목록을 받았을 때만)
  onRegenerate: () => void;
  onSave: () => void;
  onRefine: () => void; // 보완 메뉴 입구(문구 수정·기준 답변 바꾸기·질문 이어 가기가 그 안에 있다)
  onDownload: (format: DocumentFormat) => void;
  next: JSX.Element | null;
};

/**
 * 결과 화면 오른쪽(12.05 09): 저장·내려받기가 맨 앞, 이어서 보완 메뉴 입구, 그 뒤에 정보 입력·근거·이미지 묶음.
 * 마무리·다른 과제(next)는 저장한 뒤에만 부른 쪽이 넘긴다.
 */
export function ResultSide({
  session,
  version,
  heading,
  withSources,
  evidence,
  onBeforeEvidence,
  busy,
  supplements,
  media,
  onRegenerate,
  onSave,
  onRefine,
  onDownload,
  next,
}: SideProps) {
  const hintId = useId();
  const stale = session.result_stale;
  const regenerateState = actionState(REGENERATE_ACTION, busy, session.can_generate);
  const hinted = stale ? hintId : undefined;
  const save = saveButton(version, session.result_stale, withSources);
  return (
    <section className="card side-card stack" aria-label="결과 다음 할 일">
      <h2>{heading}</h2>
      {session.error && (
        <p className="error" role="alert">
          {session.error}
        </p>
      )}
      {session.context_outdated && <ContextOutdatedNote />}
      <FlowSummary flow={session.flow} />
      <div className="stack8">
        <button
          type="button"
          className={save.primary ? "btn primary full" : "btn full"}
          disabled={busy || save.disabled}
          aria-describedby={hinted}
          onClick={onSave}
        >
          {save.label}
        </button>
        <DownloadMenu full disabled={busy || stale} describedBy={hinted} onDownload={onDownload} />
      </div>
      {stale && (
        <p id={hintId} className="small muted">
          {STALE_SAVE_HINT}
        </p>
      )}
      <div className="stack8">
        <button type="button" className="btn full" disabled={busy} onClick={onRefine}>
          이 과제 더 보완하기
        </button>
        {!stale && (
          <button type="button" className="btn full" disabled={regenerateState.disabled} onClick={onRegenerate}>
            {regenerateState.label}
          </button>
        )}
      </div>
      <SupplementPanel {...supplements} busy={busy} />
      {(evidence || onBeforeEvidence) && (
        <section className="info-panel stack8" aria-label="근거 자료">
          {evidence && (
            <button type="button" className="btn textbtn" disabled={busy} onClick={evidence.onReview}>
              {evidence.label}
            </button>
          )}
          {onBeforeEvidence && (
            <button type="button" className="btn full" disabled={busy} onClick={onBeforeEvidence}>
              근거 반영 전 보기
            </button>
          )}
        </section>
      )}
      {media}
      {next}
      <p className="small muted">AI 제안과 외부 사실은 따로 검토가 필요해요.</p>
    </section>
  );
}
