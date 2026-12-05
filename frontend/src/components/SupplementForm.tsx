import { useState } from "react";
import type { FormEvent } from "react";

import type { SupplementItem } from "../api/types";
import { privateChanges } from "../lib/privacy";
import { fieldTools, supplementDraft, supplementValues } from "../lib/supplements";
import { PrivacyToggle } from "./PrivacyToggle";

type Props = {
  titleId: string; // 대화상자 제목 id(aria-labelledby). 미리보기는 프레임마다 다른 id를 준다
  items: SupplementItem[];
  busy: boolean;
  onSave: (values: Record<string, string | null>, privacy: Record<string, boolean>) => void;
  onCancel: () => void;
};

/** 확인 전 정보 입력 양식. 입력 중인 값과 비공개 체크는 이 양식이 가진다(저장할 때 바뀐 비공개만 넘긴다). 빈 칸은 확인 전으로 저장한다. */
export function SupplementForm({ titleId, items, busy, onSave, onCancel }: Props) {
  const [draft, setDraft] = useState(() => supplementDraft(items));
  const initialPrivate = Object.fromEntries(items.map((item) => [item.name, item.private]));
  const [hidden, setHidden] = useState(initialPrivate);
  const [active, setActive] = useState<string | null>(items[0]?.name ?? null); // 입력 중인 칸(예시 넣기는 그 칸에서만)
  const set = (name: string, text: string) => setDraft((current) => ({ ...current, [name]: text }));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!busy) onSave(supplementValues(draft), privateChanges(initialPrivate, hidden));
  };
  return (
    <form className="supplement-form stack" onSubmit={submit}>
      <div className="row">
        <div className="grow stack8">
          <p className="small">추가 정보 입력</p>
          <h2 id={titleId}>확인 전 정보를 채워 주세요</h2>
        </div>
        <button type="button" className="btn compact" aria-label="정보 입력 닫기" disabled={busy} onClick={onCancel}>
          닫기
        </button>
      </div>
      <p className="muted">모르는 항목은 비워 두어도 괜찮아요. 입력 내용은 저장한 뒤 초안에 따로 반영해요.</p>
      {items.map((item, index) => {
        const id = `${titleId}-${item.name}`;
        const tools = fieldTools(item, draft[item.name] ?? "", active);
        return (
          <div key={item.name} className="field-row" onFocus={() => setActive(item.name)}>
            <label htmlFor={id}>{item.label}</label>
            <input
              id={id}
              maxLength={250}
              value={draft[item.name] ?? ""}
              placeholder="확인 전"
              autoComplete="off"
              autoFocus={index === 0}
              onChange={(event) => set(item.name, event.target.value)}
            />
            <div className="field-tools">
              <div className="field-actions">
                {tools.showExample && (
                  <button type="button" className="btn compact" onClick={() => set(item.name, item.example)}>
                    예시 넣기
                  </button>
                )}
                {tools.showRevert && (
                  <button type="button" className="btn compact" aria-label={`${item.label} 되돌리기`} onClick={() => set(item.name, "")}>
                    되돌리기
                  </button>
                )}
              </div>
              <PrivacyToggle
                label="AI에 보내지 않기"
                checked={hidden[item.name] ?? false}
                disabled={busy}
                onChange={(checked) => setHidden((current) => ({ ...current, [item.name]: checked }))}
              />
            </div>
          </div>
        );
      })}
      <p className="small muted">직접 입력한 정보예요. 예시를 골라도 사실인지 확인한 것은 아니에요.</p>
      <div className="row dialog-footer">
        <button type="button" className="btn" disabled={busy} onClick={onCancel}>
          취소
        </button>
        <button type="submit" className="btn primary" disabled={busy}>
          입력 내용 저장
        </button>
      </div>
    </form>
  );
}
