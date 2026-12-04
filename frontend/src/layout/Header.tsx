export type PageHead = {
  /** 위쪽 경로: '작업실 / 재고 관리 / 재고 현황'. */
  path: string[];
  title: string;
  /** 제목 옆 한 줄 안내(없으면 생략). */
  hint?: string;
};

export type HeaderProps = {
  /** 경로와 제목이 있는 화면(재고). null이면 코칭 화면처럼 로고만 보인다. */
  page: PageHead | null;
};

export function Header({ page }: HeaderProps) {
  if (page !== null) {
    return (
      <header className="app-header is-page">
        <div className="header-page">
          <nav aria-label="현재 위치" className="header-crumb">
            {page.path.join(" / ")}
          </nav>
          <div className="header-title-row">
            <h1 className="header-title">{page.title}</h1>
            {page.hint && <p className="header-hint">{page.hint}</p>}
          </div>
        </div>
      </header>
    );
  }
  return (
    <header className="app-header">
      <div className="header-logo">
        <div className="header-brand">창작자 AX</div>
        <div className="header-tagline">창작자를 위한 AI 코칭</div>
      </div>
    </header>
  );
}
