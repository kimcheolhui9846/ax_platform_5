import type { RefObject } from "react";

type MainProps = { title: string; body: string; headingRef: RefObject<HTMLHeadingElement | null> }; // 마지막 항목을 지워 비면 제목으로 초점이 온다

/** 목록이 비었을 때 왼쪽 본문 패널(R01-empty 1448:4323): 비었다는 제목과 첫 결과를 만드는 방법. 다음 행동은 오른쪽 EmptySide가 맡는다. */
export function EmptyMain({ title, body, headingRef }: MainProps) {
  return (
    <section className="card empty stack">
      <h1 ref={headingRef} tabIndex={-1} className="screen-title">{title}</h1>
      <p className="muted">{body}</p>
    </section>
  );
}

type SideProps = { guide: string; onNewCoaching: () => void };

/** 비었을 때 오른쪽 '작업 안내' 패널: 안내 글과 '새 코칭'(과제 고르기로 간다). */
export function EmptySide({ guide, onNewCoaching }: SideProps) {
  return (
    <section className="card side-card stack" aria-label="작업 안내">
      <h2>작업 안내</h2>
      <p className="muted">{guide}</p>
      <button type="button" className="btn primary full" onClick={onNewCoaching}>
        새 코칭
      </button>
    </section>
  );
}
