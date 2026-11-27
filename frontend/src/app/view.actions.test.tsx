import { describe, expect, it, vi } from "vitest";

import { NOOP_HANDLERS } from "../preview/handlers";
import { makeResult, makeSession, makeTask, makeVersionView } from "../testing/factories";
import { button, click, expand, findAll, submit, type as typeInto } from "../testing/shallow";
import type { ScreenModel } from "./screenModel";
import type { Handlers } from "./view";
import { renderScreen } from "./view";

vi.mock("react", async (original) => (await import("../testing/shallow")).stubHooks(await original()));

const task = makeTask();

function handlers(): Handlers {
  return Object.fromEntries(Object.keys(NOOP_HANDLERS).map((name) => [name, vi.fn()])) as unknown as Handlers;
}

function draw(model: ScreenModel, on: Handlers) {
  const { main, side } = renderScreen(model, false, on);
  return { main: expand(main), side: side === null ? null : expand(side) };
}

describe("세 갈래(다음에 할 일)", () => {
  it("결과 화면 오른쪽 패널에 있고, 다른 과제는 보고 있는 버전에서 이어 간다", () => {
    const on = handlers();
    const result = makeResult({ version: { version: 3, created_at: "2026-10-16T09:00:00Z", reason: "first", saved: false } });
    const { side } = draw({ kind: "result", task, session: makeSession({ has_result: true }), result, images: {} }, on);
    click(button(side, "다른 과제로 이어가기"));
    expect(on.openNext).toHaveBeenCalledWith(3);
    click(button(side, "이 과제 더 보완하기"));
    expect(on.openRefine).toHaveBeenCalled();
    click(button(side, "이 과제 마무리"));
    expect(on.finish).toHaveBeenCalled();
  });

  it("저장 완료 화면에도 있고, 다른 과제는 최신이 아니라 저장한 그 버전에서 이어 간다", () => {
    const on = handlers();
    const version = makeVersionView({ version: { version: 2, created_at: "2026-10-16T09:00:00Z", reason: "first", saved: true }, latest: false });
    const session = makeSession({ has_result: true });
    const { main } = draw({ kind: "saved", task, session, version, images: {} }, on);
    click(button(main, "다른 과제로 이어가기"));
    expect(on.openNext).toHaveBeenCalledWith(2);
  });
});

describe("과제 고르기 화면", () => {
  it("과제마다 한 줄이고, 누르면 지금 세션·버전을 출처로 알린다", () => {
    const on = handlers();
    const items = [
      { task_type: "branding", title: "브랜딩", description: "이름·슬로건·톤", carried_count: 4, started_session_id: null },
      { task_type: "marketing_content", title: "마케팅 콘텐츠", description: "SNS 문구", carried_count: 0, started_session_id: "sess_mk" },
    ];
    const session = makeSession({ session_id: "sess_9" });
    const { main } = draw({ kind: "next", task, session, version: 2, items }, on);
    expect(findAll(main, "li")).toHaveLength(2);
    click(button(main, "이 결과로 시작"));
    expect(on.pickNext).toHaveBeenCalledWith(
      expect.objectContaining({ taskType: "branding", startedSessionId: null }),
      { sessionId: "sess_9", version: 2 },
    );
    click(button(main, "이어서 하기"));
    expect(on.pickNext).toHaveBeenLastCalledWith(
      expect.objectContaining({ taskType: "marketing_content", startedSessionId: "sess_mk" }),
      { sessionId: "sess_9", version: 2 },
    );
  });
});

describe("보완 메뉴 화면", () => {
  const model: ScreenModel = {
    kind: "refine",
    task,
    session: makeSession({ has_result: true, can_generate: true }),
    result: makeResult(),
    draft: "더 짧게",
    draftKey: "refine:sess_1",
  };

  it("입력 칸은 draftKey 초안에 묶인다", () => {
    const on = handlers();
    const { main } = draw(model, on);
    typeInto(findAll(main, "textarea")[0], "더 구체적으로");
    expect(on.changeInput).toHaveBeenCalledWith("refine:sess_1", "더 구체적으로");
  });

  it("보내면 글과 전체(null)로 고쳐 달라고 한다", () => {
    const on = handlers();
    const { main } = draw(model, on);
    submit(findAll(main, "form")[0]);
    expect(on.refineRequest).toHaveBeenCalledWith("더 짧게", null);
  });

  it("'질문 더 받기'는 deepen을 부른다", () => {
    const on = handlers();
    const { main } = draw(model, on);
    click(button(main, /질문 더 받기/));
    expect(on.deepen).toHaveBeenCalled();
  });
});
