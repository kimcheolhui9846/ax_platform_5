import type { CriteriaRow } from "../lib/criteria";
import { PRIVATE_LABEL } from "../lib/privacy";

type Edit = { fields: string[]; busy: boolean; onEdit: (field: string) => void }; // 고칠 수 있는 행의 필드

/** 내 답변에서 반영한 기준. 답변 확인과 결과 문서가 같이 쓴다. edit가 있으면 고칠 수 있는 행마다 수정 버튼을 둔다(답변 확인). */
export function CriteriaBox({ rows, edit }: { rows: CriteriaRow[]; edit?: Edit }) {
  return (
    <div className="notice criteria stack8">
      <p className="small muted">내 답변에서 반영한 기준</p>
      {rows.map((row) => (
        <div key={row.field} className="summary-row">
          <span>{row.label}</span>
          <span>
            {row.value}
            {row.note && <span className="muted">{` · ${row.note}`}</span>}
            {row.private && <span className="muted">{` · ${PRIVATE_LABEL}`}</span>}
          </span>
          {edit?.fields.includes(row.field) && (
            <button type="button" className="btn compact criteria-edit" disabled={edit.busy} aria-label={`${row.label} 답변 수정`} onClick={() => edit.onEdit(row.field)}>
              수정
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
