import { useState } from "react";
import type { FormEvent } from "react";

import { receiptFormKey, receiptRequest, receiptStart } from "../../inventory/forms";
import type { ReceiptFieldLine } from "../../inventory/forms";
import { holdNextAction, orderNextAction } from "../../inventory/orderModel";
import type { HoldRow, OrderCard, PendingRow } from "../../inventory/orderModel";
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

type Props = { orders: OrderCard[]; holds: HoldRow[]; pending: PendingRow[]; saved: number; busy: InventoryCall | null; on: OrdersHandlers };

/** 한 품목 줄의 입고 양식(12.05 07·18): 수량 칸 옆에 그 줄의 저장. 판단은 forms.ts의 receiptRequest, 보내는 것은 이 줄 하나뿐. */
function ReceiptLineForm({ card, line, busy, onReceive, onEdited }: { card: OrderCard; line: OrderCard["lines"][number]; busy: InventoryCall | null; onReceive: OrdersHandlers["onReceive"]; onEdited: () => void }) {
  const [f, setF] = useState<ReceiptFieldLine>(() => receiptStart(card).find((l) => l.itemId === line.itemId) ?? { itemId: line.itemId, quantity: "", alreadyCounted: false });
  const request = receiptRequest([f]);
  const set = (patch: Partial<ReceiptFieldLine>) => {
    setF((current) => ({ ...current, ...patch }));
    onEdited();
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (request !== null && busy === null) onReceive(card.orderId, request.lines);
  };
  return (
    <form className="inv-receipt" aria-label={`${line.name} 입고`} onSubmit={submit}>
      <input inputMode="decimal" aria-label={`${line.name} 입고 수량(${line.unit})`} disabled={busy !== null} value={f.quantity} onChange={(e) => set({ quantity: e.target.value })} />
      <label className="row">
        <input type="checkbox" aria-label={`${line.name} 이미 마감에서 셌어요`} disabled={busy !== null} checked={f.alreadyCounted} onChange={(e) => set({ alreadyCounted: e.target.checked })} />
        이미 마감에서 셌어요
      </label>
      <button type="submit" className="btn compact primary" disabled={busy !== null || request === null}>
        {busy === "save" ? "저장 중…" : "입고 저장"}
      </button>
    </form>
  );
}

const btnClass = (primary: boolean) => (primary ? "btn compact primary" : "btn compact");

function PendingItem({ row, busy, on }: { row: PendingRow; busy: InventoryCall | null; on: OrdersHandlers }) {
  return (
    <li className="card inv-card">
      <div className="inv-row">
        <div className="inv-cell-name">
          <strong>{row.name}</strong>
          <span className="small muted">{row.createdText}</span>
        </div>
        <span className="inv-status inv-status-pending">{row.statusLabel}</span>
        <div className="inv-cell-qty">
          <span>{row.quantityText}</span>
          <span>{`단가 ${row.unitPriceText}`}</span>
          <span>{`금액 ${row.amountText}`}</span>
        </div>
        <div className="inv-cell-actions">
          <button type="button" className={btnClass(false)} aria-label={`${row.name} 넘기기`} disabled={busy !== null} onClick={() => on.onDismissPending(row.pendingId)}>
            {busy === "resolve" ? "처리 중…" : "넘기기"}
          </button>
          <button type="button" className={btnClass(true)} aria-label={`${row.name} 주문하기`} disabled={busy !== null} onClick={() => on.onConfirmPending(row.pendingId)}>
            {busy === "order" ? "주문 중…" : "주문하기"}
          </button>
        </div>
      </div>
    </li>
  );
}

