import { useEffect, useId, useRef } from "react";
import type { RefObject } from "react";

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

type Props = {
  title: string;
  guide: TaskGuideView;
  open: boolean;
  onClose: () => void;
  opener: RefObject<HTMLElement | null>; // 연 버튼. 닫히면 여기로 포커스를 돌려준다(자동으로 열렸을 때도 같다)
};

/** 과제 소개 창. 열림은 부모가 정하고, 닫으면(버튼·Esc) onClose를 부른 뒤 연 버튼으로 포커스를 돌려준다. 늘 그려 두고 open으로 여닫는다(닫을 때 대화상자가 사라지면 포커스를 돌려줄 수 없다). */
export function GuideDialog({ title, guide, open, onClose, opener }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const node = dialog.current;
    if (node === null) return;
    if (open && !node.open) {
      node.showModal();
    }
    if (!open && node.open) {
      node.close();
      opener.current?.focus();
    }
  }, [open, opener]);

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
