import { beforeEach, describe, expect, it, vi } from "vitest";

import type { GlossaryTerm } from "../api/types";
import { markTerms } from "../lib/terms";
import { expand, findAll } from "../testing/shallow";
import { TermText } from "./TermText";

const memo = vi.hoisted(() => ({ open: null as string | null, setOpen: vi.fn() }));

// 열림 상태를 테스트가 정한다(얕은 렌더러의 useState는 늘 처음 값이다)
vi.mock("react", async (original) => {
  const stubbed = (await import("../testing/shallow")).stubHooks((await original()) as object);
  return { ...stubbed, useState: () => [memo.open, memo.setOpen] };
});

const IR: GlossaryTerm = { term: "IR", aliases: [], meaning: "투자 설명", example: "예" };
const pieces = markTerms("다음 IR 준비", [IR]);

beforeEach(() => {
  memo.open = null;
  memo.setOpen.mockClear();
});

describe("TermText", () => {
  it("닫혀 있으면 풀이창 없이 aria-controls도 없다", () => {
    const tree = expand(<TermText pieces={pieces} />);
    const [btn] = findAll(tree, "button");
    expect(btn.props["aria-expanded"]).toBe(false);
    expect(btn.props["aria-controls"]).toBeUndefined();
    expect(findAll(tree, "span", (e) => e.props.role === "note")).toHaveLength(0);
  });

  it("열려 있으면 버튼의 aria-controls가 풀이창 id와 같다", () => {
    memo.open = "IR";
    const tree = expand(<TermText pieces={pieces} />);
    const [btn] = findAll(tree, "button");
    const [pop] = findAll(tree, "span", (e) => e.props.role === "note");
    expect(btn.props["aria-expanded"]).toBe(true);
    expect(pop.props.id).toBeTruthy();
    expect(btn.props["aria-controls"]).toBe(pop.props.id);
  });

  it("Escape를 누르면 풀이창을 닫는다(다른 키는 아무 일도 없다)", () => {
    memo.open = "IR";
    const [btn] = findAll(expand(<TermText pieces={pieces} />), "button");
    const onKeyDown = btn.props.onKeyDown as (e: { key: string }) => void;
    onKeyDown({ key: "Enter" });
    expect(memo.setOpen).not.toHaveBeenCalled();
    onKeyDown({ key: "Escape" });
    expect(memo.setOpen).toHaveBeenCalledWith(null);
  });

  it("누르면 그 용어를 열고, 열린 상태에서 누르면 닫는다", () => {
    const [closed] = findAll(expand(<TermText pieces={pieces} />), "button");
    (closed.props.onClick as () => void)();
    expect(memo.setOpen).toHaveBeenLastCalledWith("IR");
    memo.open = "IR";
    const [opened] = findAll(expand(<TermText pieces={pieces} />), "button");
    (opened.props.onClick as () => void)();
    expect(memo.setOpen).toHaveBeenLastCalledWith(null);
  });

  it("글이 바뀌어 열어 둔 용어가 없어지면 풀이창이 닫힌다", () => {
    memo.open = "IR";
    const tree = expand(<TermText pieces={markTerms("다른 글", [IR])} />);
    expect(findAll(tree, "span", (e) => e.props.role === "note")).toHaveLength(0);
  });

  it("열어 둔 용어가 글에서 없어지면 열림을 지운다(그 용어가 다시 나와도 저절로 열리지 않게)", () => {
    memo.open = "IR";
    expand(<TermText pieces={markTerms("다른 글", [IR])} />);
    expect(memo.setOpen).toHaveBeenCalledWith(null);
  });

  it("열어 둔 용어가 글에 있으면 열림을 건드리지 않는다", () => {
    memo.open = "IR";
    expand(<TermText pieces={pieces} />);
    expect(memo.setOpen).not.toHaveBeenCalled();
  });
});
