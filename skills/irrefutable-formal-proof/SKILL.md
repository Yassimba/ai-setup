---
name: irrefutable-formal-proof
description: Formally verify the code where a bug costs the most, keep that verification in step with the code, and draw a TLA+ model or Lean 4 proof as a plain-language chart.
disable-model-invocation: true
---

# Irrefutable Formal Proof

Give **irrefutable formal proof** of a promise the code makes: a model checker, a verifier, or a prover checked it, the check describes the code as it is now, and the check fails when the code breaks the promise. The user must be able to trust the result and act on it without learning the verification language.

A project keeps each proof in a **verify skill**: a project-local skill that names the code a check covers and lets the next agent run that check against a change.

## Pick the branch

- **The project has no verify skill, or the user names a new area or bug to verify:** follow [`create.md`](create.md).
- **Covered code changed without its verify skill** (a merge, an edit made without it, drift across many commits): follow [`maintain.md`](maintain.md).
- **A `.tla` spec or a `.lean` theorem to check and draw:** follow [`chart.md`](chart.md). The other two branches read every TLA+ result this way.

## What makes it irrefutable

Every branch holds each check to these:

- **True to the code.** Every part of the model or proof points to code that a reviewer can open. What the verification treats as one indivisible step is one indivisible step in the code. Names come from this repo. Where a run of the code can be recorded, trace conformance checks that the code takes only steps the model allows.
- **Able to fail.** A check that you have never seen fail proves nothing. Show each property failing on a broken variant of the code it guards, such as a removed check or a reordered step, then drop the break.
- **Findings stay findings.** When the current code breaks the property, report it with the counterexample in the code's terms. Keep the property and the model as strong as they were. Edit only the verification: models, harnesses, property files, and the verify skill. Product code changes when the user asks.
- **Honest about scope.** Say what is verified, under which bounds and assumptions, and what is left out. A pass covers the model or the bound, not the whole system.
- **Readable without the tool.** State the property and the harm in one plain sentence each. Tell a counterexample as a short sequence of steps in the code's words.
- **Cheap to rerun.** One command, a pinned tool version, and a run short enough that the next agent uses it on every relevant change.
- **Kept in step with the code.** The verify skill records which files and functions each check covers, and the **sync commit**: the commit at which someone last confirmed that the verification describes them.
