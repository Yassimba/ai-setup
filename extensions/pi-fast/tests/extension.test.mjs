import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import piFast from "../pi.ts";

const HANDOFF = "PI_FAST_DESIRED";
afterEach(() => delete process.env[HANDOFF]);

function load({ flag = false, entries = [], model = { provider: "openai", id: "gpt-6-astra" } } = {}) {
  const handlers = new Map();
  let command;
  const statuses = [];
  const warnings = [];
  const ctx = {
    model,
    sessionManager: { getBranch: () => entries },
    ui: { setStatus: (_key, text) => statuses.push(text), notify: (message) => warnings.push(message) },
  };
  piFast({
    registerFlag() {},
    getFlag: () => flag,
    registerCommand: (_name, spec) => (command = spec.handler),
    appendEntry: (customType, data) => entries.push({ type: "custom", customType, data }),
    on: (event, handler) => handlers.set(event, handler),
  });
  const emit = (event, payload = {}) => handlers.get(event)(payload, ctx);
  return { ctx, entries, statuses, warnings, emit, fast: () => command("", ctx), request: () => emit("before_provider_request", { payload: { model: "m" } }) };
}

test("a session starts with Fast Mode off and requests untouched", () => {
  const pi = load();
  pi.emit("session_start");
  assert.equal(pi.request(), undefined);
  assert.deepEqual(pi.statuses, [undefined]);
});

test("/fast turns priority requests on and off, and shows it in the status line", async () => {
  const pi = load();
  pi.emit("session_start");
  await pi.fast();
  assert.deepEqual(pi.request(), { model: "m", service_tier: "priority" });
  assert.equal(pi.statuses.at(-1), "fast");
  assert.equal(process.env[HANDOFF], "1");
  await pi.fast();
  assert.equal(pi.request(), undefined);
  assert.equal(pi.statuses.at(-1), undefined);
  assert.equal(process.env[HANDOFF], "0");
});

test("the choice is saved in the session and comes back on resume", async () => {
  const first = load();
  first.emit("session_start");
  await first.fast();
  delete process.env[HANDOFF];
  const resumed = load({ entries: first.entries });
  resumed.emit("session_start");
  assert.notEqual(resumed.request(), undefined);
});

test("--fast starts a session on, and beats a saved off", () => {
  const pi = load({ flag: true, entries: [{ type: "custom", customType: "pi-fast", data: { on: false } }] });
  pi.emit("session_start");
  assert.notEqual(pi.request(), undefined);
  assert.equal(process.env[HANDOFF], "1");
});

test("a subagent started after /fast inherits the choice", () => {
  process.env[HANDOFF] = "1";
  const subagent = load();
  subagent.emit("session_start");
  assert.notEqual(subagent.request(), undefined);
});

test("a model from another provider pauses Fast Mode, with one warning when it is turned on", async () => {
  const pi = load({ model: { provider: "anthropic", id: "claude" } });
  pi.emit("session_start");
  await pi.fast();
  assert.equal(pi.request(), undefined);
  assert.equal(pi.statuses.at(-1), undefined);
  assert.equal(pi.warnings.length, 1);

  pi.ctx.model = { provider: "xai", id: "future-model" };
  pi.emit("model_select", { model: pi.ctx.model });
  assert.notEqual(pi.request(), undefined);
  assert.equal(pi.statuses.at(-1), "fast");
});
