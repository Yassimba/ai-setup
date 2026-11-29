# loom

## 2.1.0

### Minor Changes

- 35436c3: New skill `/reframe`, from pstack: it teaches you the expert terms for what you are building and rewrites your description with them.
- 1a0125f: `/cleanup` now also looks for custom code that a package or the platform already provides, needless wrappers, deep nesting, type casts and restating comments.

## 2.0.0

### Major Changes

- 7bc189b: Loom 2 replaces Loom 1.x and is not compatible with it. The old plugins and Pi packages are gone: uninstall them and install `loom`, or the roles you want, as the README describes.

### Minor Changes

- In Pi, Loom now loads eight packages from other authors at exact versions: subagents, web search, fuzzy file search, file rewind, autoresearch, ponytail mode, the ADHD-friendly reply mode and Claude subscription billing. The `i-have-adhd` skill is available in every host.

## 0.1.0

### Minor Changes

- 262ab01: Loom is rebuilt from scratch. One repo now installs the same skills, subagents, MCP servers, hooks and extensions in Claude Code, Copilot, Codex, Pi and OpenCode.
