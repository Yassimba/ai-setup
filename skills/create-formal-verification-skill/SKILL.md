---
name: create-formal-verification-skill
description: Generate a project-local skill that formally verifies the code where a bug costs the most and tests reach the least.
disable-model-invocation: true
---

# Create a formal verification skill

Verify one property of the code where it matters most, and leave a project-local skill that lets the next agent check a change against that property. Write that skill for an agent who reads it cold, mid-change, and has never seen your work. The user must be able to trust the result and act on it without learning the verification language.

## Choose the target and the tool

A good target is a promise the code makes, where a break harms users and tests rarely reach the case that breaks it. Choose the strongest such target in the repo, not the one that is easiest to verify. If the user named an area or a bug, start there.

The question chooses the tool:

- **Can events happen in a bad order?** A model checker over a small model of the design. TLA+ is the default, in any language.
- **Does the code behave for every input?** A verifier that runs on the code itself. If no verifier runs on this language, say so, and test the real code with generated inputs rather than a hand model of the function.
- **Must it hold at every size, where a bound is not enough?** A proof.

Prefer a tool that the repo's developers can install and run, and tell the user why you chose it.

## What makes it good

- **True to the code.** Every part of the model or proof points to code that a reviewer can open. What the verification treats as one indivisible step is one indivisible step in the code. Names come from this repo.
- **Able to fail.** A check that you have never seen fail proves nothing. Show each property failing on a broken variant of the code it guards, such as a removed check or a reordered step.
- **Findings stay findings.** When the current code breaks the property, report it with the counterexample in the code's terms. Keep the property and the model as strong as they were, and change product code only when the user asks.
- **Honest about scope.** Say what is verified, under which bounds and assumptions, and what is left out. A pass covers the model or the bound, not the whole system.
- **Readable without the tool.** State the property and the harm in one plain sentence each. Tell a counterexample as a short sequence of steps in the code's words.
- **Cheap to rerun.** One command, a pinned tool version, and a run short enough that the next agent uses it on every relevant change.
- **Kept in step with the code.** Record which files and functions each check covers, and the **sync commit**: the commit at which you last confirmed that the verification describes them.

## Generate the verify skill

Write a project-local skill with frontmatter that names the area and says when to use it. Without frontmatter, the skill never registers. From the skill alone, the next agent must be able to:

- tell whether a change touches the verified code;
- run the check;
- tell a real bug from a modeling error;
- update the verification when a change is intended;
- move the sync commit forward, only after it confirms that the verification describes the code at the new commit.

If the check is a TLA+ model, tell the next agent to read every result with the [`/statechart`](../statechart/SKILL.md) skill, which shows each broken invariant as its shortest path in plain words. Refer to `/statechart` by name only. Its commands, options, and file paths change between releases and machines, so copy none of them into the generated skill or its scripts.

## Prove it before you hand off

A verify skill that was never run is a draft. Follow the generated skill once, as the next agent would, on a scratch change that breaks the property in the real code. It must catch the break. If it misses the break, fix the skill or the verification, not the scratch change. Then drop the scratch change and confirm that the check is back where it started: passing, or failing only on the findings you will report.

Point the user at `/maintain-formal-verification-skill` for changes that skip the check.
