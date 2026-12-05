import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";

import type { SessionSummary } from "../api/types";
import { canRename, NAME_MAX, shouldRefocus } from "../lib/sessions";
import { MoreMenu } from "./MoreMenu";

type FormProps = { titleId: string; name: string; busy: boolean; onCancel: () => void };

/** 작업 이름 바꾸기 양식. 입력 중인 글은 이 양식이 가진다. */
export function RenameForm({ titleId, name, busy, onSave, onCancel }: FormProps & { onSave: (name: string) => void }) {
  const [text, setText] = useState(name);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!busy && canRename(text)) onSave(text.trim());
  };
  return (
    <form className="stack" onSubmit={submit}>
      <h2 id={titleId}>작업 이름 바꾸기</h2>
      <input
        aria-labelledby={titleId}
        maxLength={NAME_MAX}
        value={text}
        autoComplete="off"
        autoFocus
        onChange={(event) => setText(event.target.value)}
      />
      <div className="row dialog-footer">
        <button type="button" className="btn" disabled={busy} onClick={onCancel}>
          취소
        </button>
        <button type="submit" className="btn primary" disabled={busy || !canRename(text)}>
          저장
        </button>
      </div>
    </form>
  );
}

/** 작업 삭제 확인. */
export function DeleteConfirm({ titleId, name, busy, onDelete, onCancel }: FormProps & { onDelete: () => void }) {
  return (
    <div className="stack">
      <h2 id={titleId}>{`"${name}" 작업을 삭제할까요?`}</h2>
      <p className="muted">질문·결과·저장한 버전이 모두 지워지고 되돌릴 수 없어요.</p>
      <div className="row dialog-footer">
        <button type="button" className="btn" disabled={busy} onClick={onCancel}>
          취소
        </button>
        <button type="button" className="btn primary" disabled={busy} onClick={onDelete}>
          삭제
        </button>
      </div>
    </div>
  );
}

type Props = {
  summary: SessionSummary;
  busy: boolean;
  onRename: (name: string) => void;
  onDelete: () => void;
};

type Open = "rename" | "delete" | null;

/**
 * 작업 항목의 '더보기' 메뉴('이름 바꾸기'·'삭제')와 모달. 어느 쪽이든 확인을 누르면 요청을 보내고 닫는다.
 * 닫히면 더보기 버튼으로 포커스를 돌려준다. 삭제가 성공하면 항목이 사라지므로 부른 쪽이 목록 제목으로 옮기고,
 * 실패해 항목이 남으면 요청이 끝난 뒤 더보기 버튼이 포커스를 되받는다.
 */
export function WorkItemActions({ summary, busy, onRename, onDelete }: Props) {
  const [open, setOpen] = useState<Open>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const more = useRef<HTMLButtonElement>(null);
  const refocus = useRef<Exclude<Open, null> | null>(null); // 닫힌 뒤 포커스를 돌려줄 버튼(없으면 돌려줄 차례가 아니다)
  const titleId = useId();

  useEffect(() => {
    const node = dialog.current;
    if (node === null) return;
    if (open !== null && !node.open) {
      node.showModal();
      node.querySelector("input")?.focus();
    }
    if (open === null && node.open) node.close();
  }, [open]);

  // 저장 요청 중에는 버튼이 막혀 포커스를 받지 못하므로, 요청이 끝난 뒤(busy 해제)에 돌려준다.
  useEffect(() => {
    if (shouldRefocus(open, busy, refocus.current !== null)) {
      more.current?.focus();
      refocus.current = null;
    }
  }, [open, busy]);

  const closeAndReturn = (opener: Exclude<Open, null>) => {
    refocus.current = opener;
    setOpen(null);
  };
  return (
    <div className="item-actions">
      <MoreMenu
        label={`${summary.name} 더보기`}
        disabled={busy}
        triggerRef={more}
        items={[
          { key: "rename", label: "이름 바꾸기", onSelect: () => setOpen("rename") },
          { key: "delete", label: "삭제", onSelect: () => setOpen("delete") },
        ]}
      />
      <dialog
        ref={dialog}
        className="dialog"
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault();
          if (open !== null) closeAndReturn(open);
        }}
      >
        {open === "rename" && (
          <RenameForm
            titleId={titleId}
            name={summary.name}
            busy={busy}
            onSave={(name) => {
              closeAndReturn("rename");
              onRename(name);
            }}
            onCancel={() => closeAndReturn("rename")}
          />
        )}
        {open === "delete" && (
          <DeleteConfirm
            titleId={titleId}
            name={summary.name}
            busy={busy}
            onDelete={() => {
              closeAndReturn("delete");
              onDelete();
            }}
            onCancel={() => closeAndReturn("delete")}
          />
        )}
      </dialog>
    </div>
  );
}
