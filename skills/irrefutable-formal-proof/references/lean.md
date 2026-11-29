# Lean 4 proofs

## Before you run

- The file must be pinned to Lean `v4.34.1`, or be a standalone `.lean` file with no `lean-toolchain`. The command looks for the toolchain in `LEAN_SYSROOT`, then `lean` and `lake` on `PATH` from the package root, then a pinned `mise` `http:lean` install. Every binary it finds must report `v4.34.1`; any other pin or version exits 2.
- `THEOREM` accepts a full declaration name or a unique dotted suffix in `FILE.lean`. Unsafe declarations and non-theorem definitions exit 2.
- Without `--out`, the output goes to `<short-theorem>-proof` beside `FILE.lean`. The folder must be new or empty.
- The run calls `lake setup-file` in place, which writes the gitignored `.lake/` folder and may create `lake-manifest.json` if the package has none.

## What the run writes

One command elaborates `FILE.lean` once and writes up to four files into `--out`:

- `lemmas.mmd`: the theorem dependency flowchart, capped at 60 nodes. Each lemma leads with its docstring summary above its short name. An arrow means "uses". Solid edges cross compiler auxiliaries only. Dotted `via def` edges cross user definitions, opaques, or inductives. Thick edges trace shortest unproven paths.
- `proof.mmd`: the proof tree, written when the theorem has tactic steps and capped at 40 blocks. Boxes show claims, new local assumptions, invoked lemmas, and outcomes (`Proven`, `Unproven gap (sorry)`, `Failing step`, `Depends on unproven gap`), with standard Lean case tags such as `mp`, `inl`, and `succ` in plain English. `--tactics` adds the raw Lean tactic lines back inside the boxes for Lean authors.
- `report.md`: the audit verdict, shortest unproven paths, full axiom list, untruncated hypotheses, goals, and tactic scripts per block, lemma statements, and Lean diagnostics scoped to the target theorem.
- `facts.json`: versioned JSON (`format: 1`) written by `scripts/lean/Extract.lean`.

## Write the view

For an operator who is not a Lean author, lead with `lemmas.mmd` and treat `proof.mmd` as an optional drill-down. The view exports:

- `title`: a string, or `{ lemmas?: string, proof?: string }`.
- `lemma(info)`: returns a plain-English string, `{ label, group?, hide? }`, `null` (to hide a clean low-level plumbing lemma), or `undefined`.
- `group(info)`: returns a plain-English subgraph title (replacing raw module names), `null`, or `undefined`.
- `branch(info)`: returns a plain-English string or `{ label, detail? }` for a proof-tree node. `info` carries stable `id` (`"root"`, `"root.0"`, ...), `goal`, `newHyps`, `tactics`, `lemmas`, `status`, `caseTag`, `rawCaseTag`, `depth`, `isRoot`, `isLeaf`, and `times`. When `times > 1` folds branches with different goals, `info.goal` is `""` and `info.newHyps` is empty.
- `caseLabel(tag, info)`: returns a plain-English edge label for a split branch, or `undefined`.

The command enforces these soundness rules:

- A view can never hide the target theorem, any node with `sorry`, any node with a failing step, any custom axiom, any native computation node, or any lemma that depends on an unproven gap or axiom. Attempting to hide one exits 2.
- A view can never change trust classes or turn an unproven branch green. Status classes, red or amber shapes, thick edges, and trust badges always come from Lean facts.
- When a view hides a clean supporting lemma, the command bridges transitive dependency edges across it, preserves all axioms so `checkAxioms` still agrees with `Lean.collectAxioms`, and notes the hidden count in both the chart legend and `report.md`. Say in the hand-off which supporting lemmas the view hides.

## Exit codes

- `0`: closed proof resting on `propext`, `Classical.choice`, and `Quot.sound` at most.
- `1`: audit finding (`sorry`, failing step in the target theorem, open goal, unchecked native code such as `native_decide` or `Lean.ofReduceBool`, or a custom axiom).
- `2`: invalid arguments, bad `--view` export or soundness violation, unsupported Lean pin, `module`-header file, missing or ambiguous theorem, or a hard invariant failure (`checkAxioms` or `checkTree`).
- `130` or `143`: `SIGINT` or `SIGTERM` stopped the run, killed the worker process group, and wrote nothing.

Because tactic extraction elaborates package code, a Lean chart explains a proof. It does not replace a standalone build or an axiom verification gate, so say that in the hand-off when the operator treats the chart as the proof.
