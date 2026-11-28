import { describe, expect, it } from "vitest";

import { HOME, INVENTORY_TABS, carryOf, carryScreenOf, contextOf, isListRoute, isRouteHash, parseRoute, sessionIdOf, taskOf, toHash } from "./routes";
import type { Route } from "./routes";

const ROUTES: [Route, string][] = [
  [{ name: "home" }, "#/"],
  [{ name: "guide" }, "#/guide"],
  [{ name: "request", task: "product_planning", from: null }, "#/product_planning/request"],
  [{ name: "mode", task: "product_planning", from: null }, "#/product_planning/mode"],
  [{ name: "request", task: "branding", from: { sessionId: "sess_1", version: 2 } }, "#/branding/request/from/sess_1/2"],
  [{ name: "mode", task: "branding", from: { sessionId: "sess_1", version: 2 } }, "#/branding/mode/from/sess_1/2"],
  [{ name: "request", task: "branding", from: { sessionId: "a/b", version: 3 } }, "#/branding/request/from/a%2Fb/3"],
  [{ name: "question", sessionId: "sess_1" }, "#/s/sess_1/question"],
  [{ name: "revise", sessionId: "sess_1", questionId: "q_1" }, "#/s/sess_1/question/q_1"],
  [{ name: "confirm", sessionId: "sess_1" }, "#/s/sess_1/confirm"],
  [{ name: "failed", sessionId: "sess_1" }, "#/s/sess_1/failed"],
  [{ name: "result", sessionId: "sess_1" }, "#/s/sess_1/result"],
  [{ name: "evidence", sessionId: "sess_1" }, "#/s/sess_1/evidence"],
  [{ name: "work" }, "#/work"],
  [{ name: "documents" }, "#/documents"],
  [{ name: "saved", sessionId: "sess_1", version: 2 }, "#/s/sess_1/saved/2"],
  [{ name: "version", sessionId: "sess_1", version: 2 }, "#/s/sess_1/v/2"],
];

describe("parseRoute·toHash", () => {
  it.each(ROUTES)("%o ↔ %s", (route, hash) => {
    expect(toHash(route)).toBe(hash);
    expect(parseRoute(hash)).toEqual(route);
  });

  it("빈 주소와 모르는 주소는 홈이다", () => {
    for (const hash of ["", "#", "#/", "#/nope", "#/s/sess_1", "#/product_planning/question", "#/a/b/c/d/e", "#/s/sess_1/v/0", "#/s/sess_1/saved", "#/s/sess_1/saved/x", "#/s/sess_1/v/x", "#/s/sess_1/v/2/x"]) {
      expect(parseRoute(hash)).toEqual(HOME);
    }
  });

  it("주소에 넣는 값은 인코딩한다", () => {
    const route: Route = { name: "question", sessionId: "세션 1" };
    expect(toHash(route)).toBe("#/s/%EC%84%B8%EC%85%98%201/question");
    expect(parseRoute(toHash(route))).toEqual(route);
  });

  it("잘못 인코딩된 조각은 그대로 둔다", () => {
    expect(parseRoute("#/s/%E0%A4%A/question")).toEqual({ name: "question", sessionId: "%E0%A4%A" });
  });
});

describe("contextOf", () => {
  it("요청·모드는 같은 과제 묶음, 세션 화면은 같은 세션 묶음이다", () => {
    expect(contextOf({ name: "request", task: "a", from: null })).toBe(contextOf({ name: "mode", task: "a", from: null }));
    expect(contextOf({ name: "question", sessionId: "s" })).toBe(contextOf({ name: "result", sessionId: "s" }));
    expect(contextOf({ name: "failed", sessionId: "sess_1" })).toBe("session:sess_1");
    expect(contextOf({ name: "revise", sessionId: "s", questionId: "q" })).toBe(contextOf({ name: "confirm", sessionId: "s" }));
  });

  it("다른 과제·세션·공용 화면은 다른 묶음이다", () => {
    expect(contextOf({ name: "request", task: "a", from: null })).not.toBe(contextOf({ name: "request", task: "b", from: null }));
    expect(contextOf({ name: "question", sessionId: "s" })).not.toBe(contextOf({ name: "question", sessionId: "t" }));
    expect(contextOf(HOME)).not.toBe(contextOf({ name: "guide" }));
  });
});

describe("taskOf·sessionIdOf", () => {
  it("과제 화면은 과제, 세션 화면은 세션 id를 가진다", () => {
    expect(taskOf({ name: "mode", task: "branding", from: null })).toBe("branding");
    expect(taskOf({ name: "question", sessionId: "s" })).toBeNull();
    expect(sessionIdOf({ name: "revise", sessionId: "s", questionId: "q" })).toBe("s");
    expect(sessionIdOf(HOME)).toBeNull();
  });
});

describe("isRouteHash", () => {
  it("화면 주소(#/…)와 빈 주소만 화면 이동이다. 문서 안 앵커(#main)는 아니다", () => {
    for (const hash of ["", "#", "#/", "#/guide", "#/s/sess_1/question"]) expect(isRouteHash(hash)).toBe(true);
    for (const hash of ["#main", "#question-desktop-main"]) expect(isRouteHash(hash)).toBe(false);
  });
});

