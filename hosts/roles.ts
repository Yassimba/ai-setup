import { readdirSync } from "node:fs";
import { join } from "node:path";
import marketplace from "../.claude-plugin/marketplace.json" with { type: "json" };
import { root } from "./hooks";

export const roles = marketplace.plugins.filter((plugin) => "skills" in plugin);
const strings = { type: "array", items: { type: "string" } } as const;

export const rolesRpc = { id: "loom.roles", methods: { get: { input: {}, output: strings }, set: { input: strings, output: strings } }, events: {} };

export function skillDirs(picked: string[] = []) {
  const wanted = roles.filter((role) => picked.includes(role.name)).flatMap((role) => role.skills);
  return readdirSync(join(root, "skills"))
    .filter((name) => !wanted.length || wanted.includes(`./skills/${name}`))
    .map((name) => join(root, "skills", name));
}
