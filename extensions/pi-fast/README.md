# @yassimba/pi-fast

Use `/fast` in Pi to request priority responses from OpenAI, Codex, and xAI. The extension sends `service_tier: "priority"` and shows `fast` in Pi's status line while it is on.

Priority may cost more. The provider decides whether to accept the request and how to bill it. The `fast` label means you requested priority; it does not confirm faster service.

## Install and use

```bash
pi install npm:@yassimba/pi-fast
```

Run `/fast` to turn Fast Mode on or off. To start a session with it on:

```bash
pi --fast
```

Your choice is saved in the session, so it comes back when you resume that session. A new session starts off unless you pass `--fast`.

## Which models use it

Fast Mode requests priority for every model from the Pi providers `openai`, `openai-codex` and `xai`, including models released later. The provider may still reject or ignore the request for a particular model or account.

With a model from another provider, Fast Mode pauses and keeps your choice. It resumes when you select a model from one of the three.

## Subagents

When you toggle `/fast`, the extension sets `PI_FAST_DESIRED` to `1` for on or `0` for off. Pi subagents started afterwards inherit that value. Subagents already running keep their own choice.

At startup, `--fast` turns Fast Mode on. Otherwise the extension uses `PI_FAST_DESIRED` if it is set, then the choice saved in the session. With none of these, it starts off.

## Upgrade from version 2

Version 3 has no settings file. You can delete `pi-fast.json` from `~/.pi/agent/extensions/` and `.pi/extensions/`.

- `supportedModels` is gone: the three providers above are fixed.
- `persistState` is gone: the choice is saved per session, and `pi --fast` starts a session on.
- The `footer` settings are gone: the label shows in Pi's status line.

## Attribution

Based on [studioarray/pi-openai-fast](https://github.com/studioarray/pi-openai-fast), commit [`e82ed32`](https://github.com/studioarray/pi-openai-fast/commit/e82ed32f1b7c5a946d441d948da33de40da7b04a), under the MIT License. The upstream project was inspired by [pi-better-openai](https://github.com/mattleong/pi-better-openai/).
