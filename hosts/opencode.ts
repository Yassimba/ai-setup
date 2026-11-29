import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import mcp from "../.mcp.json" with { type: "json" };
import { root, runHooks } from "./hooks";
import { rolesRpc, skillDirs } from "./roles";

function readFrontmatter(path: string) {
  const [, front = "", body = ""] = readFileSync(path, "utf8").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/) ?? [];
  const field = (key: string) => front.match(new RegExp(`^${key}:\\s*(.*)$`, "m"))?.[1]?.trim() ?? "";
  return { name: field("name"), description: field("description"), path, body: body.trim() };
}

const agents = readdirSync(join(root, "agents"))
  .filter((file) => file.endsWith(".md"))
  .map((file) => readFrontmatter(join(root, "agents", file)));

const openCodeMcpServers = Object.fromEntries(
  Object.entries<any>(mcp.mcpServers).map(([name, s]) => [
    name,
    s.url
      ? { type: "remote", url: s.url, ...(s.headers && { headers: s.headers }) }
      : { type: "local", command: [s.command, ...(s.args ?? [])], ...(s.env && { environment: s.env }) },
  ]),
);

const openCode1 = async (_input: unknown, options?: { roles?: string[] }) => ({
  config: async (config: any) => {
    ((config.skills ??= {}).paths ??= []).push(...skillDirs(options?.roles));
    config.agent ??= {};
    for (const a of agents) config.agent[a.name] ??= { mode: "subagent", description: a.description, prompt: a.body };
    config.mcp = { ...openCodeMcpServers, ...config.mcp };
  },
  event: async ({ event }: any) => {
    if (event.type === "session.created") runHooks("SessionStart");
  },
});

async function openCode2(ctx: any) {
  let roles: string[] = (await ctx.storage.get("roles")) ?? [];
  await ctx.rpc.register(rolesRpc, {
    get: async () => roles,
    set: async (picked: string[]) => {
      await ctx.storage.set("roles", (roles = picked));
      await ctx.skill.reload();
      return roles;
    },
  });
  await ctx.skill.transform((editor: any) => {
    for (const dir of skillDirs(roles)) {
      const { name, description, path, body } = readFrontmatter(join(dir, "SKILL.md"));
      editor.add({ id: name, name, description, path, content: body });
    }
  });
  await ctx.agent.transform((editor: any) => {
    for (const a of agents)
      editor.update(a.name, (agent: any) => Object.assign(agent, { mode: "subagent", description: a.description, system: a.body }));
  });
  await ctx.mcp.transform((editor: any) => {
    for (const [name, server] of Object.entries(openCodeMcpServers)) editor.set(name, server);
  });

  const controller = new AbortController();
  void (async () => {
    // OpenCode 2 runs setup() once per open folder, and each one sees every folder's events.
    for await (const event of ctx.event.subscribe({ signal: controller.signal, types: ["session.created"] }))
      if (event.location.directory === ctx.location.directory) runHooks("SessionStart");
  })();
  return () => controller.abort();
}

export default { id: "loom", server: openCode1, setup: openCode2 };
