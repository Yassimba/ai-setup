import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import marketplace from "../.claude-plugin/marketplace.json" with { type: "json" };
import mcp from "../.mcp.json" with { type: "json" };
import { runHooks } from "./hooks";

const root = join(import.meta.dirname, "..");
const tools = {};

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

function skillDirs(role?: string) {
  if (!role) return readdirSync(join(root, "skills")).map((name) => join(root, "skills", name));
  const entry = marketplace.plugins.find((plugin: any) => plugin.name === role && plugin.skills);
  if (!entry) throw new Error(`Loom has no role named "${role}"`);
  return entry.skills.map((skill: string) => join(root, skill));
}

const openCode1 = async (_input: unknown, options?: { role?: string }) => ({
  config: async (config: any) => {
    ((config.skills ??= {}).paths ??= []).push(...skillDirs(options?.role));
    config.agent ??= {};
    for (const a of agents) config.agent[a.name] ??= { mode: "subagent", description: a.description, prompt: a.body };
    config.mcp = { ...openCodeMcpServers, ...config.mcp };
  },
  event: async ({ event }: any) => {
    if (event.type === "session.created") runHooks("SessionStart");
  },
  tool: tools,
});

async function openCode2(ctx: any) {
  await ctx.skill.transform((editor: any) => {
    for (const dir of skillDirs(ctx.options?.role)) {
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
  await ctx.tool.transform((editor: any) => {
    for (const [name, tool] of Object.entries<any>(tools))
      editor.add({
        name,
        description: tool.description,
        input: { type: "object", properties: {}, additionalProperties: false },
        execute: async (input: unknown) => ({ content: await tool.execute(input) }),
      });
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
