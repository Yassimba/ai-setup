# Loom

Skills, subagents, MCP servers, hooks and extensions that install in Claude Code,
Copilot, Codex, Pi and OpenCode from this one repo.

## Rules

1. **Everything exists once.** Do not copy a file to make it work in another
   host. If no host-native way exists, ask before you add machinery.
2. **Read the host's current documentation online before you change wiring.**
   These hosts change often.

## Where things go

| To add                | Do this                                                                                               |
| --------------------- | ----------------------------------------------------------------------------------------------------- |
| A skill               | `skills/<name>/SKILL.md`, frontmatter `name` (the folder name) and `description`                      |
| A subagent            | `agents/<name>.md`, frontmatter `name` and `description` only; the body is the prompt                 |
| An MCP server         | An entry in `.mcp.json` that uses `npx`, `uvx`, a command on PATH or a URL, never a file in this repo |
| A hook                | See [Hook](#hook)                                                                                     |
| An extension          | See [Extension](#extension)                                                                           |
| A role                | See [Role](#role)                                                                                     |
| Someone else's skill  | See [Someone else's skill](#someone-elses-skill)                                                      |
| Someone else's plugin | See [Someone else's plugin](#someone-elses-plugin)                                                    |

Skills, subagents and MCP servers need no other wiring. Every host finds them.

## Hook

1. Write the logic as a script in `hooks/scripts/`.
2. Register it in `hooks/hooks.json` with the path
   `"${CLAUDE_PLUGIN_ROOT}/hooks/scripts/<file>"`.

Pi and OpenCode run that file through `runHooks` in `hosts/hooks.ts`. They
ignore `matcher` and send nothing on stdin. Only `SessionStart` is connected;
for another event, call `runHooks("<event>")` from the matching host event in
`hosts/pi.ts` and `hosts/opencode.ts`.

## Extension

An extension is code that changes the host itself: tools, prompt sections,
interface. It lives in `extensions/<name>/`.

| File                                   | Host        | Also register it in               |
| -------------------------------------- | ----------- | --------------------------------- |
| `src/`                                 | shared      |                                   |
| `pi.ts`                                | Pi          | nothing                           |
| `extension.mjs`                        | Copilot     | nothing                           |
| `opencode.ts`                          | OpenCode    | an import in `hosts/opencode.ts`  |
| `hooks/`, `.claude-plugin/plugin.json` | Claude Code | `.claude-plugin/marketplace.json` |

Put the logic in `src/` with no host or npm imports, as plain `.mjs`, or as
`.ts` when the extension only targets hosts that load TypeScript (Pi, Claude
Code and OpenCode do). The host files only pass calls between the host and
`src/`.

To also offer an extension on its own in Pi, give it a `package.json` with a
name, a `version` and a `pi.extensions` entry, as `loom-mermaid` has. An
extension for Claude Code only needs no `package.json`: its marketplace entry
is how people get it.

## Release

Releases are made by [Changesets](https://changesets.dev). Never edit a
`version` or a `CHANGELOG.md` by hand.

1. With a change that users will notice, run `npx changeset`. Pick what it
   affects, `loom` or an extension, and write one line for users. Commit the
   file it adds to `.changeset/`.
2. The Release workflow keeps a pull request named "Version Packages" open. It
   holds the new versions and changelogs.
3. Merge that pull request to release. Each package gets a GitHub release, and
   each extension is published to npm.

Do not rename `release.yml`: npm trusts the workflow by its file name.

## Role

A role is a smaller install for one kind of user. It is one entry in
`.claude-plugin/marketplace.json` that lists skills from `skills/`:

```json
{
  "name": "loom-dev",
  "source": "./",
  "strict": false,
  "description": "Loom for developers",
  "skills": ["./skills/write-simply", "./skills/cleanup"]
}
```

- Every skill is in `loom` automatically. Add it to a role only if that role
  needs it.
- A skill calls another skill by writing `/skill-name`. A role that lists one
  must list the other.
- `loom-general` holds the skills everyone gets. A skill added there must be
  added to every other role too.
- Never add `.claude-plugin/plugin.json` at the repo root. Roles stop loading
  in Claude Code when it exists.

## Someone else's skill

Never write or paste it into `skills/` by hand. Install it with the skills CLI:

```bash
npx skills add <owner>/<repo> --skill <name> -a openclaw --copy -y
```

This copies the skill to `skills/<name>/` and records its source in
`skills-lock.json`. Commit both.

- Keep `-a openclaw --copy`. It makes the CLI write to `skills/`.
- If the skill needs a subagent from the same repo, list that file in
  `package.json`, then run the update:

  ```json
  "importedAgents": { "<skill>": ["<path in their repo>/<agent>.md"] }
  ```

- Update everything with `npm run update-skills`. It refreshes each skill and
  writes its agents to `agents/` from the same commit.
- Never run `npx skills update`. Run by an agent, it leaves `skills/` stale.
- Never edit an installed skill or agent. The next update overwrites it.

## Someone else's plugin

Never copy it in. Reference it at an exact version; Renovate updates it.

- **Pi, OpenCode:** add it to `dependencies` in `package.json`. For Pi, also
  add its extension path to `pi.extensions`, such as
  `./node_modules/<package>/src/index.ts`.
- **Claude Code, Copilot, Codex:** add an entry to
  `.claude-plugin/marketplace.json`. Keep `repo`, `ref`, `sha` in this order,
  or Renovate cannot find them:

  ```json
  {
    "name": "<name>",
    "source": {
      "source": "github",
      "repo": "<owner>/<repo>",
      "ref": "<tag>",
      "sha": "<commit>"
    }
  }
  ```

## Try a change

Every host loads this folder as it is. An edit applies on the next session.

```bash
npm install          # once
claude --plugin-dir . --plugin-dir extensions/<name>
pi install .         # `pi -e .` skips the subagents
copilot plugin marketplace add . && copilot plugin install loom@loom
codex plugin marketplace add . && codex plugin add loom@loom
```

To try a role, use its name in place of `loom`, as in `loom-dev@loom`. Pi has
no role names; list the skills in its settings:
`{ "source": "<path>", "skills": ["skills/write-simply", "skills/cleanup"] }`.

OpenCode has two versions. `hosts/opencode.ts` serves both: version 1 calls
`server()`, version 2 calls `setup()`. Change both together. In `opencode.json`:

| Version | Everything              | A role                                                                    |
| ------- | ----------------------- | ------------------------------------------------------------------------- |
| 1       | `"plugin": ["<path>"]`  | `"plugin": [["<path>", { "role": "loom-dev" }]]`                          |
| 2       | `"plugins": ["<path>"]` | `"plugins": [{ "package": "<path>", "options": { "role": "loom-dev" } }]` |

## Limits

- Codex gets skills and MCP servers only.
- A role limits skills only. It still gets every subagent, hook and MCP server.
- Copilot ignores roles and gets every skill. Pi has no role names.
- Install `loom` or one role, not several. Copilot keeps only the last one.
- Copilot runs hooks only in a trusted folder and extensions only with
  `--experimental`.
