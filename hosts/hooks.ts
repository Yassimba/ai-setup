import { exec } from "node:child_process";
import { join } from "node:path";
import { promisify } from "node:util";
import config from "../hooks/hooks.json" with { type: "json" };

export const root = join(import.meta.dirname, "..");
const env = { ...process.env, CLAUDE_PLUGIN_ROOT: root };
const run = promisify(exec);

function contextFrom(stdout: string): string {
  try {
    return JSON.parse(stdout).hookSpecificOutput?.additionalContext ?? "";
  } catch {
    return "";
  }
}

export async function runHooks(event: keyof typeof config.hooks) {
  const hooks = config.hooks[event].flatMap((group) => group.hooks);
  const contexts = await Promise.all(
    hooks.map((hook) => {
      const running = run(hook.command, { env });
      running.child.stdin?.end();
      return running.then(
        ({ stdout }) => contextFrom(stdout),
        () => "",
      );
    }),
  );
  return contexts.filter(Boolean).join("\n\n");
}
