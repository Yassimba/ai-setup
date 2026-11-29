---
name: deepen
description: "Rewrite a prompt to ask for a deeper version of the task, not a bigger one: what a top professional would do, from which raw material, with which methods, and what would prove the result right. Use for /deepen."
argument-hint: "[the prompt or task to deepen]"
disable-model-invocation: true
---

Make the operator's task **deeper**, not bigger: the same scope, done the way a top professional in the field would do it. The task is `$ARGUMENTS`; with no arguments, it is their last request. Read the files and code it touches before answering, so every answer names real things in their project.

Answer these four, each in a few lines:

1. **The professional's move.** What a top professional in this field would do here that the operator is not asking for.
2. **The rawest material.** What that professional would start from in place of what has already been digested: the source, the data, the logs, the spec, the people.
3. **Methods and tools.** The specific ones they would use, by name.
4. **Independent proof.** What, other than you or the operator, would show the result is right: a test, a measurement, a reference implementation, a third party.

Then rewrite the prompt to ask for exactly that. The rewrite stands alone, ready to paste into a fresh session, and:

- names the raw material, the methods, and the independent proof from the four answers;
- asks the agent to **prototype** every choice an experiment can settle and recommend an option based on what it observed;
- lists the product and preference choices no experiment can settle, and leaves each to the operator.

Done when every sentence of the rewrite traces to one of the four answers, and it asks for nothing they do not support.
