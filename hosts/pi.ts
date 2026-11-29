import mcp from "../.mcp.json" with { type: "json" };
import { runHooks } from "./hooks";

export default function (pi: any) {
  for (const [name, config] of Object.entries(mcp.mcpServers)) pi.registerMcpServer(name, config);
  pi.on("session_start", () => runHooks("SessionStart"));
}