function HoldItem({ hold, busy, on }: { hold: HoldRow; busy: InventoryCall | null; on: OrdersHandlers }) {
  const orderId = hold.orderId;
  const next = holdNextAction(hold);
  return (
    <li className="card inv-card">
      <div className="inv-row">
        <div className="inv-cell-name">
          <strong>{hold.itemName}</strong>
          <span className="small muted">{hold.createdDate}</span>
        </div>
        <span className="inv-status inv-status-hold">{hold.reasonLabel}</span>
        <div className="inv-cell-qty">{hold.priceText !== null && <span>{`새 단가 ${hold.priceText}`}</span>}</div>
        <div className="inv-cell-actions">
          <button type="button" className={btnClass(false)} disabled={busy !== null} onClick={() => on.onResolveHold(hold.holdId)}>
            {busy === "resolve" ? "처리 중…" : "해결로 표시"}
          </button>
          {hold.canRefresh && orderId !== null && (
            <button type="button" className={btnClass(next === "refresh")} disabled={busy !== null} onClick={() => on.onRefreshOrder(orderId)}>
              {busy === "refresh" ? "확인 중…" : "다시 확인"}
            </button>
          )}
          {hold.canReview && (
            <button type="button" className={btnClass(next === "review")} disabled={busy !== null} onClick={() => on.onReviewHold(hold.holdId)}>
              새 단가로 다시 주문
            </button>
          )}
        </div>
      </div>
      {hold.reordered && <p className="muted">새 단가로 다시 주문했어요. 확인했으면 해결로 표시해 주세요.</p>}
    </li>
  );
}

function OrderItem({ card, saved, busy, on }: { card: OrderCard; saved: number; busy: InventoryCall | null; on: OrdersHandlers }) {
  const next = orderNextAction(card);
  return (
    <li className="card inv-card">
      <div className="inv-row">
        <div className="inv-cell-name">
          <h3>{card.supplierName}</h3>
          <span className="small muted">{card.createdDate}</span>
        </div>
        <span className="inv-status inv-status-order">
          <span className="inv-badge">{card.originLabel}</span>
          <span className="inv-badge">{card.statusLabel}</span>
        </span>
        <div className="inv-cell-qty">
          <span>{`총액 ${card.totalText}`}</span>
        </div>
        <div className="inv-cell-actions">
          {card.canRefresh && (
            <button type="button" className={btnClass(next === "refresh")} disabled={busy !== null} onClick={() => on.onRefreshOrder(card.orderId)}>
              {busy === "refresh" ? "확인 중…" : "다시 확인"}
            </button>
          )}
        </div>
      </div>
      <ul className="inv-lines">
        {card.lines.map((l) => (
          <li key={l.itemId} className="inv-row inv-row-line">
            <span className="inv-cell-name">
              <strong>{l.name}</strong>
            </span>
            <span className="inv-status inv-status-order">{`남은 ${l.remaining}`}</span>
            <div className="inv-cell-qty">
              <span>{`주문 ${l.ordered}`}</span>
              <span>{`입고 ${l.received}`}</span>
            </div>
            <div className="inv-cell-actions">
              {card.canReceive && Number(l.remainingRaw) > 0 && (
                <ReceiptLineForm key={`${receiptFormKey(saved, card)}:${l.itemId}`} card={card} line={l} busy={busy} onReceive={on.onReceive} onEdited={() => on.onEdited("receipt")} />
              )}
            </div>
          </li>
        ))}
      </ul>
    </li>
  );
}

/** S10·S11 주문·입고 탭: 위에 확인 대기, 보류, 아래에 주문 목록. */
export function OrdersScreen({ orders, holds, pending, saved, busy, on }: Props) {
  return (
    <div className="stack">
      {pending.length > 0 && (
        <section className="stack" aria-label="확인을 기다리는 자동 주문">
          <h2>확인을 기다리는 자동 주문</h2>
          <ul className="inv-list">
            {pending.map((p) => (
              <PendingItem key={p.pendingId} row={p} busy={busy} on={on} />
            ))}
          </ul>
        </section>
      )}
      <section className="stack" aria-label="보류">
        <h2>보류</h2>
        {holds.length === 0 ? (
          <p className="muted">보류된 일이 없어요</p>
        ) : (
          <ul className="inv-list">
            {holds.map((h) => (
              <HoldItem key={h.holdId} hold={h} busy={busy} on={on} />
            ))}
          </ul>
        )}
      </section>
      <section className="stack" aria-label="주문">
        <h2>주문</h2>
        {orders.length === 0 ? (
          <p className="muted">주문이 없어요</p>
        ) : (
          <ul className="inv-list">
            {orders.map((o) => (
              <OrderItem key={o.orderId} card={o} saved={saved} busy={busy} on={on} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
