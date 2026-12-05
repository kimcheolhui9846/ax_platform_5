import { useId } from "react";
import type { ReactNode } from "react";

type Props = {
  label: string;
  value: string;
  placeholder: string;
  rows: number;
  maxLength: number;
  submitLabel: string;
  busy: boolean;
  canSubmit?: boolean; // 글 말고 보낼 수 있는 다른 조건(예: 지금 글과 다르다). 기본은 보낼 수 있다
  onChange: (text: string) => void;
  onSubmit: (text: string) => void;
  children?: ReactNode; // 입력 칸과 보내기 줄 사이에 끼울 것(예: 예시 넣기)
  actions?: ReactNode; // 보내기 버튼 앞에 나란히 둘 버튼(예: 질문의 모르겠어요, 고치기의 취소)
  hint?: ReactNode; // 보내기 줄 왼쪽 자리(기본은 짧은 안내 글. 요청 화면은 코칭 방식 고르기를 둔다)
};

/** 글 입력과 보내기. 값은 부모가 가진다. 보낼 때는 앞뒤 공백을 지운 글을 넘긴다. */
export function Composer({ label, value, placeholder, rows, maxLength, submitLabel, busy, canSubmit = true, onChange, onSubmit, children, actions, hint }: Props) {
  const id = useId();
  const text = value.trim();
  return (
    <form
      className="composer"
      onSubmit={(event) => {
        event.preventDefault();
        if (text && canSubmit && !busy) onSubmit(text);
      }}
    >
      <label htmlFor={id} className="small muted">
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        maxLength={maxLength}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {children}
      <div className="row composer-row">
        <div className="grow">{hint ?? <span className="muted">짧게 적어도 괜찮아요.</span>}</div>
        <div className="composer-actions">
          {actions}
          <button type="submit" className="btn primary send" disabled={busy || !text || !canSubmit}>
            {submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}
