import type { CarrySource } from "../lib/carry";
import type { NextTaskRow } from "../lib/nextSteps";

type Props = { rows: NextTaskRow[]; from: CarrySource; busy: boolean; onPick: (row: NextTaskRow, from: CarrySource) => void; onBack: () => void };

/** 과제 고르기: 이 결과로 이어 갈 과제. 과제마다 가져올 내용 수, 이미 이어 온 과제는 '이미 한 과제'. */
export function NextTasksMain({ rows, from, busy, onPick, onBack }: Props) {
  return (
    <section className="card stack">
      <h1>어떤 과제로 이어 갈까요?</h1>
      <p className="muted">{`지금 결과(V${from.version})의 내용을 가져와 시작해요. 가져온 내용은 다음 과제에서 뺄 수 있어요.`}</p>
      <ul className="next-tasks stack8" aria-label="이어 갈 수 있는 과제">
        {rows.map((row) => (
          <li key={row.taskType} className="card stack8">
            <div className="row">
              <h2 className="grow">{row.title}</h2>
              {row.started && <span className="small">이미 한 과제</span>}
            </div>
            <p className="small muted">{row.description}</p>
            <p className="small">{row.carried}</p>
            <button type="button" className="btn" aria-label={row.actionName} disabled={busy} onClick={() => onPick(row, from)}>
              {row.actionLabel}
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="btn" disabled={busy} onClick={onBack}>
        ← 결과로 돌아가기
      </button>
    </section>
  );
}
