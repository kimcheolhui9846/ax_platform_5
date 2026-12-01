import { describe, expect, it } from "vitest";

import { remainingView } from "./remaining";

const at = (elapsedSeconds: number, estimate: number | null) => remainingView(1000, 1000 + elapsedSeconds * 1000, estimate);

describe("remainingView", () => {
  it("예상 안이면 남은 시간을 5초 단위로 내려서 보인다", () => {
    expect(at(0, 40)).toEqual({ text: "예상 남은 시간 약 40초", percent: 0 });
    expect(at(12, 40)).toEqual({ text: "예상 남은 시간 약 25초", percent: 30 });
  });

  it("남은 시간은 최소 5초, 막대는 95를 넘지 않는다", () => {
    expect(at(38, 40)).toEqual({ text: "예상 남은 시간 약 5초", percent: 95 });
    expect(at(40, 40)).toEqual({ text: "예상 남은 시간 약 5초", percent: 95 });
  });

  it("1분이 넘으면 분과 초로 보인다", () => {
    expect(at(0, 90)?.text).toBe("예상 남은 시간 약 1분 30초");
    expect(at(0, 120)?.text).toBe("예상 남은 시간 약 2분");
  });

  it("예상을 넘으면 초과 문구, 두 배를 넘으면 오래 걸리는 문구다", () => {
    expect(at(41, 40)).toEqual({ text: "예상보다 조금 더 걸려요. 거의 다 됐어요.", percent: 95 });
    expect(at(79, 40)?.text).toBe("예상보다 조금 더 걸려요. 거의 다 됐어요.");
    expect(at(80, 40)).toEqual({ text: "예상보다 오래 걸리고 있어요. 입력한 내용은 그대로 있어요.", percent: 95 });
    expect(at(81, 40)?.percent).toBe(95);
  });

  it("예상을 모르면 null이다", () => {
    expect(at(10, null)).toBeNull();
  });
});
