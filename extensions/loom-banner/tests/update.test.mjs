import assert from "node:assert/strict";
import { test } from "node:test";
import { updateAvailable } from "../src/update.ts";

const latest = "a".repeat(40);
const git = (holdsLatest) => async (argv) => {
  if (argv[1] === "ls-remote") return `${latest}\trefs/heads/main\n`;
  return holdsLatest ? "" : undefined;
};

test("an install at an older commit has an update", async () => {
  assert.equal(await updateAvailable("b".repeat(12), git(false)), true);
});

test("an install at the newest commit has none, whole or cut short", async () => {
  assert.equal(await updateAvailable(latest, git(false)), false);
  assert.equal(await updateAvailable(`${latest.slice(0, 12)}\n`, git(false)), false);
});

test("a checkout ahead of main has none", async () => {
  assert.equal(await updateAvailable("b".repeat(40), git(true)), false);
});

test("no known commit, or no answer from the remote, means no notice", async () => {
  assert.equal(await updateAvailable(undefined, git(false)), false);
  assert.equal(await updateAvailable("b".repeat(12), async () => undefined), false);
});
