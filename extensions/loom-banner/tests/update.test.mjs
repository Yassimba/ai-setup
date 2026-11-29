import assert from "node:assert/strict";
import { test } from "node:test";
import { updateAvailable } from "../src/update.ts";

const latest = "a".repeat(40);
const remote = async () => `${latest}\trefs/heads/main\n`;

test("an install at an older commit has an update", async () => {
  assert.equal(await updateAvailable("b".repeat(12), remote), true);
});

test("an install at the newest commit has none, whole or cut short", async () => {
  assert.equal(await updateAvailable(latest, remote), false);
  assert.equal(await updateAvailable(latest.slice(0, 12), remote), false);
});

test("no known commit, or no answer from the remote, means no notice", async () => {
  assert.equal(await updateAvailable(undefined, remote), false);
  assert.equal(await updateAvailable("b".repeat(12), async () => undefined), false);
});
