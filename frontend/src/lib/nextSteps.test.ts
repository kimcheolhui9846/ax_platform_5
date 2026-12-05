import { describe, expect, it } from "vitest";

import { makeSession } from "../testing/factories";
import { FINISH_OLD_VERSION_HINT, FINISH_STALE_HINT, nextSteps, nextTaskRows, refineItems } from "./nextSteps";

describe("nextSteps", () => {
  it("저장 전: 저장이 주 버튼이라 세 갈래는 모두 보조 버튼이고 모두 열린다", () => {
    const steps = nextSteps(makeSession({ has_result: true }), false, true, false);
    expect(steps.map((s) => s.action)).toEqual(["finish", "refine", "other"]);
    expect(steps[0]).toMatchObject({ label: "이 과제 마무리", primary: false, disabled: false, hint: null });
    expect(steps.some((s) => s.primary)).toBe(false);
  });

  it("저장했어도 마무리는 테두리 보조 버튼이다(12.05 05): 마무리 뒤에야 다른 과제가 주 버튼이 된다", () => {
    for (const [stale, latest] of [[false, true], [true, true], [false, false]] as const) {
      expect(nextSteps(makeSession({ has_result: true, result_stale: stale }), false, latest, true).some((s) => s.primary)).toBe(false);
    }
  });

  it("결과가 낡았으면 마무리를 막고 이유를 보인다", () => {
    const [finish] = nextSteps(makeSession({ has_result: true, result_stale: true }), false, true, false);
    expect(finish).toMatchObject({ disabled: true, hint: FINISH_STALE_HINT });
  });

  it("지난 버전을 보는 중이면 마무리를 막고 최신 버전에서 하라고 알린다", () => {
    const [finish] = nextSteps(makeSession({ has_result: true }), false, false, false);
    expect(finish).toMatchObject({ disabled: true, hint: FINISH_OLD_VERSION_HINT });
    const [done] = nextSteps(makeSession({ has_result: true, finished: true }), false, false, false);
    expect(done).toMatchObject({ label: "마무리했어요", disabled: true });
  });

  it("마무리했으면 마무리는 상태 글(버튼이 아님)이고 다른 과제가 주 버튼이다(12.05 09)", () => {
    const steps = nextSteps(makeSession({ has_result: true, finished: true }), false, true, true);
    expect(steps[0]).toMatchObject({ label: "마무리했어요", disabled: true, primary: false, status: true });
    expect(steps[2].primary).toBe(true);
    expect(nextSteps(makeSession({ has_result: true }), false, true, true)[0].status).toBe(false);
  });

  it("요청을 기다리는 동안은 모두 막는다", () => {
    expect(nextSteps(makeSession({ has_result: true }), true, true, false).every((s) => s.disabled)).toBe(true);
  });
});

describe("refineItems", () => {
  const base = { busy: false, canGenerate: true, resultStale: false, hasEditableAnswer: true, supplementCount: 2, evidenceSources: 1 };

  it("보완 방법을 순서대로 모은다", () => {
    expect(refineItems(base).map((i) => i.action)).toEqual(["deepen", "change_answers", "supplements", "edit_text", "evidence", "continue", "regenerate"]);
  });

  it("초안 다시 만들기는 결과가 최신일 때만(낡은 결과는 본문 배너가 맡는다), 막힘은 질문 더 받기와 같다", () => {
    expect(refineItems({ ...base, resultStale: true }).map((i) => i.action)).not.toContain("regenerate");
    const find = (input: typeof base) => refineItems(input).find((i) => i.action === "regenerate");
    expect(find(base)).toMatchObject({ label: "초안 다시 만들기", disabled: false });
    expect(find({ ...base, canGenerate: false })?.disabled).toBe(true);
    expect(find({ ...base, busy: true })?.disabled).toBe(true);
  });

  it("없는 방법은 빼고, 고칠 답이 없으면 답 고치기를 막는다", () => {
    const items = refineItems({ ...base, hasEditableAnswer: false, supplementCount: 0, evidenceSources: 0 });
    expect(items.map((i) => i.action)).toEqual(["deepen", "change_answers", "edit_text", "continue", "regenerate"]);
    expect(items[1].disabled).toBe(true);
  });

  it("질문 더 받기는 AI를 부를 수 있을 때만", () => {
    expect(refineItems({ ...base, canGenerate: false })[0].disabled).toBe(true);
    expect(refineItems({ ...base, busy: true }).every((i) => i.disabled)).toBe(true);
  });
});

describe("nextTaskRows", () => {
  it("가져올 내용 개수와 이미 한 과제를 보인다", () => {
    const rows = nextTaskRows([
      { task_type: "branding", title: "브랜딩", description: "d", carried_count: 3, started_session_id: null },
      { task_type: "ir_pitch", title: "IR", description: "d", carried_count: 0, started_session_id: "sess_9" },
    ]);
    expect(rows[0]).toMatchObject({ carried: "가져올 수 있는 내용 3개", started: false, actionLabel: "이 결과로 시작" });
    expect(rows[1]).toMatchObject({ carried: "가져올 내용이 없어요", started: true, actionLabel: "이어서 하기" });
  });

  it("버튼 글이 행마다 같아도 화면 읽기 도구가 구분하도록 과제 이름을 붙인 이름을 준다", () => {
    const rows = nextTaskRows([
      { task_type: "branding", title: "브랜딩", description: "d", carried_count: 3, started_session_id: null },
      { task_type: "ir_pitch", title: "IR", description: "d", carried_count: 0, started_session_id: "sess_9" },
    ]);
    expect(rows.map((r) => r.actionName)).toEqual(["브랜딩: 이 결과로 시작", "IR: 이어서 하기"]);
  });
});
