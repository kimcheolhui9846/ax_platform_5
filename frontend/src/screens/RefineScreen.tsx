import { useId, useState } from "react";

import type { FlowItem, ResultSection } from "../api/types";
import { Composer } from "../components/Composer";
import { FlowSummary } from "../components/FlowSummary";
import { REFINE_REQUEST_MAX } from "../lib/nextSteps";
import type { RefineItem } from "../lib/nextSteps";

type MainProps = {
  sections: ResultSection[];
  items: RefineItem[];
  text: string;
  busy: boolean;
  canGenerate: boolean;
  onTextChange: (text: string) => void;
  onRefine: (text: string, sectionOrder: number | null) => void;
  onItem: (action: RefineItem["action"]) => void;
  onBack: () => void;
};

/** 보완 메뉴: 위는 '고쳐 달라고 말하기'(입력에서 보낸다), 아래는 고르는 보완 방법 목록(12.05 15). 돌아가기는 글자 버튼이다. */
export function RefineMain({ sections, items, text, busy, canGenerate, onTextChange, onRefine, onItem, onBack }: MainProps) {
  const [order, setOrder] = useState<number | null>(null); // 고를 섹션은 이 화면 안에서 끝나는 UI 상태다
  const selectId = useId();
  return (
    <section className="card stack" aria-label="이 과제 더 보완하기">
      <h1>이 과제 더 보완하기</h1>
      <div className="stack8">
        <p className="label">고쳐 달라고 말하기</p>
        <div className="stack8">
          <label htmlFor={selectId} className="small muted">
            고칠 곳
          </label>
          <select id={selectId} className="refine-section" disabled={busy} value={order ?? ""} onChange={(event) => setOrder(event.target.value === "" ? null : Number(event.target.value))}>
            <option value="">결과 전체</option>
            {sections.map((section) => (
              <option key={section.order} value={section.order}>
                {section.heading}
              </option>
            ))}
          </select>
        </div>
        <Composer
          label="어떻게 고치면 좋을지 한 줄로 적어 주세요"
          value={text}
          placeholder="예: 가격 부분을 더 구체적으로, 전체를 더 짧게"
          rows={3}
          maxLength={REFINE_REQUEST_MAX}
          submitLabel="이렇게 고쳐 주세요"
          busy={busy}
          canSubmit={canGenerate}
          onChange={onTextChange}
          onSubmit={(request) => onRefine(request, order)}
        />
        <p className="small muted">AI가 지금 결과를 바탕으로 다시 써요. 새 버전으로 쌓이고, 지난 버전은 그대로 남아요.</p>
      </div>
      <div className="stack8" aria-label="다른 보완 방법">
        <p className="label">다른 보완 방법</p>
        <ul className="method-list">
          {items.map((item) => (
            <li key={item.action}>
              <button type="button" className="method-item" disabled={item.disabled} onClick={() => onItem(item.action)}>
                <span className="method-name">{item.label}</span>
                <span className="small muted">{item.description}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <button type="button" className="btn textbtn refine-back" disabled={busy} onClick={onBack}>
        ← 결과로 돌아가기
      </button>
    </section>
  );
}

export function RefineSide({ flow }: { flow: FlowItem[] }) {
  return (
    <section className="card side-card stack" aria-label="지금 결과의 기준">
      <h2>질문과 답변 흐름</h2>
      <FlowSummary flow={flow} />
    </section>
  );
}
