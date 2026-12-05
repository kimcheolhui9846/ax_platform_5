import { useId, useState } from "react";
import type { FormEvent } from "react";

import { DataTable } from "../../components/DataTable";
import type { DataColumn } from "../../components/DataTable";
import { receiptDraftFor, receiptDraftKey, receiptOpenFor, receiptRequest, withReceiptDraft } from "../../inventory/forms";
import type { ReceiptDrafts, ReceiptOpen } from "../../inventory/forms";
import type { OrderTableRow, ReceiptTarget, RowAction } from "../../inventory/orderModel";
import type { InventoryCall } from "../../inventory/state";

export type OrdersHandlers = {
  onRefreshOrder: (orderId: string) => void;
  onReceive: (orderId: string, lines: { item_id: string; quantity: string; already_counted: boolean }[]) => void;
  onResolveHold: (holdId: string) => void;
  onConfirmPending: (pendingId: string) => void;
  onDismissPending: (pendingId: string) => void;
  onReviewHold: (holdId: string) => void;
  onEdited: (form: "receipt") => void;
};

type Props = { rows: OrderTableRow[]; busy: InventoryCall | null; on: OrdersHandlers; initialOpen?: string };

/** 행동 종류 → 진행 중 표시를 켜는 요청 종류와 진행 글. */
const PROGRESS: Record<RowAction["type"], { call: InventoryCall | null; text: string }> = {
  confirm: { call: "order", text: "주문 중…" },
  dismiss: { call: "resolve", text: "처리 중…" },
  resolve: { call: "resolve", text: "처리 중…" },
  refresh: { call: "refresh", text: "확인 중…" },
  review: { call: null, text: "" },
  receipt: { call: null, text: "" },
};

/** 한 줄의 입고 양식(12.05 S11): 행 바로 아래에 '입고 수량 [칸] [저장]'. 보내는 것은 이 줄 하나뿐. */
function ReceiptRow({ target, drafts, busy, onChange, onSave }: { target: ReceiptTarget; drafts: ReceiptDrafts; busy: InventoryCall | null; onChange: (patch: { quantity?: string; alreadyCounted?: boolean }) => void; onSave: (lines: { item_id: string; quantity: string; already_counted: boolean }[]) => void }) {
  const inputId = useId();
  const f = receiptDraftFor(drafts, target);
  const request = receiptRequest([f]);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (request !== null && busy === null) onSave(request.lines);
  };
  return (
    <form className="inv-receipt" aria-label={`${target.name} 입고`} onSubmit={submit}>
      <label htmlFor={inputId}>입고 수량</label>
      <input
        id={inputId}
        inputMode="decimal"
        aria-label={`${target.name} 입고 수량(${target.unit})`}
        disabled={busy !== null}
        value={f.quantity}
        onChange={(e) => onChange({ quantity: e.target.value })}
      />
      <span className="inv-receipt-unit">{target.unit}</span>
      <label className="row">
        <input type="checkbox" aria-label={`${target.name} 이미 마감에서 셌어요`} disabled={busy !== null} checked={f.alreadyCounted} onChange={(e) => onChange({ alreadyCounted: e.target.checked })} />
        이미 마감에서 셌어요
      </label>
      <button type="submit" className="btn compact primary" aria-label={`${target.name} 입고 저장`} disabled={busy !== null || request === null}>
        {busy === "save" ? "저장 중…" : "입고 저장"}
      </button>
    </form>
  );
}

/** S10·S11 주문·입고 탭: 확인 대기·보류·주문 줄을 한 표에서 비교한다(주문 품목 하나가 한 행). */
export function OrdersScreen({ rows, busy, on, initialOpen }: Props) {
  const [open, setOpen] = useState<ReceiptOpen | null>(() => {
    const target = initialOpen === undefined ? undefined : rows.find((r) => r.key === initialOpen)?.receipt;
    return target ? { key: receiptDraftKey(target.orderId, target.itemId), received: target.received } : null;
  });
  const [drafts, setDrafts] = useState<ReceiptDrafts>({});

  const run = (row: OrderTableRow, action: RowAction) => {
    switch (action.type) {
      case "confirm":
        return on.onConfirmPending(action.targetId);
      case "dismiss":
        return on.onDismissPending(action.targetId);
      case "resolve":
        return on.onResolveHold(action.targetId);
      case "refresh":
        return on.onRefreshOrder(action.targetId);
      case "review":
        return on.onReviewHold(action.targetId);
      case "receipt": {
        const target = row.receipt;
        if (target === null) return;
        return setOpen(receiptOpenFor(open, target) ? null : { key: receiptDraftKey(target.orderId, target.itemId), received: target.received });
      }
    }
  };

  const columns: DataColumn<OrderTableRow>[] = [
    {
      key: "title",
      header: "주문·품목",
      cell: (r) => (
        <span className="inv-cell-name">
          <span>{r.title}</span>
          <span className="small muted">{r.note}</span>
        </span>
      ),
    },
    { key: "ordered", header: "주문 수량", cell: (r) => r.ordered },
    { key: "received", header: "도착 수량", cell: (r) => r.received },
    { key: "remaining", header: "남은 수량", cell: (r) => r.remaining },
    { key: "status", header: "상태", cell: (r) => <span className={`inv-status inv-status-${r.kind}`}>{r.statusLabel}</span> },
    {
      key: "detail",
      header: "내역",
      cell: (r) => (
        <div className="inv-cell-detail">
          {r.detail !== null && <span className="inv-detail-text">{r.detail}</span>}
          <span className="inv-cell-actions">
            {r.actions.map((a) => {
              const progress = PROGRESS[a.type];
              const label = progress.call !== null && busy === progress.call ? progress.text : a.label;
              const expanded = a.type === "receipt" && r.receipt !== null ? receiptOpenFor(open, r.receipt) : undefined;
              return (
                <button key={a.type} type="button" className={a.primary ? "btn compact primary" : "btn compact"} aria-label={`${r.title} ${a.label}`} aria-expanded={expanded} disabled={busy !== null} onClick={() => run(r, a)}>
                  {label}
                </button>
              );
            })}
          </span>
        </div>
      ),
    },
  ];

  const expansion = (r: OrderTableRow) => {
    const target = r.receipt;
    if (target === null || !receiptOpenFor(open, target)) return null;
    return (
      <ReceiptRow
        target={target}
        drafts={drafts}
        busy={busy}
        onChange={(patch) => {
          setDrafts((current) => withReceiptDraft(current, target, patch));
          on.onEdited("receipt");
        }}
        onSave={(lines) => on.onReceive(target.orderId, lines)}
      />
    );
  };

  return (
    <div className="inv-table-card inv-orders">
      <DataTable caption="주문·입고" columns={columns} rows={rows} rowKey={(r) => r.key} empty="확인할 주문과 보류가 없어요." expansion={expansion} />
    </div>
  );
}
