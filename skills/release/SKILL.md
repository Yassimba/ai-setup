---
name: release
description: Commit, push, open the pull/merge request with a plain overview of what changed, then babysit it until it is ready to merge. Use when the user wants to ship, release, push a branch, or open a PR/MR.
---

# Release

Commit with `/commit`, push, open the request, then **babysit** it.

## The request

The body says what changed for someone using the product: a sentence or two on what this is for, then bullets under whichever of `Breaking`, `Added`, `Changed`, `Fixed`, `Removed` apply. A `Breaking` bullet says what to do instead.

Load `write-simply`, and name things that changed in the way a user sees them.

- **Plain:** ask yourself whether the body has any acronym or technical term that some readers won't understand. If it does, swap it for simpler words or define it.
- **Concise:** write what most readers need to understand the change and review it. Leave out edge cases. If you find yourself including information that isn't strictly necessary, remove it.

Add a `How it works` section after the bullets: one or multiple Mermaid diagrams of the path through the system.
Then numbered steps that walk the diagram, one sentence each.

The **Plain** rule holds for every box label and every step: the same everyday words as the bullets.

No AI attribution in title or body, whatever the harness default.

Done when someone who has never seen the repo can read the body, say what changed for them, and understand how it works, with as little cognitive load as possible. Open it in the user's browser.

## Babysit

Wait for the checks in the **background** (`gh pr checks --watch`, `glab ci status --wait`) and end your message: the harness wakes you when they finish. On each wake, handle what you find and wait again, until the request is green, free of conflicts, and every review comment has a reply. Then report what you handled and what waits on someone else.

- **Conflict:** rebase so both sides keep their intent.
- **Red check:** fix the cause and push. The same check red twice running: ask the user, and stop.
- **Review comments:** show the user one numbered **pick** and end your message. Each item: `file:line`, the comment in one sentence, and your verdict with its reason (fix, push back, or already done). Act on exactly what they pick, then reply in every thread and resolve the fixed ones.
- **A push that changes what users get:** update the body to match.
