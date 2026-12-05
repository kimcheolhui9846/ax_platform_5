import type { GlossaryTerm, TaskSummary, VersionView } from "../api/types";
import { ExportButton } from "../components/ExportDialog";
import { ResultDocument } from "../components/ResultDocument";
import { documentContent } from "../lib/document";
import type { Images } from "../lib/document";
import { formatDate } from "../lib/format";
import { versionLine, versionNotice } from "../lib/sessions";
import type { DocumentFormat } from "../lib/documentFormats";

type MainProps = { task: TaskSummary; version: VersionView; stale: boolean; images: Images; glossary: GlossaryTerm[]; onCurrent: () => void };

/** 버전 보기(보기 전용). 지난 버전이면 그렇다고 알리고 지금 버전으로 돌아가게 한다. stale은 versionIsStale로 정한다. */
export function VersionMain({ task, version, stale, images, glossary, onCurrent }: MainProps) {
  return (
    <div className="stack">
      <div className="notice version-notice">
        <p className="grow">
          {versionNotice(version.latest, stale)}
        </p>
        <button type="button" className="btn" onClick={onCurrent}>
          현재 버전으로
        </button>
      </div>
      <ResultDocument {...documentContent(task, version, stale, images)} glossary={glossary} />
    </div>
  );
}

type SideProps = { version: VersionView; exportTarget: string; onDocuments: () => void; onDownload: (format: DocumentFormat) => void };

export function VersionSide({ version, exportTarget, onDocuments, onDownload }: SideProps) {
  const summary = version.version;
  return (
    <section className="card side-card stack" aria-label="이 버전">
      <h2>이 버전</h2>
      <p>{`${versionLine(summary)} · ${formatDate(summary.created_at)}`}</p>
      {summary.saved && <p className="small muted">결과 보관함에 저장한 버전이에요.</p>}
      <div className="stack8">
        <ExportButton full target={exportTarget} onExport={onDownload} />
        <button type="button" className="btn full" onClick={onDocuments}>
          결과 보관함 보기
        </button>
      </div>
    </section>
  );
}
