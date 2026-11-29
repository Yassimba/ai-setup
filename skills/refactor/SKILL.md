---
name: refactor
description: Redesign code greenfield to cut the cognitive load on its maintainers and the resources it uses, shown as before/after diagrams and applied once approved.
disable-model-invocation: true
argument-hint: "[scope]"
---

# Refactor

Redesign the code in scope **greenfield**: the design you would write today, from scratch, knowing every requirement the current code meets. The current structure, patterns and layering are evidence of requirements, never constraints. A piece of the current design survives only when the greenfield design would contain it too.

There are two measures:

- **Cognitive load:** the concepts, files, call hops and special cases a maintainer must hold in mind to change the code safely.
- **Resource cost:** the compute, memory and I/O the code spends as its input grows.

Choose the **Pareto optimal** design that keeps behaviour the same: no other design is better on one measure without being worse on the other. Where the two pull apart, prefer the lower cognitive load unless a stated constraint needs the speed, and show the user the trade.

Ask one thing of every piece of code: **should these pieces change together?**

- Pieces that change together live together, and the code shows the link.
- Pieces that change for different reasons know nothing of each other.
- Every piece depends only on things that change less often than it does.

Scope: $ARGUMENTS

With no scope given, take the uncommitted changes, including untracked source. Generated, vendored and build output is out of scope.

## 1. Review

Read the project instructions, the code in scope, its callers and its tests.

Send one subagent per topic, in parallel. Give each the scope and its topic file:

- [simplify](topics/simplify.md)
- [principles](topics/principles.md)
- [patterns](topics/patterns.md)
- [types](topics/types.md)
- [state](topics/state.md)
- [oss](topics/oss.md)
- [performance](topics/performance.md)

Each returns findings and a coverage table in the form the [review contract](references/review-contract.md) sets.

Done when every topic has returned a coverage table that accounts for every area in scope.

## 2. Redesign

Write the **problem list**: every finding as one numbered line with its `file:line`.

Then design greenfield. Look for the one change that makes several problems disappear; it often looks like none of them. Write each change above the numbered problems it solves:

```md
- Parse the configuration once at startup into a `Settings` value that every module receives.
  - #1 `api/server.py:14` and `worker/main.py:9` each read `TIMEOUT` from the environment, with different defaults.
  - #2 `jobs/retry.py:31` validates the retry count again on every call.
```

Give each recurring collaboration one shape everywhere it occurs, taken from the [pattern index](references/design-patterns/README.md), so a maintainer who learns it once recognises it across the codebase. Where a direct function carries less cognitive load than the pattern, the function is the design.

Read the **special cases** from the simplify review together. Each marks a need the design missed. Learn from them what the system has to be, design for that, and keep only the cases the new design still needs. Fixing them one at a time is patching.

Put the changes in **design order**: largest reduction in cognitive load first. Every later step follows it.

Done when every problem sits under a change, or is kept with its reason.

## 3. Verify

Send a fresh subagent the target design with the [principles](topics/principles.md) topic. It reviews the proposed design, not the current code.

Done when its coverage table shows every principle it had to account for as upheld, not applicable, or broken for a reason you will show the user. Revise the design and send it again until then.

## 4. Present

Open with the **wiring map**: one `mermaid` flowchart of the whole scope, with a line from each feature to every file it touches. A file with an open problem is its own node, marked `:::red`, with its problem numbers in the label. On the wiring map red always means an open problem. Group the other files by folder so the map fits one screen.

Then present the design in chat, one change at a time, in design order. For each change show:

- its behaviour line from the review contract
- the problems it solves
- a `mermaid` diagram of before and after, in whichever types fit: flowchart, sequence, class, state, ER, mindmap, timeline, gitgraph, pie
- the code before and after, each block labelled
- for a performance change, the complexity before and after for each resource class, the sources behind it, and the candidates it beat

In the before and after diagrams, mark nodes with `:::red` for removed, `:::green` for added and `:::orange` for changed. The renderer colours these classes itself, so leave every other style at its default.

Done when every problem number appears on the wiring map and every change in the design has been shown.

## 5. Apply

Ask which changes to implement. A change whose behaviour line says "changed" needs its own explicit yes.

Create a new branch for the work. It stays local: the user pushes and merges.

Take the approved changes one at a time, in design order. For each one:

1. Save a restore point that holds the whole working tree: the last commit when the tree was clean at the start, otherwise a patch, untracked files included, saved outside the repo.
2. Implement the change.
3. Run the tests, the build and every check its findings name. Where the project has no tests, the build must still pass.
4. If everything passes, keep the change. If the working tree was clean at the start, commit it on its own.
5. If anything fails, return to the restore point and mark the change **rolled back**, with the failing output as its reason. Go on to the next change.

Uncommitted work from before the run stays uncommitted.

Done when every approved change is either kept with its checks passing, or rolled back with its failing output shown.

## 6. Recheck

Send subagents over the changed code with the [simplify](topics/simplify.md) topic. Tell them which changes were rolled back: those problems are kept, with the failing check as the reason. Their findings are a new problem list: take it through steps 2 to 5 again, approval included.

Done when:

- a recheck returns a coverage table with nothing proposed
- every special case that table lists is kept with its reason
- the tests, run last, pass, and every behaviour difference from the start belongs to an approved change
- the wiring map is shown once more as one diagram, the scope at the start on the left and as it is now on the right, with every problem still open in red

## For a large scope

- **Skeleton first:** strip every function down to its signature with a script, and read the whole structure at once.
- **Summaries:** have subagents summarise each area, then reason across all of them.
- **Dependency graph:** generate the import graph with a script, and regenerate it after each change.
- **Git as evidence:** the history shows which files change often and which change together.
- **Problem list on disk:** keep it in a file, so it survives a compacted context.
