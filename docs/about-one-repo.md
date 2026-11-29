# About one repo for five agents

Loom installs in Claude Code, GitHub Copilot CLI, Codex, Pi and OpenCode from the same files. This page explains why it is built that way and what the choice costs.

## Everything exists once

Each agent has its own format for add-ons. The usual answer is one package for each agent, with the same skill copied into each. Copies drift apart: someone fixes a skill in one package and forgets the other four.

Loom keeps each skill, subagent, MCP server and hook in one place. Where an agent needs a different shape, a small adapter reads the same files and hands them over in that shape.

```mermaid
flowchart LR
    F[One set of files: skills, subagents, MCP servers, hooks]
    F --> MP[marketplace.json]
    F --> PI[hosts/pi.ts]
    F --> OC[hosts/opencode.ts]
    MP --> CC[Claude Code, Copilot, Codex]
    PI --> P[Pi]
    OC --> O[OpenCode]
```

## How each agent finds the parts

Claude Code, Copilot and Codex share a plugin format. They read `.claude-plugin/marketplace.json`, which points at the repo root, and they find the folders by their names.

Pi and OpenCode have no such format. Each loads one file of code from Loom:

| Agent    | Loads               | Named in                        |
| -------- | ------------------- | ------------------------------- |
| Pi       | `hosts/pi.ts`       | the `pi` key of `package.json`  |
| OpenCode | `hosts/opencode.ts` | the `main` key of `package.json` |

That file registers the skills, the subagents and the MCP servers with the agent, read from the same folders.

## Hooks run through one script

A hook is written once, as a script in `hooks/scripts/`, and listed in `hooks/hooks.json`. Claude Code and Copilot run that list themselves. Pi and OpenCode run it through `hosts/hooks.ts`.

The always-on skills use this path. A hook prints a skill's text when a session starts, and the agent takes the text as part of its instructions.

## Skills from other people stay theirs

Many skills in Loom come from other authors. Loom installs each one with a tool and records its source and version in `skills-lock.json`. Nobody edits an installed skill in Loom, so an update can replace it safely.

When Loom needs a skill to behave differently, it keeps its own version in place of the installed one. The [skills reference](reference/skills.md) says which is which.

## What the choice costs

One set of files cannot use everything that each agent offers. These are the limits:

- **Codex** gets the skills and the MCP servers only. It has no subagents, hooks or extensions.
- **Copilot** ignores roles and always gets every skill. It runs hooks only in a folder you trust, and extensions only with `--experimental`.
- **OpenCode** runs the hooks but drops the text they print, so the always-on skills are not on there.
- **A role** limits skills only. Each role still brings every subagent, hook and MCP server.
- **Two roles side by side** in Claude Code and Codex each bring their own copy of the subagents and the MCP servers.

In my opinion the trade is worth it. A skill fixed once is fixed everywhere, and the limits fall on the agents that support the least.
