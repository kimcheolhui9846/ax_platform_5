import { useState } from "react";

import type { GlossaryTerm } from "../api/types";
import type { Piece } from "../lib/terms";

/** 용어 풀이창 내용. */
export function TermPopover({ entry }: { entry: GlossaryTerm }) {
  return (
    <span className="term-pop" role="note">
      <strong>{entry.term}</strong> {entry.meaning} <span className="muted">{`예: ${entry.example}`}</span>
    </span>
  );
}

/** 용어 조각은 누르면 풀이창이 열리는 버튼이다. 같은 글 안에서는 풀이창 하나만 연다. */
export function TermText({ pieces }: { pieces: Piece[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      {pieces.map((piece, i) => {
        if (piece.kind === "text") return <span key={i}>{piece.text}</span>;
        const expanded = open === i;
        return (
          <span key={i} className="term-wrap">
            <button type="button" className="term" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : i)}>
              {piece.text}
            </button>
            {expanded && <TermPopover entry={piece.entry} />}
          </span>
        );
      })}
    </>
  );
}
