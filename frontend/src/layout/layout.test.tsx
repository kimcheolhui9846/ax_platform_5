import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { railItems } from "../lib/shell";
import { AppShell } from "./AppShell";

const noop = () => {};

function shell(side: ReactNode | null = null) {
  return renderToString(
    <AppShell
      rail={{ items: railItems("home", new Set(["home"])), onNavigate: noop }}
      header={{ page: null }}
      workHead={{ title: "상품기획", onPickTask: noop }}
      side={side}
    >
      <p>본문</p>
    </AppShell>,
  );
}

describe("AppShell", () => {
  it("본문 바로가기, 주 메뉴, 활성 항목, 본문을 그린다", () => {
    const html = shell();
    expect(html).toContain('href="#main"');
    expect(html).toContain('aria-label="주 메뉴"');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('id="main"');
    expect(html).toContain("본문");
  });

  it("로고 아래에 맥락 줄은 없다(과제 이름·단계·과제 선택은 작업 패널 제목 영역으로 옮겼다)", () => {
    const html = shell();
    expect(html).not.toContain("header-context");
    expect(html).not.toContain("header-step");
    expect(html).not.toContain("내 창작 작업 공간");
  });

  it("위쪽 가운데 로고 묶음과 아래 안내 문장을 그리고 왼쪽 메뉴 로고는 없다", () => {
    const html = shell();
    expect(html).toContain('<div class="header-brand">창작자 AX</div>');
    expect(html).toContain('<div class="header-tagline">창작자를 위한 AI 코칭</div>');
    expect(html).not.toContain("◈");
    expect(html).not.toContain("rail-logo");
    expect(html).toContain("AI는 제안하고, 선택과 적용은 작가님이 결정해요.");
  });

  it("작업 패널 제목 영역(본문 맨 위)에 과제 이름과 과제 선택 버튼을 그린다", () => {
    const html = shell();
    expect(html).toContain('<div class="work-head">');
    expect(html).toContain('<p class="work-title">상품기획</p>');
    expect(html).toContain(">과제 선택<");
    expect(html.indexOf("work-head")).toBeGreaterThan(html.indexOf('id="main"'));
    expect(html.indexOf("work-head")).toBeLessThan(html.indexOf("본문</p>"));
  });

  it("단일 폼(요청)은 로고를 내리는 표시만 달고 작업 패널 제목 줄은 없다", () => {
    const html = renderToString(
      <AppShell rail={{ items: railItems("home", new Set(["home"])), onNavigate: noop }} header={{ page: null, single: true }}>
        <p>요청</p>
      </AppShell>,
    );
    expect(html).toContain('class="app-header is-single"');
    expect(html).not.toContain("work-head");
  });

  it("과제 밖이면 작업 패널 제목 영역이 없다", () => {
    const html = renderToString(
      <AppShell rail={{ items: railItems("home", new Set(["home"])), onNavigate: noop }} header={{ page: null }}>
        <p>홈</p>
      </AppShell>,
    );
    expect(html).not.toContain("work-head");
  });

  it("재고 화면은 로고 대신 경로와 제목 '재고 관리'를 위쪽에 그린다", () => {
    const html = renderToString(
      <AppShell
        rail={{ items: railItems("inventory", new Set(["inventory"])), onNavigate: noop }}
        header={{ page: { path: ["작업실", "재고 관리", "재고 현황"], title: "재고 관리", hint: "안내 글" } }}
      >
        <p>재고</p>
      </AppShell>,
    );
    expect(html).toContain('aria-label="현재 위치"');
    expect(html).toContain("작업실 / 재고 관리 / 재고 현황");
    expect(html).toContain('<h1 class="header-title">재고 관리</h1>');
    expect(html).toContain("안내 글");
    expect(html).not.toContain("header-brand");
  });

  it("오른쪽 패널은 있을 때만 그린다", () => {
    expect(shell()).not.toContain("app-side");
    expect(shell(<p>흐름</p>)).toContain("app-side");
  });
});

describe("Rail", () => {
  it("흐름 안내 버튼은 요청 중에 막는다", () => {
    const html = (guideDisabled: boolean) =>
      renderToString(
        <AppShell
          rail={{ items: railItems("home", new Set(["home"])), onNavigate: noop, onGuide: noop, guideDisabled }}
          header={{ page: null }}
        >
          <p>홈</p>
        </AppShell>,
      );
    expect(html(true)).toContain('<button type="button" class="rail-help" disabled="">흐름 안내</button>');
    expect(html(false)).toContain('<button type="button" class="rail-help">흐름 안내</button>');
  });
});
