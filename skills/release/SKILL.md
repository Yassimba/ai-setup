---
name: release
description: Commit, push, open the pull/merge request with a plain overview of what changed, then babysit it until it is ready to merge. Use when the user wants to ship, release, push a branch, or open a PR/MR.
---

# Release

Commit with `/commit`, push, open the request, then **babysit** it.

## The request

Write the title and the body with /technical-writing, by its rules for pull and merge requests. Then open the request in the user's browser.

## Babysit

Wait for the checks in the **background** (`gh pr checks --watch`, `glab ci status --wait`) and end your message: the harness wakes you when they finish. On each wake, handle what you find and wait again, until the request is green, free of conflicts, and every open thread of a person has a reply. Then report what you handled and what waits on someone else.

- **Conflict:** rebase so both sides keep their intent.
- **Red check:** fix the cause and push. The same check red twice running: ask the user, and stop.
- **Review comments:** show the user one numbered **pick** of the open threads that a person started, and end your message. Each item: `file:line`, the comment in one sentence, and your verdict with its reason (fix, push back, or already done). Act on exactly what they pick, then reply in every thread and resolve the fixed ones.
- **Bot comments** (SonarQube, an AI reviewer): fix each finding that is real, and name it in the report.
- **A push that changes what users get:** update the body to match.
