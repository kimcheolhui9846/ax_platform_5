import type { DocumentFormat } from "./documentFormats";

/** 내보내기 대화상자 상태: 열림과 고른 형식. 형식은 닫아도 남겨 다음에 같은 형식으로 시작한다. */
export type ExportState = { open: boolean; format: DocumentFormat };

export const EXPORT_INITIAL: ExportState = { open: false, format: "pdf" };

/** 내보내기 대화상자에 일어난 일. 준비하기는 닫으면서 파일 만들기를 시작한다는 뜻이다. */
export type ExportEvent = { type: "open" } | { type: "choose"; format: DocumentFormat } | { type: "prepare" } | { type: "close" } | { type: "disabled" };

/** [순수] 다음 상태. 막히거나 닫으면 열림만 거둔다. 형식 고르기는 열려 있을 때만 받는다. */
export function exportAfter(state: ExportState, event: ExportEvent): ExportState {
  switch (event.type) {
    case "open":
      return { ...state, open: true };
    case "choose":
      return state.open ? { ...state, format: event.format } : state;
    case "prepare":
    case "close":
    case "disabled":
      return { ...state, open: false };
  }
}

/** [순수] 대화상자에 보일 내보낼 대상: 문서 이름과 버전. 파일 이름(`{작업 이름}_V{n}`)의 버전 꼬리를 떼어 읽기 좋게 나눈다. */
export function exportTarget(basename: string): string {
  return basename.replace(/_V(\d+)$/, " · V$1");
}
