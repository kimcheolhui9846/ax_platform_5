import { useState } from "react";

import type { SessionSummary, TaskSummary } from "../api/types";
import { ArrowRightIcon } from "../layout/icons";
import { latestByTask, resumeLabel } from "../lib/sessions";

type Props = {
  tasks: TaskSummary[];
  sessions: SessionSummary[];
  onStart: (task: string) => void;
  onResume: (summary: SessionSummary) => void;
  onWork: () => void;
  initialSelected?: string | null; // 미리보기 갤러리에서 카드를 고른 상태를 그릴 때
};

/**
 * 홈(C01 1448:363): 과제 카드를 하나 고르고 아래 공통 버튼 '선택한 작업 시작'으로 시작한다(12.05 2차 1).
 * 카드는 Figma처럼 제목(과제 이름)·설명·완성할 것 세 줄로 줄여 1512×982 안에 담는다(예전 카드 제목 문장 heading은 홈에서 뺐다).
 * 고른 카드는 이 화면 안에서 끝나는 UI 상태라 여기서 가진다. 고르기 전에는 시작 버튼이 막혀 있다.
 * 진행 중인 세션이 있는 과제는 시작 버튼 아래 '이어서 할 작업' 줄에서 이어 할 수 있다(새 시작과 따로).
 */
export function HomeScreen({ tasks, sessions, onStart, onResume, onWork, initialSelected = null }: Props) {
  const latest = latestByTask(sessions);
  const [selected, setSelected] = useState<string | null>(initialSelected);
  const resumable = tasks.flatMap((task) => latest.get(task.task_type) ?? []);
  return (
    <section className="home stack">
      <p className="small">START YOUR PROJECT</p>
      <h1 className="screen-title">오늘 어떤 작업을 함께 해볼까요?</h1>
      <p className="muted">아래에서 하나만 고르세요. 다음 화면에서 하고 싶은 이야기를 보내면 코칭이 시작돼요.</p>
      <div className="taskgrid" role="group" aria-label="코칭 과제">
        {tasks.map((task) => {
          const chosen = task.task_type === selected;
          return (
            <button
              key={task.task_type}
              type="button"
              className={chosen ? "card task selected" : "card task"}
              aria-pressed={chosen}
              onClick={() => setSelected(task.task_type)}
            >
              <ArrowRightIcon className="task-arrow" />
              <span className="task-heading">{task.title}</span>
              <span className="task-text">{task.description}</span>
              <span className="task-text">{`완성할 것 · ${task.deliverable}`}</span>
            </button>
          );
        })}
      </div>
      <div className="home-actions">
        <button type="button" className="btn primary" disabled={selected === null} onClick={() => selected !== null && onStart(selected)}>
          선택한 작업 시작
        </button>
      </div>
      {resumable.length > 0 && (
        <section className="home-resume" aria-label="이어서 할 작업">
          {resumable.map((summary) => (
            <button key={summary.session_id} type="button" className="btn compact" onClick={() => onResume(summary)}>
              {resumeLabel(summary)}
            </button>
          ))}
        </section>
      )}
      <div className="recent">
        <p className="muted grow">
          {sessions.length > 0
            ? "진행 중인 작업은 이 브라우저의 익명 사용자로 서버에 저장돼요."
            : "하나의 아이디어를 사업계획부터 마케팅 콘텐츠까지 이어서 정리해 보세요."}
        </p>
        <button type="button" className="btn" onClick={onWork}>
          코칭 작업실 보기
        </button>
      </div>
    </section>
  );
}
