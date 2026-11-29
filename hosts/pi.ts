import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { getAgentDir } from "@earendil-works/pi-coding-agent";
import mcp from "../.mcp.json" with { type: "json" };
import { runHooks } from "./hooks";
import { pickRoles, skillDirs } from "./roles";

const rolesFile = join(getAgentDir(), "loom-roles.json");
const savedRoles = (): string[] => (existsSync(rolesFile) ? JSON.parse(readFileSync(rolesFile, "utf8")) : []);

export default function (pi: any) {
  for (const [name, config] of Object.entries(mcp.mcpServers)) pi.registerMcpServer(name, config);
  pi.on("session_start", () => runHooks("SessionStart"));
  pi.on("resources_discover", () => ({ skillPaths: skillDirs(savedRoles()) }));
  pi.registerCommand("roles", {
    description: "Pick which Loom roles are on",
    handler: async (_args: string, ctx: any) => {
      const picked = await pickRoles(savedRoles(), async (rows) => {
        const labels = rows.map((row) => `${row.title} — ${row.description}`);
        return rows[labels.indexOf(await ctx.ui.select("Loom roles", labels))]?.value;
      });
      if (!picked) return;
      writeFileSync(rolesFile, JSON.stringify(picked));
      await ctx.reload();
    },
  });
}
