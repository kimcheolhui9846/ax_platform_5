import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { makeSession, makeTask } from "../testing/factories";
import { ConfirmScreen } from "../screens/ConfirmScreen";
import { DeleteConfirm, RenameForm } from "./WorkItemDialogs";

const noop = () => {};

/** 한 줄 단추의 DOM 순서: 보조 버튼이 앞, 주 버튼이 맨 뒤(Tab 순서도 같다). */
function lastIsPrimary(html: string): boolean {
  const classes = [...html.matchAll(/<button[^>]*class="([^"]*)"/g)].map((m) => m[1]);
  return classes.length > 1 && classes[classes.length - 1].includes("primary") && classes.slice(0, -1).every((c) => !c.includes("primary"));
}

describe("한 줄 단추 순서(보조 → 주)", () => {
  it("작업 이름 바꾸기·삭제 확인", () => {
    expect(lastIsPrimary(renderToString(<RenameForm titleId="t" name="a" busy={false} onSave={noop} onCancel={noop} />))).toBe(true);
    expect(lastIsPrimary(renderToString(<DeleteConfirm titleId="t" name="a" busy={false} onDelete={noop} onCancel={noop} />))).toBe(true);
  });

  it("답변 확인 화면: 최신 결과가 있어도 낡아도 주 버튼이 맨 뒤", () => {
    const props = { task: makeTask(), busy: false, onAct: noop, editableFields: [], onEditAnswer: noop, onBackToQuestion: noop, onClearContext: noop };
    for (const result_stale of [false, true]) {
      const html = renderToString(<ConfirmScreen {...props} session={makeSession({ has_result: true, result_stale })} />);
      expect(lastIsPrimary(html)).toBe(true);
    }
  });
});
