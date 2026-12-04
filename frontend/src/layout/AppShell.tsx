import type { ReactNode } from "react";

import { Header } from "./Header";
import type { HeaderProps } from "./Header";
import { Rail } from "./Rail";
import type { RailProps } from "./Rail";

/** 작업 패널 제목 영역: 과제 이름과 '과제 선택'. 코칭 화면에서만 본문 맨 위에 그린다. */
export type WorkHeadProps = { title: string; onPickTask: () => void; pickDisabled?: boolean };

type Props = {
  rail: RailProps;
  header: HeaderProps;
  workHead?: WorkHeadProps | null;
  side?: ReactNode | null;
  /** 본문 id. 한 페이지에 뼈대를 여러 개 그리는 미리보기에서만 바꾼다. */
  mainId?: string;
  children: ReactNode;
};

/**
 * 디자인 V3의 뼈대. 왼쪽 메뉴 | 위쪽 로고(재고는 경로와 제목) / 본문 패널(코칭은 맨 위에 과제 이름과 과제 선택) + 오른쪽 패널 / 아래 안내. 내용은 props로만 받는다.
 * 바깥 app-viewport가 폭 기준 컨테이너라 창이 아니라 뼈대가 놓인 폭으로 배치가 바뀐다(미리보기 프레임도 같다).
 */
export function AppShell({ rail, header, workHead = null, side = null, mainId = "main", children }: Props) {
  return (
    <div className="app-viewport">
      <div className="app-shell">
        <a
          href={`#${mainId}`}
          className="skip"
          onClick={(event) => {
            // 해시를 바꾸면 화면 주소로 읽히므로 이동 없이 본문으로 초점만 옮긴다
            event.preventDefault();
            document.getElementById(mainId)?.focus();
          }}
        >
          본문으로 바로가기
        </a>
        <Rail {...rail} />
        <div className="app-frame">
          <Header {...header} />
          <div className="app-body">
            <main id={mainId} className="app-main" tabIndex={-1}>
              {workHead !== null && (
                <div className="work-head">
                  <p className="work-title">{workHead.title}</p>
                  <button type="button" className="btn" disabled={workHead.pickDisabled ?? false} onClick={workHead.onPickTask}>
                    과제 선택
                  </button>
                </div>
              )}
              {children}
            </main>
            {side !== null && <aside className="app-side">{side}</aside>}
          </div>
          <p className="app-note">AI는 제안하고, 선택과 적용은 작가님이 결정해요.</p>
        </div>
      </div>
    </div>
  );
}
