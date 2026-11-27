// DOM 없이 화면 부품의 버튼·입력을 눌러 보는 얕은 렌더러. 이 저장소에는 DOM 테스트 도구가 없으므로
// 함수 부품을 직접 펼쳐 엘리먼트 트리를 만들고, 그 트리에서 요소를 찾아 핸들러를 부른다.
// 한계: useState·useReducer의 setter는 아무 일도 하지 않는다(상태는 늘 처음 값). 고른 섹션처럼 상태로 바뀌는 경로는
// 이 도구로 시험할 수 없다. memo·forwardRef·Provider 같은 객체 타입 엘리먼트는 펼치지 못하고 오류를 낸다.
// 쓰는 테스트 파일은 훅이 동작하도록 맨 위에서 react를 이 파일의 stubHooks로 바꿔야 한다:
//   vi.mock("react", async (original) => (await import("../testing/shallow")).stubHooks(await original()));
import type { ReactElement } from "react";

export type Node = string | number | boolean | null | undefined | Node[] | Tree;
export type Tree = { type: string; props: Record<string, unknown> & { children?: Node } };

// react를 가져오면 vi.mock 공장과 맞물려 멈추므로(이 파일은 그 공장 안에서 불러온다) 조각 기호를 직접 쓴다.
const FRAGMENT = Symbol.for("react.fragment");
let idCounter = 0;

/** 훅을 한 번 그린 값으로 고정한다(상태는 늘 처음 값, 효과는 돌지 않는다). */
export function stubHooks<T extends object>(actual: T): T {
  return {
    ...actual,
    useState: (initial: unknown) => [typeof initial === "function" ? (initial as () => unknown)() : initial, () => {}],
    useReducer: (_reducer: unknown, initial: unknown) => [initial, () => {}],
    useId: () => `:id${(idCounter += 1)}:`,
    useRef: (value: unknown) => ({ current: value }),
    useEffect: () => {},
    useLayoutEffect: () => {},
    useCallback: (fn: unknown) => fn,
    useMemo: (fn: () => unknown) => fn(),
  };
}

/** 함수 부품을 모두 펼쳐 문자열 태그만 남긴 트리로 바꾼다. */
export function expand(node: unknown): Node {
  if (Array.isArray(node)) return node.map(expand);
  if (node === null || typeof node !== "object") return node as Node;
  const element = node as ReactElement<Record<string, unknown>>;
  const { type, props } = element;
  if (typeof type === "function") return expand((type as (p: unknown) => unknown)(props));
  if (typeof type === "string") return { type, props: { ...props, children: expand(props.children) } };
  if (type === FRAGMENT) return expand(props.children);
  throw new Error(`펼칠 수 없는 엘리먼트 타입이에요: ${String((type as { $$typeof?: unknown }).$$typeof ?? type)}`);
}

function* walk(node: Node): Generator<Tree> {
  if (Array.isArray(node)) for (const child of node) yield* walk(child);
  else if (node !== null && typeof node === "object") {
    yield node;
    yield* walk(node.props.children);
  }
}

export function textOf(node: Node): string {
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "object") return textOf(node.props.children);
  return String(node);
}

export function findAll(tree: Node, type: string, match?: (element: Tree) => boolean): Tree[] {
  return [...walk(tree)].filter((element) => element.type === type && (match?.(element) ?? true));
}

/** 글이 정확히 맞거나(문자열) 정규식에 맞는 버튼 하나. 없거나 여럿이면 실패한다. */
export function button(tree: Node, name: string | RegExp): Tree {
  const found = findAll(tree, "button", (element) => (typeof name === "string" ? textOf(element) === name : name.test(textOf(element))));
  if (found.length !== 1) throw new Error(`버튼 "${String(name)}"이(가) ${found.length}개예요`);
  return found[0];
}

export function click(element: Tree): void {
  const onClick = element.props.onClick as (() => void) | undefined;
  if (!onClick) throw new Error("onClick이 없어요");
  onClick();
}

export function type(element: Tree, value: string): void {
  (element.props.onChange as (event: { target: { value: string } }) => void)({ target: { value } });
}

export function submit(element: Tree): void {
  (element.props.onSubmit as (event: { preventDefault: () => void }) => void)({ preventDefault: () => {} });
}
