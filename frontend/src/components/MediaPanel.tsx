import { useEffect, useId, useRef, useState } from "react";

import type { MediaJobsView } from "../api/types";
import type { Images } from "../lib/document";
import { IMAGE_BUTTON, IMAGE_CONFIRM_ACTION, IMAGE_CONFIRM_CLOSE, IMAGE_CONFIRM_TITLE, LIMIT_TEXT, imageConfirmText, mediaCards, mediaLeft } from "../lib/media";
import { useClock } from "../lib/useClock";

type ConfirmProps = { titleId: string; text: string; busy: boolean; onMake: () => void; onClose: () => void };

/** 이미지를 만들기 전 확인. 본문은 lib/media의 imageConfirmText가 만든다. */
export function ImageConfirm({ titleId, text, busy, onMake, onClose }: ConfirmProps) {
  return (
    <div className="stack">
      <h2 id={titleId}>{IMAGE_CONFIRM_TITLE}</h2>
      <p className="muted">{text}</p>
      <div className="row dialog-footer">
        <button type="button" className="btn" onClick={onClose}>
          {IMAGE_CONFIRM_CLOSE}
        </button>
        <button type="button" className="btn primary grow" disabled={busy} onClick={onMake}>
          {IMAGE_CONFIRM_ACTION}
        </button>
      </div>
    </div>
  );
}

type Props = {
  view: MediaJobsView;
  estimateSeconds: number | null;
  images: Images;
  busy: boolean;
  now?: number; // 미리보기가 시각을 고정할 때만
  onRequest: () => void;
  onInsert: (jobId: string) => void;
};

/**
 * 결과 오른쪽의 '이미지' 묶음: 만들기 버튼(확인 창)과 작업 카드. 확인 창 열림은 이 부품 안에서 끝나는 UI 상태라 여기서 가진다.
 * 닫으면 연 버튼으로 포커스를 돌려준다.
 */
export function MediaPanel({ view, estimateSeconds, images, busy, now, onRequest, onInsert }: Props) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const titleId = useId();
  const clock = useClock(now);
  const left = mediaLeft(view);
  const cards = mediaCards(view, estimateSeconds, clock);

  useEffect(() => {
    const node = dialog.current;
    if (node === null) return;
    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
    if (wasOpen.current && !open) opener.current?.focus();
    wasOpen.current = open;
  }, [open]);

  return (
    <section className="info-panel stack8" aria-label="이미지">
      <h3>이미지</h3>
      <button ref={opener} type="button" className="btn full" disabled={busy || left === 0} onClick={() => setOpen(true)}>
        {IMAGE_BUTTON}
      </button>
      {left === 0 && <p className="small muted">{LIMIT_TEXT}</p>}
      {cards.map((card) => (
        <div key={card.id} className="media-card stack8">
          <p className="media-title" role="status">
            {card.title}
          </p>
          {card.detail !== null && <p className="small muted">{card.detail}</p>}
          {card.remaining && (
            <div className="remaining">
              <div className="progress" role="progressbar" aria-label="진행 정도" aria-valuemin={0} aria-valuemax={100} aria-valuenow={card.remaining.percent} aria-valuetext={card.remaining.text}>
                <span style={{ width: `${card.remaining.percent}%` }} />
              </div>
              <p className="small muted">{card.remaining.text}</p>
            </div>
          )}
          {card.assetId !== null && <MediaPreview url={images[card.assetId] ?? null} />}
          {card.action !== null && (
            <button
              type="button"
              className="btn full"
              disabled={busy || (card.action.kind === "retry" && left === 0)}
              onClick={card.action.kind === "insert" ? () => onInsert(card.id) : onRequest}
            >
              {card.action.label}
            </button>
          )}
        </div>
      ))}
      <dialog
        ref={dialog}
        className="dialog"
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault(); // Esc도 같은 길로 닫는다
          setOpen(false);
        }}
      >
        {open && (
          <ImageConfirm
            titleId={titleId}
            text={imageConfirmText(estimateSeconds, left)}
            busy={busy}
            onMake={() => {
              setOpen(false);
              onRequest();
            }}
            onClose={() => setOpen(false)}
          />
        )}
      </dialog>
    </section>
  );
}

/** 만든 이미지의 작은 미리보기. 아직 받지 못했거나 못 받았으면 빈 자리만 둔다. */
function MediaPreview({ url }: { url: string | null }) {
  return <div className="image-slot media-preview">{url !== null && <img src={url} alt="만든 이미지 미리보기" />}</div>;
}
