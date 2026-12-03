import { useEffect, useState } from "react";

/** 지금 시각(밀리초). 고정값(fixed)이 없으면 1초마다 다시 읽어 화면을 다시 그린다(부품 안 UI 상태). */
export function useClock(fixed: number | undefined): number {
  const [tick, setTick] = useState(() => Date.now());
  useEffect(() => {
    if (fixed !== undefined) return;
    const id = setInterval(() => setTick(Date.now()), 1000);
    return () => clearInterval(id);
  }, [fixed]);
  return fixed ?? tick;
}
