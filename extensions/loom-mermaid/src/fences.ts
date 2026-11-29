export type Fence = {
  source: string;
  indent: string;
  closed: boolean;
  nested: boolean;
};

export type Segment = { raw: string; mermaid?: Fence };

const OPENER = /^([ \t]*)(`{3,}|~{3,})[ \t]*(.*)$/;
const LIST_ITEM = /^ {0,3}(?:[-*+]|\d{1,9}[.)])(?:[ \t]|$)/;

type Opener = { indent: string; fence: string; info: string; nested: boolean };

function opener(body: string, inList: boolean): Opener | null {
  const open = body.match(OPENER);
  if (open === null) return null;
  const [, indent = "", fence = "", info = ""] = open;
  const nested = inList && indent.length > 0;
  const isIndentedCodeBlock = !nested && indent.replaceAll("\t", "    ").length > 3;
  const isInlineCode = fence.startsWith("`") && info.includes("`");
  if (isIndentedCodeBlock || isInlineCode) return null;
  return { indent, fence, info, nested };
}

function closerAt(lines: string[], start: number, { fence, nested }: Opener): number | undefined {
  const closer = new RegExp(`^${nested ? "[ \\t]*" : " {0,3}"}${fence[0]}{${fence.length},}[ \\t]*\\r?\\n?$`);
  const at = lines.findIndex((line, i) => i > start && closer.test(line));
  return at === -1 ? undefined : at;
}

function isListOpen(body: string, inList: boolean, afterBlank: boolean): boolean {
  if (LIST_ITEM.test(body)) return true;
  const endsList = afterBlank && !/^[ \t]/.test(body);
  return inList && !endsList;
}

function mermaidFence(content: string[], open: Opener, closed: boolean): Fence | undefined {
  if (open.info.trim().split(/\s+/, 1)[0]?.toLowerCase() !== "mermaid") return undefined;
  const ownIndent = new RegExp(`^[ \\t]{0,${open.indent.length}}`);
  const source = content.map((line) => line.replace(ownIndent, "")).join("");
  return {
    source: closed ? source.replace(/\r?\n$/, "") : source,
    indent: open.indent,
    closed,
    nested: open.nested,
  };
}

export function scanFences(markdown: string): Segment[] {
  const lines = markdown.match(/[^\n]*\n|[^\n]+/g) ?? [];
  const segments: Segment[] = [];
  let text = "";
  let inList = false;
  let afterBlank = false;

  for (let i = 0; i < lines.length; ) {
    const line = lines[i] as string;
    const body = line.replace(/\r?\n$/, "");
    const open = opener(body, inList);
    if (open === null) {
      const isBlank = body.trim() === "";
      if (!isBlank) inList = isListOpen(body, inList, afterBlank);
      afterBlank = isBlank;
      text += line;
      i++;
      continue;
    }

    const closer = closerAt(lines, i, open);
    const closed = closer !== undefined;
    const end = closer ?? lines.length;
    const next = closed ? end + 1 : end;
    const raw = lines.slice(i, next).join("");
    const mermaid = mermaidFence(lines.slice(i + 1, end), open, closed);
    i = next;
    inList = inList && open.nested;
    afterBlank = false;

    if (mermaid === undefined) {
      text += raw;
      continue;
    }
    if (text) segments.push({ raw: text });
    text = "";
    segments.push({ raw, mermaid });
  }
  if (text) segments.push({ raw: text });
  return segments;
}
