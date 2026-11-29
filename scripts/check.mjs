import assert from "node:assert";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import marketplace from "../.claude-plugin/marketplace.json" with { type: "json" };

function checkFrontmatter(file, name) {
  const front = readFileSync(file, "utf8").match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  assert.match(front, new RegExp(`^name: ${name}$`, "m"), `${file}: frontmatter name must be "${name}"`);
  assert.match(front, /^description: \S/m, `${file}: frontmatter needs a description`);
}

for (const name of readdirSync("skills")) checkFrontmatter(`skills/${name}/SKILL.md`, name);
for (const file of readdirSync("agents")) checkFrontmatter(`agents/${file}`, file.slice(0, -3));

const roles = marketplace.plugins.filter((plugin) => plugin.skills);
const general = roles.find((role) => role.name === "loom-general").skills;
for (const role of roles) {
  for (const skill of role.skills) assert(existsSync(skill), `${role.name} lists ${skill}, which does not exist`);
  for (const skill of general) assert(role.skills.includes(skill), `${role.name} must list ${skill}, because loom-general does`);
}

assert(!existsSync(".claude-plugin/plugin.json"), ".claude-plugin/plugin.json at the repo root stops roles from loading");
