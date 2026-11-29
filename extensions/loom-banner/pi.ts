import { join } from "node:path";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { truncateToWidth } from "@earendil-works/pi-tui";
import { LOGO, PURPLE } from "./src/logo.ts";
import { type Run, updateAvailable } from "./src/update.ts";

const root = join(import.meta.dirname, "../..");
const [red, green, blue] = [1, 3, 5].map((at) => Number.parseInt(PURPLE.slice(at, at + 2), 16));

export default function (pi: ExtensionAPI) {
  const shutdown = new AbortController();
  const run: Run = async (argv) => {
    const result = await pi.exec(argv[0], argv.slice(1), { cwd: root, timeout: 4000, signal: shutdown.signal }).catch(() => undefined);
    return result?.code === 0 ? result.stdout : undefined;
  };

  pi.on("session_start", (event, ctx) => {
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

    if (event.reason !== "startup" || process.env.PI_OFFLINE) return;
    void run(["git", "rev-parse", "HEAD"])
      .then((installed) => updateAvailable(installed, run))
      .then((available) => {
        if (available && !shutdown.signal.aborted) ctx.ui.notify("Loom has an update. Run `pi update` to get it.", "info");
      });
  });

  pi.on("session_shutdown", () => shutdown.abort());
}
