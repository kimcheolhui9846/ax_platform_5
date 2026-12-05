import type { Route } from "./routes";

export type NavKey = "home" | "work" | "documents" | "inventory";
export type Phase = 0 | 1 | 2;
export type RailItem = { key: NavKey; label: string; active: boolean; disabled: boolean };

export const COACHING_STEPS = ["내 요청", "함께 구체화", "결과 만들기"] as const;

export const NAV_LABELS: Record<NavKey, string> = { home: "홈", work: "코칭 작업실", documents: "결과 보관함", inventory: "재고 관리" };
const NAV_ORDER: readonly NavKey[] = ["home", "work", "documents", "inventory"];

/** 코칭의 3단계 표시(오른쪽 '이번 코칭의 흐름' 패널). */
export function coachingSteps(phase: Phase): { label: string; current: boolean }[] {
  return COACHING_STEPS.map((label, i) => ({ label, current: i === phase }));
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
