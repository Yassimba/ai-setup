# Extras

Pi gets all of these with Loom. In the other agents, each one is its own
install.

## Diagrams in the terminal

[loom-mermaid](https://github.com/Yassimba/loom/tree/main/extensions/loom-mermaid)
draws the Mermaid diagrams in a reply as colored character art. Mermaid is a
way to write a diagram as text. It also tells the agent to use a diagram when
one is clearer than text. It works in Pi and Claude Code.

```
┌─────┐    ┌─────┐    ╔═══════╗
│ Old ├───▶│ New ├───▶║ Ship? ║
└─────┘    └─────┘    ╚═══════╝
```

**Claude Code**

```bash
claude plugin install loom-mermaid@loom
```

**Pi** gets it with Loom. Turn off Pi's own Mermaid drawing so that this one
can draw: set `markdown.mermaid` to `"off"` in `~/.pi/agent/settings.json`,
then run `/reload`.

To get only the diagrams in Pi, without the rest of Loom:

```bash
pi install npm:@yassimba/pi-loom-mermaid
```

## Logo and update notice

`loom-banner` shows the Loom logo when a session starts. It works in Pi and
Claude Code.

**Claude Code**

```bash
claude plugin install loom-banner@loom
```

It also tells you at startup when Loom has an update. To skip the notice and
update automatically, type `/plugin`, open the Marketplaces tab and turn on
auto-update for `loom`.

**Pi** gets the logo with Loom. Pi itself lists Loom under "Package Updates
Available" when there is an update.

## Skills that are always on

Loom loads four skills at the start of every session, with a hook:

| Skill                                                    | What it does                                                |
| -------------------------------------------------------- | ----------------------------------------------------------- |
| [`ponytail`](https://github.com/DietrichGebert/ponytail) | Keeps the agent to the smallest change that solves the task |
| [`i-have-adhd`](https://github.com/ayghri/i-have-adhd)   | Short replies that start with the action                    |
| `commit`                                                 | Rules for commit messages and for splitting commits         |
| `write-simply`                                           | Plain prose in docs, messages and interface text            |

Say "stop ponytail" or "stop adhd mode" to turn one of the first two off for
the session.

Subagents get all of them except `i-have-adhd`, because nobody reads their
replies.

This works in Claude Code and Pi. In Pi, `pi -p` and JSON mode count as a
subagent. In the other agents, start a skill by name, for example `/ponytail`.

## Fast Mode in Pi

[pi-fast](https://github.com/Yassimba/loom/tree/main/extensions/pi-fast) adds
`/fast` to Pi. It asks OpenAI, Codex and xAI to answer with priority, which
may cost more. `fast` shows in the status line while it is on.

Pi gets it with Loom. To install it on its own:

```bash
pi install npm:@yassimba/pi-fast
```

## Pi packages from other authors

In Pi, Loom also loads these packages, each at an exact version:

| Package                                                                        | What it adds                                                      |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| [`@tintinweb/pi-subagents`](https://github.com/tintinweb/pi-subagents)         | Subagents that run in the background                              |
| [`pi-web-access`](https://github.com/nicobailon/pi-web-access)                 | Web search, and reading web pages, PDFs and GitHub                |
| [`@ff-labs/pi-fff`](https://github.com/dmtrKovalenko/fff)                      | Fast search for files and their contents                          |
| [`pi-rewind-hook`](https://github.com/nicobailon/pi-rewind-hook)               | Restores files when you go back to an earlier message             |
| [`pi-autoresearch`](https://github.com/davebcn87/pi-autoresearch)              | `/autoresearch`: change, measure, keep or revert, repeat          |
| [`@gotgenes/pi-anthropic-auth`](https://github.com/gotgenes/pi-anthropic-auth) | Bills a Claude subscription login to the plan, not to extra usage |
