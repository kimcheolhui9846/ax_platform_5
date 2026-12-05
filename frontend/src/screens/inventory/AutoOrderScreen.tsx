import { useId, useState } from "react";
import type { FormEvent } from "react";

import type { AutoMethod, AutoOrderRequest, ItemView } from "../../api/types";
import { ChoiceCards } from "../../components/ChoiceCards";
import { DataTable } from "../../components/DataTable";
import type { DataColumn } from "../../components/DataTable";
import { autoFormKey, autoOrderRequest, autoOrderStart } from "../../inventory/forms";
import type { AutoFields } from "../../inventory/forms";
import type { AutoModel, AutoRow } from "../../inventory/orderModel";
import type { InventoryCall } from "../../inventory/state";

export type AutoHandlers = {
  onSaveAutoOrder: (itemId: string, request: AutoOrderRequest) => void;
  onEdited: (form: "auto") => void;
};

type Props = {
  model: AutoModel;
  items: ItemView[];
  saved: number;
  busy: InventoryCall | null;
  on: AutoHandlers;
  /** 처음에 골라 둘 품목(미리보기·테스트용, 없으면 고르지 않음). */
  initialSelected?: string;
};

const METHOD_OPTIONS: { value: AutoMethod; label: string }[] = [
  { value: "confirm", label: "알림 후 확인" },
  { value: "auto", label: "자동 주문" },
];
const METHOD_HINTS: Record<AutoMethod, string> = {
  confirm: "마감 뒤 주문할 내용을 알려 드리고, 확인하면 주문해요.",
  auto: "자동 주문을 켜면 설정한 한도 안에서 별도 확인 없이 결제돼요.",
};
const NOTIFY_OPTIONS: { value: "on" | "off"; label: string }[] = [
  { value: "on", label: "받기" },
  { value: "off", label: "받지 않기" },
];

const CONSENT_TEXT = "부족할 때 하루 마감 직후 이 한도 안에서 자동으로 주문하는 데 동의해요";

/** 편집 카드: 켜기·동의·한도. 판단은 forms.ts의 autoOrderRequest. */
function AutoEditForm({ item, busy, onSave, onEdited }: { item: ItemView; busy: InventoryCall | null; onSave: AutoHandlers["onSaveAutoOrder"]; onEdited: () => void }) {
  const uid = useId();
  const [f, setF] = useState<AutoFields>(() => autoOrderStart(item.auto_order));
  const request = autoOrderRequest(f);
  const set = (patch: Partial<AutoFields>) => {
    setF((current) => ({ ...current, ...patch }));
    onEdited();
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (request !== null && busy === null) onSave(item.item.item_id, request);
  };
  return (
    <form className="card stack inv-side" onSubmit={submit}>
      <h2>{`자동 주문 설정: ${item.item.name}`}</h2>
      <label className="row">
        <input type="checkbox" disabled={busy !== null} checked={f.enabled} onChange={(e) => set({ enabled: e.target.checked })} />
        자동 주문 켜기
      </label>
      <div className="inv-option-group stack8">
        <ChoiceCards legend="주문 방식" options={METHOD_OPTIONS} value={f.method} disabled={busy !== null} onChange={(method) => set({ method })} />
        <p className="small muted">{METHOD_HINTS[f.method]}</p>
      </div>
      {f.method === "auto" && (
        <div className="inv-option-group stack8">
          <ChoiceCards
            legend="주문 전 알림"
            options={NOTIFY_OPTIONS}
            value={f.notifyBefore ? "on" : "off"}
            disabled={busy !== null}
            onChange={(value) => set({ notifyBefore: value === "on" })}
          />
          <p className="small muted">주문 전에 알림을 보내요. 주문 결과와 실패 알림은 계속 받아요.</p>
        </div>
      )}
      {f.enabled && (
        <label className="row">
          <input type="checkbox" disabled={busy !== null} checked={f.consent} onChange={(e) => set({ consent: e.target.checked })} />
          {CONSENT_TEXT}
        </label>
      )}
      <div className="field-row">
        <label htmlFor={`${uid}-per-order`}>1회 한도(원)</label>
        <input id={`${uid}-per-order`} inputMode="decimal" disabled={busy !== null} value={f.perOrder} onChange={(e) => set({ perOrder: e.target.value })} />
      </div>
      <div className="field-row">
        <label htmlFor={`${uid}-monthly`}>월 한도(원)</label>
        <input id={`${uid}-monthly`} inputMode="decimal" disabled={busy !== null} value={f.monthly} onChange={(e) => set({ monthly: e.target.value })} />
      </div>
      <div className="row inv-actions">
        <button type="submit" className="btn primary" disabled={busy !== null || request === null}>
          {busy === "save" ? "저장 중…" : "자동 주문 설정 저장"}
        </button>
      </div>
    </form>
  );
}

/** S08·S09 자동 주문 탭: 품목별 표와 고른 품목의 편집 카드. */
export function AutoOrderScreen({ model, items, saved, busy, on, initialSelected = "" }: Props) {
  const [selectedId, setSelectedId] = useState(initialSelected);
  const selected = items.find((v) => v.item.item_id === selectedId) ?? null;
  const columns: DataColumn<AutoRow>[] = [
    { key: "name", header: "품목", cell: (r) => r.name },
    { key: "enabled", header: "자동 주문", cell: (r) => (r.enabled ? "켜짐" : "꺼짐") },
    { key: "method", header: "주문 방식", cell: (r) => r.methodText },
    { key: "limits", header: "한도", cell: (r) => r.limitsText },
    { key: "last", header: "최근 결과", cell: (r) => r.lastResult },
    {
      key: "pick",
      header: "설정",
      cell: (r) => (
        <span className="inv-pick">
          <button type="button" className="btn compact" aria-label={`${r.name} 선택`} disabled={busy !== null || !r.orderable} onClick={() => setSelectedId(r.itemId)}>
            선택
          </button>
          {!r.orderable && <span className="small muted">{r.reason}</span>}
        </span>
      ),
    },
  ];
  return (
    <div className="stack">
      <div className={selected !== null ? "inv-split two" : "inv-split"}>
        <div className="stack inv-split-main">
          {model.addressMissing && <p className="notice">배송지를 먼저 설정해 주세요</p>}
          <DataTable
            caption="자동 주문"
            columns={columns}
            rows={model.rows}
            rowKey={(r) => r.itemId}
            empty="구매하는 품목이 없어요."
            rowClass={(r) => (r.itemId === selectedId ? "is-selected" : undefined)}
          />
        </div>
        {selected !== null && (
          <AutoEditForm
            key={autoFormKey(saved, selected)}
            item={selected}
            busy={busy}
            onSave={on.onSaveAutoOrder}
            onEdited={() => on.onEdited("auto")}
          />
        )}
      </div>
      <section className="stack8" aria-label="알림">
        <h2>알림</h2>
        {model.alerts.length === 0 ? (
          <p className="muted">아직 알림이 없어요.</p>
        ) : (
          <ul className="inv-list">
            {model.alerts.map((a) => (
              <li key={a.alertId} className="card inv-alert">
                <time>{a.at}</time>
                <span>{a.text}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
