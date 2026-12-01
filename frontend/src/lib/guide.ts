import type { KeyValueStore } from "./storage";

export function guideSeenKey(task: string): string {
  return `ax.guide-seen.${task}`;
}

/** 과제 소개를 본 적이 있나. 저장소를 못 쓰면 본 것으로 친다(매번 자동으로 열리지 않게). */
export function readGuideSeen(storage: KeyValueStore | null, task: string): boolean {
  if (storage === null) return true;
  try {
    return storage.getItem(guideSeenKey(task)) !== null;
  } catch {
    return true;
  }
}

export function writeGuideSeen(storage: KeyValueStore | null, task: string): void {
  try {
    storage?.setItem(guideSeenKey(task), "1");
  } catch {
    // 저장하지 못해도 화면은 그대로다(다음 방문에 한 번 더 열릴 수 있다)
  }
}
