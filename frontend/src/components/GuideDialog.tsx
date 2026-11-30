import { useEffect, useId, useRef } from "react";

import type { TaskGuideView } from "../api/types";

type ContentProps = { title: string; guide: TaskGuideView; titleId: string };

function GuideList({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div className="stack8">
      <h3>{heading}</h3>
      <ul className="guide-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** 과제 소개 본문. 미리보기 갤러리는 이 본문만 대화상자 표면에 담아 그린다. */
export function GuideContent({ title, guide, titleId }: ContentProps) {
  return (
    <div className="stack">
      <h2 id={titleId}>{`이런 작업이에요 · ${title}`}</h2>
      <p>{guide.summary}</p>
      <GuideList heading="이럴 때 써요" items={guide.when} />
      <GuideList heading="이런 걸 받아요" items={guide.receive} />
      <p className="muted">{guide.effort}</p>
      <GuideList heading="준비하면 좋아요" items={guide.prepare} />
    </div>
  );
}

type Props = { title: string; guide: TaskGuideView; open: boolean; onClose: () => void };

/** 과제 소개 창. 열림은 부모가 정하고, 닫으면(버튼·Esc) onClose를 부른 뒤 열었던 요소로 포커스를 돌려준다. */
export function GuideDialog({ title, guide, open, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const returnTo = useRef<Element | null>(null);

  useEffect(() => {
    const node = dialog.current;
    if (node === null) return;
    if (open && !node.open) {
      returnTo.current = document.activeElement;
      node.showModal();
    }
    if (!open && node.open) {
      node.close();
      if (returnTo.current instanceof HTMLElement) returnTo.current.focus();
    }
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className="dialog"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault(); // Esc도 같은 길로 닫는다
        onClose();
      }}
    >
      {open && (
        <div className="stack">
          <GuideContent title={title} guide={guide} titleId={titleId} />
          <div className="row dialog-footer">
            <button type="button" className="btn primary grow" onClick={onClose}>
              알겠어요
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
