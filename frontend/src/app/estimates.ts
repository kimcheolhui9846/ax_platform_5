/** 처음 한 번, 실패했으면 생성을 시작할 때 한 번 더(과제마다 모두 합쳐 최대 두 번). */
const ATTEMPTS_BEFORE_GENERATING = 1;
const ATTEMPTS_WHILE_GENERATING = 2;

/**
 * [순수] 세션 과제의 예상 걸리는 시간을 지금 불러올지. 세션이 없거나, 받았거나, 받는 중이면 부르지 않는다.
 * 렌더가 깨어나는 동안 첫 요청이 실패할 수 있어, 두 번째는 남은 시간이 실제로 필요한 생성 시작 때로 미룬다.
 */
export function estimatesShouldLoad({ task, loaded, pending, failures, generating }: { task: string | null; loaded: boolean; pending: boolean; failures: number; generating: boolean }): boolean {
  return task !== null && !loaded && !pending && failures < (generating ? ATTEMPTS_WHILE_GENERATING : ATTEMPTS_BEFORE_GENERATING);
}
