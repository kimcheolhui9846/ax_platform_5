import { describe, expect, it } from "vitest";

import type { MediaJob, MediaJobsView } from "../api/types";
import { LIMIT_TEXT, imageConfirmText, mediaCards, mediaFetchDelay, mediaLeft, mediaPollDelay } from "./media";

const job = (overrides: Partial<MediaJob> = {}): MediaJob => ({
  id: "media_1",
  kind: "image",
  status: "queued",
  version: 1,
  section_order: null,
  created_at: "2026-12-02T05:00:00Z",
  started_at: null,
  finished_at: null,
  asset_id: null,
  error: null,
  inserted_version: null,
  ...overrides,
});
const view = (jobs: MediaJob[], used = 0): MediaJobsView => ({ jobs, daily_limit: 10, used_today: used });
const T0 = Date.parse("2026-12-02T05:00:00Z");

describe("mediaPollDelay", () => {
  it("대기·만드는 중 작업이 있을 때만 3초", () => {
    expect(mediaPollDelay([job({ status: "queued" })])).toBe(3000);
    expect(mediaPollDelay([job({ status: "done" }), job({ status: "running" })])).toBe(3000);
    expect(mediaPollDelay([job({ status: "done" }), job({ status: "failed" })])).toBeNull();
    expect(mediaPollDelay([])).toBeNull();
  });
});

describe("mediaFetchDelay", () => {
  it("결과 화면이 아니면 받지 않는다", () => {
    expect(mediaFetchDelay({ sessionId: null, jobs: null, failures: 0 })).toBeNull();
  });
  it("아직 못 받았으면 바로 받고, 두 번 실패하면 그만둔다", () => {
    expect(mediaFetchDelay({ sessionId: "s", jobs: null, failures: 0 })).toBe(0);
    expect(mediaFetchDelay({ sessionId: "s", jobs: null, failures: 1 })).toBe(0);
    expect(mediaFetchDelay({ sessionId: "s", jobs: null, failures: 2 })).toBeNull();
  });
  it("받은 뒤에는 진행 중인 작업이 있을 때만 다시 받는다", () => {
    expect(mediaFetchDelay({ sessionId: "s", jobs: [job()], failures: 0 })).toBe(3000);
    expect(mediaFetchDelay({ sessionId: "s", jobs: [job({ status: "done" })], failures: 5 })).toBeNull();
  });
});

describe("mediaLeft", () => {
  it("남은 장수는 0 밑으로 내려가지 않는다", () => {
    expect(mediaLeft(view([], 3))).toBe(7);
    expect(mediaLeft(view([], 12))).toBe(0);
  });
});

describe("imageConfirmText", () => {
  it("예상 시간과 남은 장수를 넣는다", () => {
    expect(imageConfirmText(40, 7)).toBe("결과의 첫 내용을 바탕으로 참고 이미지 한 장을 만들어요. 약 40초 걸려요. 오늘 7장 더 만들 수 있어요.");
    expect(imageConfirmText(90, 1)).toContain("약 1분 30초 걸려요");
  });
  it("예상을 모르면 시간 문장을 뺀다", () => {
    expect(imageConfirmText(null, 2)).toBe("결과의 첫 내용을 바탕으로 참고 이미지 한 장을 만들어요. 오늘 2장 더 만들 수 있어요.");
  });
  it("한도 문구는 서버 문구와 같다", () => {
    expect(LIMIT_TEXT).toBe("오늘 만들 수 있는 이미지를 모두 만들었어요. 내일 다시 만들 수 있어요.");
  });
});

describe("mediaCards", () => {
  it("대기·만드는 중은 같은 제목과 남은 시간 줄", () => {
    const cards = mediaCards(view([job({ status: "running", started_at: "2026-12-02T05:00:00Z" })]), 40, T0 + 12_000);
    expect(cards[0]).toMatchObject({ id: "media_1", title: "이미지를 만들고 있어요", assetId: null, action: null });
    expect(cards[0].remaining?.text).toBe("예상 남은 시간 약 25초");
    expect(mediaCards(view([job()]), null, T0)[0].remaining).toBeNull();
  });
  it("완료는 미리보기와 '결과에 넣기', 넣은 뒤에는 버튼이 없다", () => {
    const done = job({ status: "done", asset_id: "asset_1" });
    expect(mediaCards(view([done]), 40, T0)[0]).toMatchObject({ title: "이미지가 준비됐어요", assetId: "asset_1", action: { kind: "insert", label: "결과에 넣기" } });
    expect(mediaCards(view([{ ...done, inserted_version: 3 }]), 40, T0)[0]).toMatchObject({ title: "결과에 넣었어요", assetId: "asset_1", action: null });
  });
  it("실패는 서버 문구와 '다시 만들기'", () => {
    expect(mediaCards(view([job({ status: "failed", error: "이미지를 만들지 못했어요. 잠시 뒤 다시 만들어 주세요." })]), 40, T0)[0]).toMatchObject({
      title: "이미지를 만들지 못했어요",
      detail: "이미지를 만들지 못했어요. 잠시 뒤 다시 만들어 주세요.",
      action: { kind: "retry", label: "다시 만들기" },
    });
  });
});
