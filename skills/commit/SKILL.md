---
name: commit
description: Message and splitting rules for git commits. Use whenever making a commit.
---

# Commit

Default to one commit per complete piece of work. Put clearly unrelated changes in separate commits and decide the split yourself. "Commit everything" means one commit.

When a hook blocks the commit, fix the cause in the code rather than suppressing the check (`# noqa`, `# type: ignore`, `eslint-disable`).

## Message

Write the message with /technical-writing, by its rules for commit messages.

## Changelog projects

When the repo keeps a hand-written `CHANGELOG.md` (no release tool generates it from commits), a commit with a user-facing change carries its entry, so `git log --grep` finds the commit that added a feature:

- The staged diff adds the entry under `## [Unreleased]`, written by the project's changelog rules. If it is missing, write and stage it before drafting.
- The body opens with the entry, word for word, under its section name.
