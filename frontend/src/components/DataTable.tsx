import { Fragment } from "react";
import type { ReactNode } from "react";

export type DataColumn<Row> = {
  key: string;
  header: string;
  cell: (row: Row) => ReactNode;
  align?: "start" | "end";
};

type Props<Row> = {
  caption: string;
  columns: DataColumn<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  empty: string;
  /** 행에 붙일 클래스(예: 지금 고른 행). 없으면 붙이지 않는다. */
  rowClass?: (row: Row) => string | undefined;
  /** 글을 돌려주면 그 행 바로 아래에 열 전체를 가로지르는 행으로 보인다(예: 펼친 입력 줄). null이면 없다. */
  expansion?: (row: Row) => ReactNode;
};

// 넓으면 표, 좁으면 같은 마크업을 CSS가 카드 목록으로 바꾼다(셀 앞에 data-label 머리글).
export function DataTable<Row>({ caption, columns, rows, rowKey, empty, rowClass, expansion }: Props<Row>) {
  if (rows.length === 0) return <p className="data-table-empty">{empty}</p>;
  return (
    <table className="data-table">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c.key} scope="col" className={c.align === "end" ? "num" : undefined}>
              {c.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const extra = expansion?.(row) ?? null;
          return (
            <Fragment key={rowKey(row)}>
              <tr className={rowClass?.(row)}>
                {columns.map((c) => (
                  <td key={c.key} data-label={c.header} className={c.align === "end" ? "num" : undefined}>
                    {c.cell(row)}
                  </td>
                ))}
              </tr>
              {extra !== null && (
                <tr className="data-table-expansion">
                  <td colSpan={columns.length}>{extra}</td>
                </tr>
              )}
            </Fragment>
          );
        })}
      </tbody>
    </table>
  );
}
