import type { JSX } from "react";

import type { SessionView, TaskSummary, VersionView } from "../api/types";
import { ExportButton } from "../components/ExportDialog";
import { FlowSummary } from "../components/FlowSummary";
import { versionLine } from "../lib/sessions";
import type { DocumentFormat } from "../lib/documentFormats";

type MainProps = {
  task: TaskSummary;
  version: VersionView;
  finished: boolean; // 마무리한 과제면 '다른 과제로 이어가기'가 주 버튼이라 다시 보기는 보조다
  steps: JSX.Element;
  onDocuments: () => void;
  onOpen: () => void;
  exportTarget: string;
  onDownload: (format: DocumentFormat) => void;
};

/** 저장 완료(12.05 05·14): 완료 제목에 버전을 보이고, 저장한 결과 다시 보기가 맨 앞이다. 마무리는 보조 버튼, 보완·다른 과제는 다음 행동 묶음이다. */
export function SavedMain({ task, version, finished, steps, onDocuments, onOpen, exportTarget, onDownload }: MainProps) {
  return (
    <section className="card saved stack">
      <h1>{`✓ 저장 완료 · V${version.version.version}`}</h1>
      <p className="bodycopy">{`${task.title} 초안을 저장했어요.`}</p>
      <p className="muted">{`결과물 목록에서 이 버전(${versionLine(version.version)})을 다시 열 수 있어요.`}</p>
      <div className="saved-actions">
        <button type="button" className={finished ? "btn" : "btn primary"} onClick={onOpen}>
          저장한 결과 다시 보기
        </button>
        <button type="button" className="btn" onClick={onDocuments}>
          결과물 목록 보기
        </button>
        <ExportButton full target={exportTarget} onExport={onDownload} />
      </div>
      {steps}
    </section>
  );
}

export function SavedSide({ session }: { session: SessionView }) {
  return (
    <section className="card side-card stack" aria-label="저장한 결과의 기준">
      <FlowSummary flow={session.flow} />
      <p className="small muted">저장한 버전은 서버에 남아요. 내려받은 문서는 따로 공유할 수 있어요.</p>
    </section>
  );
}
