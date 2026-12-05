import { useEffect, useId, useRef, useState } from "react";
import type { RefObject } from "react";

import { menuAfter } from "../lib/downloadMenu";

export type MoreMenuItem = { key: string; label: string; onSelect: () => void };

type Props = {
  label: string; // 버튼의 접근 가능한 이름(어느 항목의 더보기인지)
  items: MoreMenuItem[];
  disabled?: boolean;
  triggerRef?: RefObject<HTMLButtonElement | null>; // 부른 쪽이 나중에 포커스를 돌려줄 때 쓴다(항목이 대화상자를 열 때)
  initialOpen?: boolean; // 미리보기·시험에서 연 상태를 그릴 때
};

/**
 * '더보기' 메뉴 버튼(12.05 16). 열림은 이 부품 안에서 끝나는 UI 상태다.
 * Esc로 닫으면 버튼으로 포커스를 돌려주고, 항목을 고르면 닫는다(포커스는 항목이 연 것이 가져간다). 바깥으로 포커스가 나가도 닫는다.
 */
export function MoreMenu({ label, items, disabled = false, triggerRef, initialOpen = false }: Props) {
  const [open, setOpen] = useState(initialOpen);
  const own = useRef<HTMLButtonElement>(null);
  const trigger = triggerRef ?? own;
  const list = useRef<HTMLUListElement>(null);
  const listId = useId();
  if (disabled && open) setOpen(menuAfter(open, "disabled"));
  const shown = open && !disabled;
  useEffect(() => {
    if (shown) list.current?.querySelector<HTMLButtonElement>('[role="menuitem"]')?.focus(); // 열면 첫 항목으로
  }, [shown]);
  return (
    <div
      className="more-menu"
      onKeyDown={(event) => {
        if (event.key === "Escape" && shown) {
          event.stopPropagation();
          setOpen(menuAfter(open, "escape"));
          trigger.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(menuAfter(open, "blur"));
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="btn compact"
        aria-haspopup="menu"
        aria-expanded={shown}
        aria-controls={shown ? listId : undefined}
        aria-label={label}
        disabled={disabled}
        onClick={() => setOpen(menuAfter(open, "toggle"))}
      >
        더보기
      </button>
      {shown && (
        <ul ref={list} id={listId} role="menu" aria-label={label} className="more-menu-list" onMouseDown={(event) => event.preventDefault()}>
          {items.map((item) => (
            <li key={item.key} role="none">
              <button
                type="button"
                role="menuitem"
                className="more-menu-item"
                onClick={() => {
                  setOpen(menuAfter(open, "choose"));
                  item.onSelect();
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
