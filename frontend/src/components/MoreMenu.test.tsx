import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { MoreMenu } from "./MoreMenu";

const items = [
  { key: "rename", label: "이름 바꾸기", onSelect: vi.fn() },
  { key: "delete", label: "삭제", onSelect: vi.fn() },
];
const draw = (props: { disabled?: boolean; initialOpen?: boolean } = {}) => renderToString(<MoreMenu label="수제 향초 더보기" items={items} {...props} />);

describe("MoreMenu", () => {
  it("닫힌 채로는 버튼 하나뿐이고 메뉴가 있다는 것과 닫혀 있다는 것을 알린다(12.05 16)", () => {
    const html = draw();
    expect(html).toMatch(/<button[^>]*aria-haspopup="menu"[^>]*aria-expanded="false"[^>]*aria-label="수제 향초 더보기"[^>]*>더보기<\/button>|<button[^>]*aria-label="수제 향초 더보기"[^>]*aria-haspopup="menu"/);
    expect(html).not.toContain('role="menu"');
    expect(html).not.toContain("이름 바꾸기");
  });

  it("열리면 항목마다 menuitem이고, 버튼은 열림과 메뉴를 가리킨다", () => {
    const html = draw({ initialOpen: true });
    expect(html).toContain('aria-expanded="true"');
    const id = /aria-controls="([^"]+)"/.exec(html)?.[1];
    expect(id).toBeTruthy();
    expect(html).toContain(`<ul id="${id}" role="menu"`);
    expect(html.match(/role="menuitem"/g)).toHaveLength(2);
    expect(html).toContain("이름 바꾸기");
    expect(html).toContain("삭제");
  });

  it("막히면 열지 못한다(열린 채 막혀도 목록을 거둔다)", () => {
    const html = draw({ disabled: true, initialOpen: true });
    expect(html).toMatch(/<button[^>]*disabled=""/);
    expect(html).not.toContain('role="menu"');
  });
});
