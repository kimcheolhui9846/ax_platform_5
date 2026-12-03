import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { MEDIA_DONE, MEDIA_LIMIT, MEDIA_RUNNING, PREVIEW_IMAGES, PREVIEW_IMAGE_ID } from "../preview/fixtures";
import { MediaPanel } from "./MediaPanel";

const noop = () => {};
const draw = (view: Parameters<typeof MediaPanel>[0]["view"], images = {}, busy = false) =>
  renderToString(<MediaPanel view={view} estimateSeconds={40} images={images} busy={busy} now={12_000} onRequest={noop} onInsert={noop} />);

describe("MediaPanel", () => {
  it("남은 장수가 있으면 만들기 버튼이 열려 있다", () => {
    expect(draw(MEDIA_RUNNING)).toMatch(/<button[^>]*class="btn full"[^>]*>이미지 만들기/);
    expect(draw(MEDIA_RUNNING)).not.toContain("disabled");
  });

  it("한도를 다 쓰면 버튼을 막고 한도 문구를 보인다", () => {
    const page = draw(MEDIA_LIMIT);
    expect(page).toMatch(/<button[^>]*disabled[^>]*>이미지 만들기/);
    expect(page).toContain("내일 다시 만들 수 있어요");
    expect(page).toContain("결과에 넣었어요");
  });

  it("준비된 이미지는 받은 미리보기를 그리고, 못 받았으면 빈 자리만 둔다", () => {
    expect(draw(MEDIA_DONE, PREVIEW_IMAGES)).toContain("<img");
    expect(draw(MEDIA_DONE, { [PREVIEW_IMAGE_ID]: null })).not.toContain("<img");
  });

  it("요청 중에는 카드 버튼도 막는다", () => {
    expect(draw(MEDIA_DONE, PREVIEW_IMAGES, true)).toMatch(/<button[^>]*disabled[^>]*>결과에 넣기/);
  });
});
