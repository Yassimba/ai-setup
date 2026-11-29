import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { ansiLines, drawMessage, GUIDANCE } from "./src/shared.ts";

function codeSpan(line: string): string {
  const content = line || " ";
  const longestRun = Math.max(0, ...Array.from(content.matchAll(/`+/g), (match) => match[0].length));
  const fence = "`".repeat(longestRun + 1);
  const padding = content.startsWith("`") || content.endsWith("`") ? " " : "";
  return `${fence}${padding}${content}${padding}${fence}`;
}

export default function (pi: ExtensionAPI): void {
  pi.registerMarkdownTransformer((markdown, context) => {
    if (context.messageType === "assistant-thinking") return markdown;
    return drawMessage(markdown, context.availableWidth, { arriving: context.isStreaming === true })
      .map(({ raw, indent, drawing }) => {
        if (drawing === null) return raw;
        if (drawing === "pending") return "_Drawing Mermaid…_\n";
        const lines = ansiLines(drawing).map((line) => indent + codeSpan(line));
        return lines.join("  \n") + (indent === "" || raw.endsWith("\n") ? "\n" : "");
      })
      .join("");
  });
  pi.on("before_agent_start", (event) => ({ systemPrompt: `${event.systemPrompt}\n\n${GUIDANCE}` }));
}
