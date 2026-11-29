import { exec } from "node:child_process";
import { join } from "node:path";
import config from "../hooks/hooks.json" with { type: "json" };

const env = { ...process.env, CLAUDE_PLUGIN_ROOT: join(import.meta.dirname, "..") };

export function runHooks(event: keyof typeof config.hooks) {
  for (const group of config.hooks[event]) for (const hook of group.hooks) exec(hook.command, { env }).stdin?.end();
}
