import { useEffect, useId, useRef, useState } from "react";

import { DOCUMENT_FORMATS } from "../lib/documentFormats";
import type { DocumentFormat } from "../lib/documentFormats";
import { EXPORT_INITIAL, exportAfter } from "../lib/exportDialog";

type FormProps = {
  titleId: string;
  target: string; // 내보낼 문서(제목 · 버전)
  format: DocumentFormat;
  onFormatChange: (format: DocumentFormat) => void;
  onPrepare: () => void;
  onClose: () => void;
};

/** 내보내기 대화상자 본문(M01 1448:8699): 내보낼 대상 확인 → 형식 고르기 → 파일 준비하기·닫기. 미리보기 갤러리도 이 본문을 그린다. */
export function ExportForm({ titleId, target, format, onFormatChange, onPrepare, onClose }: FormProps) {
  const targetId = useId();
  const formatId = useId();
  return (
    <div className="stack">
      <h2 id={titleId}>내보내기</h2>
      <div className="stack8">
        <p id={targetId} className="export-label">
          내보낼 대상
        </p>
        <p className="export-target" aria-labelledby={targetId}>
          {target}
        </p>
      </div>
      <div className="stack8">
        <p id={formatId} className="export-label">
          파일 형식
        </p>
        <div className="export-formats" role="radiogroup" aria-labelledby={formatId}>
          {DOCUMENT_FORMATS.map((option) => (
            <button
              key={option.format}
              type="button"
              role="radio"
              aria-checked={option.format === format}
              className={option.format === format ? "btn export-format selected" : "btn export-format"}
              onClick={() => onFormatChange(option.format)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <div className="row dialog-footer">
        <button type="button" className="btn" onClick={onClose}>
          닫기
        </button>
        <button type="button" className="btn primary" onClick={onPrepare}>
          파일 준비하기
        </button>
      </div>
    </div>
  );
}

type Props = {
  target: string;
  onExport: (format: DocumentFormat) => void;
  disabled?: boolean;
  describedBy?: string; // 막힌 이유 안내(최신 아님)
  full?: boolean; // 오른쪽 패널처럼 버튼을 한 줄 가득
};

/**
 * '문서 내려받기' 버튼과 중앙 대화상자(배경이 어두워진다). 열림·고른 형식은 이 부품 안에서 끝나는 UI 상태라 여기서 가진다.
 * 닫으면(닫기·Esc·파일 준비하기) 연 버튼으로 포커스를 돌려준다. 늘 그려 두고 상태로 여닫는다(닫을 때 사라지면 포커스를 돌려줄 수 없다).
 */
export function ExportButton({ target, onExport, disabled = false, describedBy, full = false }: Props) {
  const [state, setState] = useState(EXPORT_INITIAL);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const open = state.open && !disabled;

  useEffect(() => {
    const node = dialog.current;
    if (node === null) return;
    if (open && !node.open) node.showModal();
    if (!open && node.open) {
      node.close();
      opener.current?.focus();
    }
  }, [open]);

  // 막히면 열림을 바로 거둔다(남겨 두면 다시 풀릴 때 저절로 열린다)
  if (disabled && state.open) setState(exportAfter(state, { type: "disabled" }));

  return (
    <>
      <button
        ref={opener}
        type="button"
        className={full ? "btn full" : "btn"}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-describedby={describedBy}
        onClick={() => setState(exportAfter(state, { type: "open" }))}
      >
        문서 내려받기
      </button>
      <dialog
        ref={dialog}
        className="dialog export-dialog"
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault(); // Esc도 같은 길로 닫는다
          setState(exportAfter(state, { type: "close" }));
        }}
      >
        {open && (
          <ExportForm
            titleId={titleId}
            target={target}
            format={state.format}
            onFormatChange={(format) => setState(exportAfter(state, { type: "choose", format }))}
            onPrepare={() => {
              setState(exportAfter(state, { type: "prepare" }));
              onExport(state.format);
            }}
            onClose={() => setState(exportAfter(state, { type: "close" }))}
          />
        )}
      </dialog>
    </>
  );
}
