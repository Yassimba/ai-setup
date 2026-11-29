import { readdirSync } from "node:fs";
import { join } from "node:path";
import marketplace from "../.claude-plugin/marketplace.json" with { type: "json" };
import { root } from "./hooks";

const roles = marketplace.plugins.filter((plugin: any) => plugin.skills) as { name: string; description: string; skills: string[] }[];
const strings = { type: "array", items: { type: "string" } } as const;

export const rolesRpc = { id: "loom.roles", methods: { get: { input: {}, output: strings }, set: { input: strings, output: strings } }, events: {} };

export function skillDirs(picked: string[] = []) {
  const wanted = roles.filter((role) => picked.includes(role.name)).flatMap((role) => role.skills);
  return readdirSync(join(root, "skills"))
    .filter((name) => !wanted.length || wanted.includes(`./skills/${name}`))
    .map((name) => join(root, "skills", name));
}

export async function pickRoles(picked: string[], ask: (rows: { title: string; value: string; description: string }[]) => Promise<string | undefined>) {
  const on = new Set(picked);
  for (;;) {
    const choice = await ask([
      ...roles.map((role) => ({ title: `${on.has(role.name) ? "✓" : " "} ${role.name}`, value: role.name, description: role.description })),
      { title: "Done", value: "", description: "Save and reload skills. Nothing ticked means every skill." },
    ]);
    if (choice === undefined) return;
    if (!choice) return [...on];
    if (!on.delete(choice)) on.add(choice);
  }
}
