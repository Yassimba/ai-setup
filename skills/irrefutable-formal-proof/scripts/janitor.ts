import fs from "node:fs";
import { finished } from "node:stream/promises";
import { killGroup } from "./kill.ts";

const [pid, ...dirs] = process.argv.slice(2);

let input = "";
process.stdin.setEncoding("utf8").on("data", (chunk: string) => (input += chunk));
await finished(process.stdin).catch(() => {});
await killGroup(Number(pid), !input.includes("exited"));
for (const dir of dirs) fs.rmSync(dir, { recursive: true, force: true });
