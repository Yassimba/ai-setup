# Loom

My favorite skills, subagents, MCP servers, hooks and extensions for coding
agents, in one repo.

## Install

Pick the coding agent you use and use the install command below to install the complete setup.

If you only want a specific selection check the commands in the next section.

**Claude Code**

```bash
claude plugin marketplace add Yassimba/loom
claude plugin install loom@loom
```

**GitHub Copilot CLI**

```bash
copilot plugin marketplace add Yassimba/loom
copilot plugin install loom@loom
```

**Codex**

```bash
codex plugin marketplace add Yassimba/loom
codex plugin add loom@loom
```

**Pi**

```bash
pi install git:github.com/Yassimba/loom
```

**OpenCode**

```bash
opencode plugin add github:Yassimba/loom
```

## Don't want everything?

`loom` gives you all of it. If that is too much, install a role: a smaller set
of skills for one kind of work.

| Role           | For                            |
| -------------- | ------------------------------ |
| `loom-general` | The skills every role includes |
| `loom-dev`     | Developers                     |

Use the role's name where the install lines say `loom`:

```bash
claude plugin install loom-dev@loom
```

OpenCode has no install line for a role. Set it in `opencode.json`:

```json
{
  "plugins": [
    { "package": "github:Yassimba/loom", "options": { "role": "loom-dev" } }
  ]
}
```

Copilot and Pi can't do roles yet. They always get everything.

## Mermaid diagrams in the terminal

[loom-mermaid](extensions/loom-mermaid) draws the Mermaid diagrams in a reply
as colored character art, and tells the agent to use a diagram when one is
clearer than text. It works in Pi and Claude Code.

```
┌─────┐    ┌─────┐    ╔═══════╗
│ Old ├───▶│ New ├───▶║ Ship? ║
└─────┘    └─────┘    ╚═══════╝
```

**Pi** gets it with Loom. Turn off Pi's own Mermaid drawing so that this one
can draw: set `markdown.mermaid` to `"off"` in `~/.pi/agent/settings.json`,
then run `/reload`.

**Claude Code** installs it as its own plugin:

```bash
claude plugin install loom-mermaid@loom
```

Want only the diagrams in Pi, without the rest of Loom? Install the npm
package:

```bash
pi install npm:@yassimba/pi-loom-mermaid
```

## What works where

|             | Claude Code | Copilot | Codex | Pi  | OpenCode |
| ----------- | :---------: | :-----: | :---: | :-: | :------: |
| Skills      |      ✓      |    ✓    |   ✓   |  ✓  |    ✓     |
| MCP servers |      ✓      |    ✓    |   ✓   |  ✓  |    ✓     |
| Subagents   |      ✓      |    ✓    |       |  ✓  |    ✓     |
| Hooks       |      ✓      |    ✓    |       |  ✓  |    ✓     |
| Extensions  |      ✓      |    ✓    |       |  ✓  |    ✓     |

Two catches in Copilot: hooks only run in a folder you trust, and extensions
only load when you start it with `--experimental`.

## Credits

This repo is made up of great existing skills and extensions and some of my own edits, original skills.
