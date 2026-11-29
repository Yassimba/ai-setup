import { readFileSync } from "node:fs";

const [event, skill] = process.argv.slice(2);
const file = new URL(`../../skills/${skill}/SKILL.md`, import.meta.url);
const rules = readFileSync(file, "utf8")
  .replace(/^---\n[\s\S]*?\n---\n/, "")
  .trim();

console.log(
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: event,
      additionalContext: `The ${skill} skill is on from the start of this session. Follow it in every reply until the user turns it off.\n\n${rules}`,
    },
  }),
);
