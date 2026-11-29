import { diagramKind } from "./loom-mermaid/index.ts";

const COMMENT = /%%[^\n]*/;
const QUOTED_MAYBE_UNFINISHED = /"(?:\\[\s\S]?|[^"\\])*(?:"|$)/;
const BRACKET_OR_STATEMENT_END = /[[\]()\n;]/;
const TOKENS = new RegExp([COMMENT, QUOTED_MAYBE_UNFINISHED, BRACKET_OR_STATEMENT_END].map((token) => token.source).join("|"), "g");

function* streamingPrefixes(text: string): Generator<string> {
  const ends: number[] = [];
  let depth = 0;
  for (const match of text.matchAll(TOKENS)) {
    const c = match[0];
    if (c === "[" || c === "(") depth++;
    else if (c === "]" || c === ")") depth = Math.max(0, depth - 1);
    else if (depth === 0 && (c === "\n" || c === ";")) ends.push(match.index + 1);
  }
  for (let i = ends.length - 1; i >= 0; i--) yield text.slice(0, ends[i]);
}

export function drawArriving<T>(source: string, drawSource: (source: string) => T | null): T | "pending" | null {
  if (diagramKind(source) === null) return null;
  for (const prefix of streamingPrefixes(source)) {
    const out = drawSource(prefix);
    if (out !== null) return out;
  }
  return "pending";
}
