/* 메뉴 아이콘: 최종 HF C03(1448:1112) 전역 메뉴의 Icon 인스턴스 SVG(Lucide 0.468.0 + 재고 자체 제작). 24px·선 2px·Round(Iconography 명세). */
const svgProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** 홈 · house (1448:1156) */
export function HomeIcon() {
  return (
    <svg {...svgProps}>
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    </svg>
  );
}

/** 내 작업(코칭 작업실) · messages-square (1448:1159) */
export function WorkIcon() {
  return (
    <svg {...svgProps}>
      <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2Z" />
      <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
    </svg>
  );
}

/** 결과물(결과 보관함) · archive (1448:1166) */
export function DocumentsIcon() {
  return (
    <svg {...svgProps}>
      <rect width="20" height="5" x="2" y="3" rx="1" />
      <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
      <path d="M10 12h4" />
    </svg>
  );
}

/** 재고 · inventory-cube (1448:1172) */
export function InventoryIcon() {
  return (
    <svg {...svgProps}>
      <path d="M12 3 21 8v9l-9 5-9-5V8Z" />
      <path d="m3 8 9 5m0 0 4.5-2.5M12 13v9m4.5-11.5L21 8m-4.5 2.5-9-5m9 5v4" />
    </svg>
  );
}

/** 다음 이동 · arrow-right (Figma 1033:193). 장식으로 쓰면 className만 준다. */
export function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M5 12H19" />
      <path d="M12 5L19 12L12 19" />
    </svg>
  );
}
