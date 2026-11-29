import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { truncateToWidth } from "@earendil-works/pi-tui";
import { LOGO, PURPLE } from "./src/logo.ts";

const [red, green, blue] = [1, 3, 5].map((at) => Number.parseInt(PURPLE.slice(at, at + 2), 16));

export default function (pi: ExtensionAPI) {
  pi.on("session_start", (_event, ctx) => {
    if (ctx.mode !== "tui" || !ctx.hasUI) return;
    ctx.ui.setHeader((_tui, theme) => ({
      render(width) {
        if (width < 48) return [truncateToWidth(theme.bold("Loom"), width, "")];
        const labels = [
          theme.bold("Loom"),
          theme.fg("muted", "Skills, subagents and tools in one setup."),
          "",
          `${theme.bold("/roles")} ${theme.fg("dim", "Pick which skills are on.")}`,
        ];
        return LOGO.map((line, row) => truncateToWidth(`\x1b[38;2;${red};${green};${blue}m${line}\x1b[39m${labels[row] ?? ""}`, width, ""));
      },
      invalidate() {},
    }));
  });
}
