---
name: statechart
description: Check a TLA+ model or a Lean 4 proof and draw it as a plain-language Mermaid chart.
disable-model-invocation: true
---

# Statechart

The chart shows how a TLA+ system moves between states or how a Lean 4 theorem is proved, in the words of the operator who must decide whether the behavior or proof is right.

## Run

```sh
<skill dir>/scripts/statechart SPEC.tla [--config FILE] [--view FILE] [--out DIR]
<skill dir>/scripts/statechart FILE.lean THEOREM [--view FILE] [--tactics] [--out DIR]
```

The launcher picks a TypeScript runtime and names the versions it accepts when it finds none. On native Windows, run `node --disable-warning=ExperimentalWarning <skill dir>/scripts/statechart.ts` in its place.

Work in a scratch folder outside the repo, and point `--out` at a folder there, so that generated files stay out of the checkout.

The input decides the rest. Read its reference before you run:

- **A `.tla` spec:** [`references/tla.md`](references/tla.md) covers how to write the spec, the view, and how to read the report.
- **A `.lean` file:** [`references/lean.md`](references/lean.md) covers the toolchain, the files the run writes, the view, and the exit codes.

## Write the view

You do the work that needs judgment: the words on each state, arrow, lemma, and branch, the groups and their colors, the title, and the report to the operator. Put that work in a view module and pass it with `--view`. The reference for the input lists what a view exports.

## Show the chart

Show `chart.mmd` (TLA+), or `lemmas.mmd` and then `proof.mmd` (Lean 4), to the operator as `mermaid` code blocks.

Render charts with Pele. When the operator asks for an image, or a chart is too large to read as text, follow [`references/render.md`](references/render.md). Use a different renderer only when the operator asks for it.

## Hand off

Give each chart and its Mermaid text to the operator who must decide, with the command that makes the files again in a new `--out` folder.

- **TLA+:** add one line for each bug: the rule, the operator's sentence for that rule, and the path as the report numbers it. Say what the model leaves out and which steps the chart hides.
- **Lean 4:** lead with the lemma chart and offer `proof.mmd` as a drill-down. List each unproven path and the exit verdict from `report.md`, and name any supporting lemmas that the view hides.
