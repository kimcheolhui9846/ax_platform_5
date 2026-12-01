/** 한 번 실패해도 과제 목록이 온 뒤 한 번 더 받는다(모두 합쳐 최대 두 번). */
const ATTEMPTS_BEFORE_TASKS = 1;
const ATTEMPTS_AFTER_TASKS = 2;

/**
 * [순수] 용어 풀이를 지금 불러올지. 성공했거나 받는 중이면 부르지 않고, 실패 횟수가 상한(과제 목록이 오기 전 1, 온 뒤 2)에 닿으면 멈춘다.
 * 렌더가 깨어나는 동안 첫 요청이 실패할 수 있어 두 번째를 과제 목록이 온 뒤로 미룬다.
 */
export function glossaryShouldLoad({ done, pending, failures, tasksArrived }: { done: boolean; pending: boolean; failures: number; tasksArrived: boolean }): boolean {
  return !done && !pending && failures < (tasksArrived ? ATTEMPTS_AFTER_TASKS : ATTEMPTS_BEFORE_TASKS);
}
