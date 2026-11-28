import type { Route } from "./routes";

export type NavKey = "home" | "work" | "documents" | "inventory";
export type Phase = 0 | 1 | 2;
export type RailItem = { key: NavKey; label: string; active: boolean; disabled: boolean };

export const HEADER_STEPS = ["내 요청", "함께 구체화", "결과 만들기"] as const;

const NAV_LABELS: Record<NavKey, string> = { home: "홈", work: "내 작업", documents: "결과물", inventory: "재고" };
const NAV_ORDER: readonly NavKey[] = ["home", "work", "documents", "inventory"];

/** 헤더의 3단계 표시. 과제 밖(null)에서는 단계를 보여 주지 않는다. */
export function headerSteps(phase: Phase | null): { label: string; current: boolean }[] {
  if (phase === null) return [];
  return HEADER_STEPS.map((label, i) => ({ label, current: i === phase }));
}

const ALL_NAV: ReadonlySet<NavKey> = new Set<NavKey>(NAV_ORDER);
const NO_NAV: ReadonlySet<NavKey> = new Set<NavKey>();

/** 지금 누를 수 있는 메뉴. 요청 중에는 화면을 떠나지 못하게 모두 막는다. */
export function enabledNav(busy: boolean): ReadonlySet<NavKey> {
  return busy ? NO_NAV : ALL_NAV;
}

/** 왼쪽 메뉴 항목. enabled에 없는 항목은 아직 만들지 않은 화면이라 막아 둔다. */
export function railItems(active: NavKey | null, enabled: ReadonlySet<NavKey>): RailItem[] {
  return NAV_ORDER.map((key) => ({
    key,
    label: NAV_LABELS[key],
    active: key === active,
    disabled: !enabled.has(key),
  }));
}

/** 주소가 헤더의 몇 번째 단계인지. 홈·안내는 과제 밖이다. */
export function routePhase(route: Route): Phase | null {
  switch (route.name) {
    case "request":
      return 0;
    case "mode":
    case "question":
    case "revise":
    case "confirm":
    case "failed":
      return 1;
    case "edit":
    case "refine":
    case "next":
    case "evidence":
    case "result":
    case "saved":
    case "version":
      return 2;
    default:
      return null;
  }
}

/** 왼쪽 메뉴에서 켜 둘 항목. 결과·저장·버전·결과물은 결과물, 그 밖의 과제 화면과 내 작업은 내 작업이다. */
export function railActive(route: Route): NavKey {
  switch (route.name) {
    case "home":
    case "guide":
      return "home";
    case "inventory":
      return "inventory";
    case "documents":
    case "edit":
    case "refine":
    case "next":
    case "evidence":
    case "result":
    case "saved":
    case "version":
      return "documents";
    default:
      return "work";
  }
}
