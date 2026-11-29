import { expect, test } from "claude-code/testing";

test("the welcome header shows the Loom logo and the session's own lines", async ($) => {
  const ui = await $.ui.mount({
    plugin: "loom-banner",
    surface: "terminal",
    component: "Welcome",
    props: { version: "2.1.0", model: "Fable 5.2", plan: "Max", cwd: "~/code", agent: null, isLive: true },
  });
  const text = JSON.stringify(await ui.find({ type: "Box" }));
  expect(text).toContain("Loom");
  expect(text).toContain("Fable 5.2 · Max");
  expect(text).toContain("~/code");
  await ui.unmount();
});
