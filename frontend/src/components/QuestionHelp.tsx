import type { QuestionHelpView } from "../api/types";
import type { Piece } from "../lib/terms";
import { TermText } from "./TermText";

/** '왜 묻나요?'를 펼친 내용. why는 용어를 표시한 조각으로 받는다. */
export function QuestionHelpBody({ help, whyPieces }: { help: QuestionHelpView; whyPieces: Piece[] }) {
  return (
    <div className="question-help stack8">
      <p>
        <TermText pieces={whyPieces} />
      </p>
      <p className="muted">{`예: ${help.example}`}</p>
      <p className="small muted">잘 모르겠으면 '아직 모르겠어요'를 눌러도 돼요.</p>
    </div>
  );
}
