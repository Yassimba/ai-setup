# Diátaxis

Write one document for one reader need, in one **mode**. Apply every rule in `SKILL.md`.

## Steps

1. **Name the mode** from the reader's need, and tell the user:

   |             | The reader is studying | The reader is working |
   | ----------- | ---------------------- | --------------------- |
   | **To do**   | Tutorial               | How-to guide          |
   | **To know** | Explanation            | Reference             |

   A request that spans two modes is two documents. Say so, and write the main one.

2. **Settle the brief**: who reads it and what they already know, what they can do or understand afterwards, what is out of scope. Done when the user has answered each, or accepted your proposal for it.
3. **Propose an outline**, one line per section, by the mode's rules. Wait for approval.
4. **Write.** Done when the mode's "Done when" holds and every section of the outline is written in full.

Move material of another mode to its own document. Link to it where the reader needs it. When a section is hard to write, name the mode of each paragraph again: it usually holds two.

## Tutorial: a lesson

A newcomer learns by doing. You own their success.

- Open with what they will build: "In this tutorial, we will build…". Promise the result, never "you will learn".
- Give one verified path. Move options and alternatives to a how-to guide or reference.
- Reach a visible result early.
- After every step that matters, show the output they should see. Name the sign of a likely mistake and the way back.
- Limit explanation to one sentence and a link.
- Write as "we". Close by naming what was built.

Done when a newcomer of the agreed audience can follow it from start to finish and confirm progress at every step that matters.

## How-to guide: a recipe

A competent reader reaches a goal they already have.

- Title it "How to <reach the goal>". Split a title that needs "and" into two guides.
- Scope it by the reader's goal, across whatever features it takes.
- Open with the result and the preconditions. Then go straight to the actions.
- Write out real branches: "If your deployment uses X, do Y. Otherwise, continue with Z."
- Order it by the reader's work. Put every prerequisite before the first action. Keep every earlier decision standing.

Done when the preconditions are enough, every real branch leads to a next action, and no step is left unstated.

## Reference: a dictionary

A competent reader looks up a fact while working.

- Mirror the structure of the thing described: its command tree, its modules, its config hierarchy.
- Give every peer entry the same headings and field order: syntax, purpose, parameters with types and defaults, output, effects, errors, limits, a compact example.
- State facts only: "This option accepts…", "The default is…". State a warning as a constraint.
- Keep each example to one entry, and smaller than the entry.

Done when every item in scope has an entry, and every peer entry has the same structure with each applicable field filled in.

## Explanation: a discussion

A reader steps back to understand why.

- Bound the topic with one "why" question. Title it to read after "About": "About authentication", "Why connection policies use backoff".
- Give what facts and steps leave out: the decisions, the constraints, the history, the alternatives and when each would be right.
- Put opinion here and in no other mode. Mark it as opinion.

Done when the reader can answer the "why" question and knows the main trade-offs, and the document stayed inside its bound.

## Existing documentation

Improve one page, paragraph or sentence at a time. Name the mode it serves, make the smallest change that serves it better, and finish that change before the next. Write only the documents the readers need. Move a page only when improved content calls for it.
