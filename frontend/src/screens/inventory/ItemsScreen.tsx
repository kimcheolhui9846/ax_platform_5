import { useState } from "react";

import type { InventorySettingsRequest, ItemDraft, ItemPatch, MockOutcome, ReorderPolicyRequest } from "../../api/types";
import { DataTable } from "../../components/DataTable";
import type { DataColumn } from "../../components/DataTable";
import type { ItemRow, ItemsModel } from "../../inventory/screenModel";
import type { InventoryCall, InventoryForm } from "../../inventory/state";
import { BulkItemsForm, ItemEditForm, PolicyForm, SettingsForm, SuppliersSection } from "./ItemForms";

export type ItemsHandlers = {
  onCreateItems: (drafts: ItemDraft[]) => void;
  onUpdateItem: (itemId: string, patch: ItemPatch) => void;
  onCreateSupplier: (draft: { name: string; mock_outcome: MockOutcome }) => void;
  onUpdateSupplier: (id: string, patch: { name?: string; mock_outcome?: MockOutcome }) => void;
  onSavePolicy: (itemId: string, request: ReorderPolicyRequest) => void;
  onSuggest: (itemId: string) => void;
  onApplySuggestion: (itemId: string) => void;
  onSaveSettings: (request: InventorySettingsRequest) => void;
  /** 그 양식에 저장하지 않은 입력이 생겼다(탭을 옮길 때 확인하려고). */
  onEdited: (form: InventoryForm) => void;
};

type Props = {
  model: ItemsModel;
  busy: InventoryCall | null;
  on: ItemsHandlers;
  /** 처음에 골라 둘 품목(미리보기·테스트용, 없으면 고르지 않음). */
  initialSelected?: string;
};

/** 품목·기준 탭: 일괄 등록, 품목 편집, 거래처, 보충 기준, 설정. 저장이 성공해 새 값이 오면 양식은 그 값으로 다시 시작한다(key). */
export function ItemsScreen({ model, busy, on, initialSelected = "" }: Props) {
  const [selectedId, setSelectedId] = useState(initialSelected);
  const selected = model.rows.find((r) => r.itemId === selectedId) ?? null;
  const columns: DataColumn<ItemRow>[] = [
    { key: "name", header: "품목·옵션", cell: (r) => (r.option !== "" ? `${r.name} · ${r.option}` : r.name) },
    { key: "kind", header: "종류", cell: (r) => r.kindLabel },
    { key: "policy", header: "보충 기준", cell: (r) => r.policyText },
    {
      key: "pick",
      header: "편집",
      cell: (r) => (
        <button type="button" className="btn compact" aria-label={`${r.name} 선택`} disabled={busy !== null} onClick={() => setSelectedId(r.itemId)}>
          선택
        </button>
      ),
    },
  ];
  return (
    <div className="stack">
      <div className={selected !== null ? "inv-split two" : "inv-split"}>
        <section className="stack inv-split-main" aria-label="품목 선택">
          <h2>품목 편집·보충 기준</h2>
          <DataTable
            caption="품목"
            columns={columns}
            rows={model.rows}
            rowKey={(r) => r.itemId}
            empty="등록한 품목이 없어요."
            rowClass={(r) => (r.itemId === selectedId ? "is-selected" : undefined)}
          />
        </section>
        {selected !== null && (
          <div className="stack inv-side-stack">
            <ItemEditForm
              key={`edit:${model.saved.item}:${selected.itemId}:${selected.name}:${selected.option}:${selected.kind}:${selected.unit}:${selected.procurement}:${selected.supplierId}`}
              item={selected}
              suppliers={model.suppliers}
              busy={busy}
              onSave={on.onUpdateItem}
              onEdited={() => on.onEdited("item")}
            />
            <PolicyForm
              key={`policy:${model.saved.policy}:${selected.itemId}:${selected.policyText}`}
              item={selected}
              busy={busy}
              onSave={on.onSavePolicy}
              onSuggest={on.onSuggest}
              onApply={on.onApplySuggestion}
              onEdited={() => on.onEdited("policy")}
            />
          </div>
        )}
      </div>
      <BulkItemsForm key={`bulk:${model.saved.bulk}`} suppliers={model.suppliers} busy={busy} onCreate={on.onCreateItems} onEdited={() => on.onEdited("bulk")} />
      <SuppliersSection
        key={`suppliers:${model.saved.supplier}`}
        suppliers={model.suppliers}
        busy={busy}
        onCreate={on.onCreateSupplier}
        onUpdate={on.onUpdateSupplier}
        onEdited={() => on.onEdited("supplier")}
      />
      <SettingsForm
        key={`settings:${model.saved.settings}:${model.settings.address}:${model.settings.anomaly_drop_ratio}:${model.settings.stale_days}`}
        settings={model.settings}
        busy={busy}
        onSave={on.onSaveSettings}
        onEdited={() => on.onEdited("settings")}
      />
    </div>
  );
}
