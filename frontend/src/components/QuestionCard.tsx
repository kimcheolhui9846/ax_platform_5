import { useState } from "react";

import type { AnswerBody, GlossaryTerm, Question, QuestionHelpView } from "../api/types";
import { ANSWER_MAX, exampleActions, questionHint } from "../lib/question";
import type { ExampleAction } from "../lib/question";
import { markSection } from "../lib/terms";
import { Composer } from "./Composer";
import { OptionList } from "./OptionList";
import { PrivacyToggle } from "./PrivacyToggle";
import { QuestionHelpBody } from "./QuestionHelp";
import { TermText } from "./TermText";

type Props = {
  question: Question;
  help: QuestionHelpView | null; // 이 질문을 왜 묻는지(없는 질문도 있다)
  helpOpen: boolean; // 처음부터 펼칠지
  glossary: GlossaryTerm[];
  text: string; // 직접 답변 입력(보내기 전 초안. 값은 부모가 가진다)
  onTextChange: (text: string) => void;
  kicker: string;
  request: string;
  defaultPrivate: boolean; // 이 질문의 항목이 지금 AI에 보내지 않음으로 정해져 있는지
  busy: boolean;
  onAnswer: (body: AnswerBody) => void;
  onExample: (action: ExampleAction["action"], isPrivate: boolean) => void; // '다른 예시 보기'도 비공개 체크를 싣는다
  onEarlyDraft: () => void;
};

/** 질문 하나. 비공개 체크는 이 답에 실려 간다(기본은 정책·이전 설정). 질문이 바뀌면 부모가 key(question_id)로 새로 만들어 고른 답·입력이 비워진다. */
export function QuestionCard({ question, help, helpOpen, glossary, text, onTextChange, kicker, request, defaultPrivate, busy, onAnswer, onExample, onEarlyDraft }: Props) {
  const [hidden, setHidden] = useState(defaultPrivate);
  const [helpShown, setHelpShown] = useState(helpOpen);
  const [textPieces, whyPieces] = markSection([question.text, help?.why ?? ""], glossary); // 질문 글에서 표시한 용어는 도움말에서 다시 표시하지 않는다
  return (
    <section className="card question-card stack">
      <div className="notice stack8">
        <p className="small muted">내가 보낸 요청</p>
        <p>{request}</p>
      </div>
      <p className="small">{`◈ AI 코치 · ${kicker}`}</p>
      <h1 aria-label={question.text}>
        <TermText pieces={textPieces} />
      </h1>
      <p className="muted">{questionHint(question)}</p>
      {help && (
        <div className="stack8">
          <button type="button" className="btn help-toggle" aria-expanded={helpShown} onClick={() => setHelpShown(!helpShown)}>
            왜 묻나요?
          </button>
          {helpShown && <QuestionHelpBody help={help} whyPieces={whyPieces} />}
        </div>
      )}
      <PrivacyToggle label="🔒 이 답은 AI에 보내지 않기" checked={hidden} disabled={busy} onChange={setHidden} />
      <OptionList question={question} busy={busy} onChoose={(ids) => onAnswer({ answer_type: "option", option_ids: ids, private: hidden })} />
      <Composer
        label="직접 답변 · 의견"
        value={text}
        placeholder="내 생각을 적어 주세요"
        rows={2}
        maxLength={ANSWER_MAX}
        submitLabel="전송 ↑"
        busy={busy}
        onChange={onTextChange}
        onSubmit={(value) => onAnswer({ answer_type: "free_text", value, private: hidden })}
        actions={
          <>
            {exampleActions(question).map(({ action, label }) => (
              <button key={action} type="button" className="btn" disabled={busy} onClick={() => onExample(action, hidden)}>
                {label}
              </button>
            ))}
            <button type="button" className="btn" disabled={busy} onClick={() => onAnswer({ answer_type: "skip" })}>
              아직 모르겠어요
            </button>
          </>
        }
      />
      <div className="question-actions">
        <button type="button" className="btn" disabled={busy} onClick={onEarlyDraft}>
          현재 정보로 초안 만들기
        </button>
      </div>
    </section>
  );
}
