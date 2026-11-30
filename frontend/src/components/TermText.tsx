import { useId, useState } from "react";

import type { GlossaryTerm } from "../api/types";
import { openTerm } from "../lib/terms";
import type { Piece } from "../lib/terms";

/** 용어 풀이창 내용. */
export function TermPopover({ entry, id }: { entry: GlossaryTerm; id?: string }) {
  return (
    <span id={id} className="term-pop" role="note">
      <strong>{entry.term}</strong> {entry.meaning} <span className="muted">{`예: ${entry.example}`}</span>
    </span>
  );
}

/** 용어 조각은 누르면 풀이창이 열리는 버튼이다. 같은 글 안에서는 풀이창 하나만 연다. 열림은 용어로 기억해, 글이 바뀌어 그 용어가 없어지면 저절로 닫힌다. */
export function TermText({ pieces }: { pieces: Piece[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const popId = useId();
  const shown = openTerm(pieces, open);
  return (
    <>
      {pieces.map((piece, i) => {
        if (piece.kind === "text") return <span key={i}>{piece.text}</span>;
        const expanded = shown === piece.entry.term;
        return (
          <span key={i}>
            <button
              type="button"
              className="term"
              aria-expanded={expanded}
              aria-controls={expanded ? popId : undefined}
              onClick={() => setOpen(expanded ? null : piece.entry.term)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setOpen(null);
              }}
            >
              {piece.text}
            </button>
            {expanded && <TermPopover id={popId} entry={piece.entry} />}
          </span>
        );
      })}
    </>
  );
}
