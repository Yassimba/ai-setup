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

**OpenCode 2**

```bash
opencode plugin add github:Yassimba/loom
```

**OpenCode 1**

```bash
opencode plugin github:Yassimba/loom
```

## Don't want everything?

`loom` gives you all of it. If that is too much, install roles instead. A role
is a group of skills for one kind of work, and you can combine as many as you
want.

| Role            | For                            |
| --------------- | ------------------------------ |
| `loom-general`  | Any kind of work               |
| `loom-dev`      | Developers                     |
| `loom-frontend` | Frontend work                  |

Use a role's name where the install lines say `loom`, once for each role you
want:

```bash
claude plugin install loom-general@loom
claude plugin install loom-dev@loom
claude plugin install loom-frontend@loom
```

No role includes another. `loom-dev` alone does not bring the `loom-general`
skills, so add `loom-general` next to it if you want them.

In Pi and OpenCode 2, install Loom as above and type `/roles`. In Pi, switch
roles on or off with space and close the list with escape. In OpenCode 2, pick
a role to tick it, then choose Done. The skills reload right away, and nothing
on means every skill.

OpenCode 1 has no `/roles`. Install it with `opencode plugin github:Yassimba/loom`
and set the roles in `opencode.json`:

```json
{ "plugin": [["github:Yassimba/loom", { "roles": ["loom-dev"] }]] }
```

Copilot can't do roles yet. It always gets everything.

## Mermaid diagrams in the terminal

[loom-mermaid](https://github.com/Yassimba/loom/tree/main/extensions/loom-mermaid) draws the Mermaid diagrams in a reply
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

## Loom logo and update notice

`loom-banner` shows the Loom logo when a session starts. It works in Pi and
Claude Code. Pi gets it with Loom. Claude Code installs it as its own plugin:

```bash
claude plugin install loom-banner@loom
```

Both hosts tell you at startup when Loom has commits you have not installed
yet.

**Pi** does this itself for every package, and lists Loom under "Package
Updates Available". Run `pi update` to get them.

**Claude Code** does not, so `loom-banner` checks and shows a notice. Update
with:

```bash
claude plugin marketplace update loom
claude plugin update loom@loom
```

Or type `/plugin`, open the Marketplaces tab and turn on auto-update for
`loom`. Claude Code then keeps every Loom plugin current without a notice.

## Ponytail on in every session

[Ponytail](https://github.com/DietrichGebert/ponytail) by Dietrich Gebert
keeps its rules on from the first turn, and `/ponytail lite|full|ultra|off`
switches the level.

**Pi** gets it with Loom.

**Claude Code, Copilot and Codex** install it as its own plugin, at the
version Loom pins:

```bash
claude plugin install ponytail@loom
copilot plugin install ponytail@loom
codex plugin add ponytail@loom
```

In Codex, open `/hooks` and trust its two hooks, then start a new thread.

**OpenCode** loads it from npm: `opencode plugin add @dietrichgebert/ponytail`.

## Fast Mode in Pi

[pi-fast](https://github.com/Yassimba/loom/tree/main/extensions/pi-fast) adds
`/fast` to Pi. It asks OpenAI, Codex and xAI for priority responses and shows
`fast` in the status line while it is on. Pi gets it with Loom, or on its own:

```bash
pi install npm:@yassimba/pi-fast
```

## Pi packages that come with Loom

In Pi, Loom also loads these packages from other authors, each at an exact
version:

| Package                                                                         | What it adds                                             |
| ------------------------------------------------------------------------------- | -------------------------------------------------------- |
| [`@tintinweb/pi-subagents`](https://github.com/tintinweb/pi-subagents)          | Subagents that run in the background                     |
| [`pi-web-access`](https://github.com/nicobailon/pi-web-access)                  | Web search and page, PDF and GitHub fetching             |
| [`@ff-labs/pi-fff`](https://github.com/dmtrKovalenko/fff)                       | Fast fuzzy file and content search                       |
| [`pi-rewind-hook`](https://github.com/nicobailon/pi-rewind-hook)                | Restores files when you go back to an earlier message    |
| [`pi-autoresearch`](https://github.com/davebcn87/pi-autoresearch)               | `/autoresearch`: change, measure, keep or revert, repeat |
| [`@dietrichgebert/ponytail`](https://github.com/DietrichGebert/ponytail)        | Keeps the ponytail skill on in every turn; `/ponytail off` stops it |
| [`i-have-adhd`](https://github.com/ayghri/i-have-adhd)                          | `/i-have-adhd on` for short, action-first replies        |
| [`@gotgenes/pi-anthropic-auth`](https://github.com/gotgenes/pi-anthropic-auth)  | Bills a Claude subscription login to the plan, not to extra usage |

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
