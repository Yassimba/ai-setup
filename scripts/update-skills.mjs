// `skills update` is not used: run by an agent, it writes to that agent's folder instead of skills/.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname } from "node:path";

const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const run = (command, ...args) => execFileSync(command, args, { stdio: "inherit" });
const { importedAgents } = read("package.json");

for (const [name, { source, ref, skillPath }] of Object.entries(read("skills-lock.json").skills)) {
  // A repo can hold one build of a skill per host. A lock entry with `ref` names the build to keep.
  const from = ref ? `https://github.com/${source}/tree/${ref}/${dirname(skillPath)}` : source;
  run("npx", "-y", "skills", "add", from, "--skill", name, "-a", "openclaw", "--copy", "-y");
  const { commit } = read("skills-lock.json").skills[name];
  for (const path of importedAgents[name] ?? [])
    run("curl", "-fsSO", "--output-dir", "agents", `https://raw.githubusercontent.com/${source}/${commit}/${path}`);
}
