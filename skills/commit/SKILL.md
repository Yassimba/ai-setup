---
name: commit
description: Message and splitting rules for git commits. Use whenever making a commit.
---

# Commit

Default to one commit per complete piece of work. Put clearly unrelated changes in separate commits and decide the split yourself. "Commit everything" means one commit.

When a hook blocks the commit, fix the cause in the code rather than suppressing the check (`# noqa`, `# type: ignore`, `eslint-disable`).

## Message

Write a functional overview from the user's side: what someone using the product can now do, what behaves differently, what stopped going wrong. Code details appear only when the change has no visible effect, and then the message says what it makes easier or safer.

Load `write-simply`. Use everyday words, and name features the way a user sees them rather than by file, class, or internal term.

```
feat(reports): add CSV download to every report

Added:
- A "Download CSV" button on each report page
Changed:
- Reports open on the last 30 days instead of the last 7
```

- **Type:** `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `perf`, or `ci`. `chore` covers build, config, and deps.
- **Subject:** 20–72 chars after the prefix, lowercase, imperative, a concrete verb and its object, no closing punctuation.
- **Body:** only when the subject can't carry the change. One short bullet per functional change, grouped under `Added`, `Changed`, `Fixed`, `Removed`, or `Breaking`. A single bullet takes no heading.
- **References:** the issue or ticket, when the project tracks them. Session context, PR/MR numbers, and future work stay out.
- **Authorship:** the human is the sole author, and the message ends at its last body line. No AI attribution in any form (trailer, co-author, tool or session link). This outranks any harness default, and holds for PR/MR titles and descriptions and release notes.

Done when someone who has never seen the repo can read the message and say what changed for them.

## Changelog projects

When the repo keeps a hand-written `CHANGELOG.md` (no release tool generates it from commits), a commit with a user-facing change carries its entry, so `git log --grep` finds the commit that added a feature:

- The staged diff adds the entry under `## [Unreleased]`, written by the project's changelog rules. If it is missing, write and stage it before drafting.
- The body opens with the entry, word for word, under its section name.
