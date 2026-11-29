# Loom

My favorite add-ons for AI coding agents, in one repo. Install it once and
your agent gets all of them.

Loom works with Claude Code, GitHub Copilot CLI, Codex, Pi and OpenCode.

## What you get

| Part       | What it is                                                         |
| ---------- | ------------------------------------------------------------------ |
| Skill      | Instructions the agent follows for one kind of task, such as a code review |
| Subagent   | A helper agent that the main agent hands a task to                 |
| MCP server | A connection that lets the agent use an outside tool or service    |
| Hook       | A script that runs by itself at a set moment, such as when a session starts |
| Extension  | Code that changes the agent's own screen or commands               |

## Install

Run the lines for the agent you use.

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

On OpenCode 1, leave out `add`.

## Install only part of it

`loom` installs every skill. If that is too much, install roles instead. A
role is a group of skills for one kind of work.

| Role            | For              |
| --------------- | ---------------- |
| `loom-general`  | Any kind of work |
| `loom-dev`      | Developers       |
| `loom-frontend` | Frontend work    |

Use a role's name in place of `loom`, once for each role you want:

```bash
claude plugin install loom-general@loom
claude plugin install loom-dev@loom
```

In Pi and OpenCode 2, install Loom and type `/roles` to pick them.

[More about roles](https://yassimba.github.io/loom/roles/), including
OpenCode 1 and Copilot.

## Extras

Pi gets all of these with Loom. In Claude Code, each one is its own install.

| Extra          | What it does                                                | Claude Code                               |
| -------------- | ----------------------------------------------------------- | ----------------------------------------- |
| `loom-mermaid` | Draws the diagrams in a reply in your terminal              | `claude plugin install loom-mermaid@loom` |
| `loom-banner`  | Shows the Loom logo, and tells you when Loom has an update  | `claude plugin install loom-banner@loom`  |
| `ponytail`     | Keeps the agent to the smallest change that solves the task | `claude plugin install ponytail@loom`     |
| `pi-fast`      | Adds `/fast` to Pi, which asks for quicker responses        | Pi only                                   |

[More about the extras](https://yassimba.github.io/loom/extras/): setup in
each agent, and the Pi packages from other authors that come with Loom.

## Update

**Claude Code**

```bash
claude plugin marketplace update loom
claude plugin update loom@loom
```

**Pi**

```bash
pi update
```

## What works where

|             | Claude Code | Copilot | Codex | Pi  | OpenCode |
| ----------- | :---------: | :-----: | :---: | :-: | :------: |
| Skills      |      ✓      |    ✓    |   ✓   |  ✓  |    ✓     |
| MCP servers |      ✓      |    ✓    |   ✓   |  ✓  |    ✓     |
| Subagents   |      ✓      |    ✓    |       |  ✓  |    ✓     |
| Hooks       |      ✓      |    ✓    |       |  ✓  |    ✓     |
| Extensions  |      ✓      |    ✓    |       |  ✓  |    ✓     |

In Copilot, hooks only run in a folder you trust, and extensions only load
when you start it with `--experimental`.

## Credits

Loom collects skills and extensions by other people, next to some of my own.
Each one from someone else is listed with its source in
[`skills-lock.json`](https://github.com/Yassimba/loom/blob/main/skills-lock.json).