describe("isListRoute", () => {
  it("홈·내 작업·결과물은 내 세션 목록을 쓰는 화면이다", () => {
    expect([HOME, { name: "work" }, { name: "documents" }].every((r) => isListRoute(r as Route))).toBe(true);
    expect(isListRoute({ name: "guide" })).toBe(false);
    expect(isListRoute({ name: "saved", sessionId: "s", version: 1 })).toBe(false);
  });

  it("목록 화면은 각자 다른 묶음이고, 저장 완료·버전 보기는 그 세션 묶음이다", () => {
    expect(contextOf({ name: "work" })).toBe("work");
    expect(contextOf({ name: "documents" })).toBe("documents");
    expect(contextOf({ name: "saved", sessionId: "s", version: 1 })).toBe(contextOf({ name: "version", sessionId: "s", version: 1 }));
  });
});

describe("문구 수정 주소", () => {
  it("edit 주소", () => {
    const route: Route = { name: "edit", sessionId: "sess_1", order: 2 };
    expect(toHash(route)).toBe("#/s/sess_1/edit/2");
    expect(parseRoute("#/s/sess_1/edit/2")).toEqual(route);
    expect(parseRoute("#/s/sess_1/edit/0")).toEqual({ name: "edit", sessionId: "sess_1", order: 0 });
    expect(parseRoute("#/s/sess_1/edit/x")).toEqual(HOME);
    expect(parseRoute("#/s/sess_1/edit/-1")).toEqual(HOME);
    expect(contextOf(route)).toBe("session:sess_1");
  });
});

describe("근거 검토 주소", () => {
  it("세션 묶음이다", () => {
    expect(contextOf({ name: "evidence", sessionId: "sess_1" })).toBe("session:sess_1");
    expect(sessionIdOf({ name: "evidence", sessionId: "sess_1" })).toBe("sess_1");
  });
});

describe("이어가기 주소", () => {
  const from = { sessionId: "sess_1", version: 2 };

  it("요청·모드 주소가 출처를 싣는다", () => {
    expect(parseRoute("#/branding/request/from/sess_1/2")).toEqual({ name: "request", task: "branding", from });
    expect(parseRoute("#/branding/mode/from/sess_1/2")).toEqual({ name: "mode", task: "branding", from });
    expect(toHash({ name: "request", task: "branding", from })).toBe("#/branding/request/from/sess_1/2");
    expect(toHash({ name: "mode", task: "branding", from })).toBe("#/branding/mode/from/sess_1/2");
    expect(parseRoute("#/branding/request")).toEqual({ name: "request", task: "branding", from: null });
  });

  it("버전이 숫자가 아니면 홈", () => {
    expect(parseRoute("#/branding/request/from/sess_1/x")).toEqual(HOME);
    expect(parseRoute("#/branding/request/from/sess_1/0")).toEqual(HOME);
  });

  it("출처와 상관없이 같은 과제 묶음이다", () => {
    expect(contextOf({ name: "request", task: "branding", from })).toBe("task:branding");
    expect(carryOf({ name: "mode", task: "branding", from })).toEqual(from);
    expect(carryOf({ name: "home" })).toBeNull();
    expect(carryScreenOf({ name: "mode", task: "branding", from })).toEqual({ screen: "mode", task: "branding", from });
    expect(carryScreenOf({ name: "home" })).toBeNull();
  });
});

describe("재고 주소", () => {
  it("탭을 읽고 왕복한다", () => {
    expect(parseRoute("#/inventory")).toEqual({ name: "inventory", tab: "stock" });
    expect(parseRoute("#/inventory/close")).toEqual({ name: "inventory", tab: "close" });
    expect(parseRoute("#/inventory/items")).toEqual({ name: "inventory", tab: "items" });
    expect(parseRoute("#/inventory/orders")).toEqual({ name: "inventory", tab: "orders" });
    expect(parseRoute("#/inventory/auto")).toEqual({ name: "inventory", tab: "auto" });
    expect(parseRoute("#/inventory/zzz")).toEqual(HOME);
    for (const tab of INVENTORY_TABS) {
      const route: Route = { name: "inventory", tab };
      expect(parseRoute(toHash(route))).toEqual(route);
    }
    expect(toHash({ name: "inventory", tab: "stock" })).toBe("#/inventory");
    expect(toHash({ name: "inventory", tab: "close" })).toBe("#/inventory/close");
    expect(toHash({ name: "inventory", tab: "orders" })).toBe("#/inventory/orders");
    expect(toHash({ name: "inventory", tab: "auto" })).toBe("#/inventory/auto");
    expect([...INVENTORY_TABS]).toEqual(["stock", "close", "orders", "auto", "items"]);
  });

  it("묶음은 inventory이고 목록 화면이 아니다", () => {
    expect(contextOf({ name: "inventory", tab: "items" })).toBe("inventory");
    expect(isListRoute({ name: "inventory", tab: "stock" })).toBe(false);
  });
});

describe("보완 메뉴·과제 고르기 주소", () => {
  it("읽고 만든다", () => {
    expect(parseRoute("#/s/sess_1/refine")).toEqual({ name: "refine", sessionId: "sess_1" });
    expect(parseRoute("#/s/sess_1/next/2")).toEqual({ name: "next", sessionId: "sess_1", version: 2 });
    expect(toHash({ name: "refine", sessionId: "sess_1" })).toBe("#/s/sess_1/refine");
    expect(toHash({ name: "next", sessionId: "sess_1", version: 2 })).toBe("#/s/sess_1/next/2");
  });

  it("버전 번호가 아니면 홈", () => {
    expect(parseRoute("#/s/sess_1/next/0")).toEqual(HOME);
    expect(parseRoute("#/s/sess_1/next/x")).toEqual(HOME);
  });

  it("세션 묶음에 든다", () => {
    expect(contextOf({ name: "next", sessionId: "s", version: 1 })).toBe("session:s");
    expect(contextOf({ name: "refine", sessionId: "s" })).toBe("session:s");
  });
});
