import type { GlossaryTerm } from "../api/types";

export type Piece = { kind: "text"; text: string } | { kind: "term"; text: string; entry: GlossaryTerm };

const LATIN = /^[A-Za-z0-9]+$/;
const WORD_CHAR = /[A-Za-z0-9]/;

function spellings(glossary: GlossaryTerm[]): { spelling: string; entry: GlossaryTerm }[] {
  return glossary
    .flatMap((entry) => [entry.term, ...entry.aliases].filter((spelling) => spelling !== "").map((spelling) => ({ spelling, entry })))
    .sort((a, b) => b.spelling.length - a.spelling.length); // 긴 표기가 먼저(시장 규모 > 시장)
}

function isWholeWord(text: string, at: number, spelling: string): boolean {
  if (!LATIN.test(spelling)) return true;
  const before = text[at - 1] ?? "";
  const after = text[at + spelling.length] ?? "";
  return !WORD_CHAR.test(before) && !WORD_CHAR.test(after);
}

/** [순수] 글을 글 조각·용어 조각으로 나눈다. 같은 용어는 처음 한 번만, skip에 있는 용어(대표 이름)는 표시하지 않는다. */
export function markTerms(text: string, glossary: GlossaryTerm[], skip: ReadonlySet<string> = new Set()): Piece[] {
  const candidates = spellings(glossary);
  const seen = new Set(skip);
  const pieces: Piece[] = [];
  let plain = "";
  let i = 0;
  while (i < text.length) {
    const hit = candidates.find((c) => !seen.has(c.entry.term) && text.startsWith(c.spelling, i) && isWholeWord(text, i, c.spelling));
    if (hit) {
      if (plain) pieces.push({ kind: "text", text: plain });
      plain = "";
      pieces.push({ kind: "term", text: hit.spelling, entry: hit.entry });
      seen.add(hit.entry.term);
      i += hit.spelling.length;
    } else {
      plain += text[i];
      i += 1;
    }
  }
  if (plain || pieces.length === 0) pieces.push({ kind: "text", text: plain });
  return pieces;
}

/** [순수] 한 섹션의 여러 글. 앞 글에서 표시한 용어는 뒤 글에서 표시하지 않는다. */
export function markSection(texts: string[], glossary: GlossaryTerm[]): Piece[][] {
  const seen = new Set<string>();
  return texts.map((text) => {
    const pieces = markTerms(text, glossary, seen);
    for (const p of pieces) if (p.kind === "term") seen.add(p.entry.term);
    return pieces;
  });
}

/** [순수] 열어 둔 용어가 지금 글 조각에 있을 때만 그 용어를 돌려준다(글이 바뀌어 없어졌으면 닫힌 것). */
export function openTerm(pieces: Piece[], open: string | null): string | null {
  return open !== null && pieces.some((p) => p.kind === "term" && p.entry.term === open) ? open : null;
}
