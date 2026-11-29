import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";

const PROVIDERS = ["openai", "openai-codex", "xai"];
const KEY = "pi-fast";
const SUBAGENT_ENV = "PI_FAST_DESIRED";

const tellSubagents = (on: boolean) => {
  process.env[SUBAGENT_ENV] = on ? "1" : "0";
};

function startsOn(flag: boolean, fromParent: string | undefined, savedInSession: boolean | undefined): boolean {
  if (flag) return true;
  if (fromParent) return fromParent === "1";
  return savedInSession ?? false;
}

export default function (pi: ExtensionAPI) {
  let on = false;

  const supports = (model: ExtensionContext["model"]) => PROVIDERS.includes(model?.provider ?? "");
  const show = (ctx: ExtensionContext, model = ctx.model) => ctx.ui.setStatus(KEY, on && supports(model) ? "fast" : undefined);

  pi.registerFlag("fast", { description: "Request priority responses for this session", type: "boolean", default: false });

  pi.registerCommand("fast", {
    description: "Turn priority requests on or off",
    handler: async (_args, ctx) => {
      on = !on;
      pi.appendEntry(KEY, { on });
      tellSubagents(on);
      show(ctx);
      if (on && !supports(ctx.model)) ctx.ui.notify("Fast Mode is on, but only OpenAI, Codex and xAI models take priority requests.", "warning");
    },
  });

  pi.on("session_start", (_event, ctx) => {
    const saved = ctx.sessionManager.getBranch().findLast((entry) => entry.type === "custom" && entry.customType === KEY) as
      | { data?: { on: boolean } }
      | undefined;
    const flag = pi.getFlag("fast") === true;
    if (flag) tellSubagents(true);
    on = startsOn(flag, process.env[SUBAGENT_ENV], saved?.data?.on);
    show(ctx);
  });

  pi.on("model_select", (event, ctx) => show(ctx, event.model));

  pi.on("before_provider_request", (event, ctx) => (on && supports(ctx.model) ? { ...(event.payload as object), service_tier: "priority" } : undefined));
}
