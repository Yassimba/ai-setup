# Simplify review

What would a greenfield design delete?

Read the [review contract](../references/review-contract.md). Hunt **code-judo** moves: restructurings that keep behaviour and make whole branches, helpers, modes or layers unnecessary. A tidier version of the same tangled idea is polish. The finding is the simpler idea.

## What to hunt

Ask of every piece: should these change together? The code gets that wrong in three ways.

**Hidden links:** code that has to be edited as a set, with nothing to tell you so.

- Copy-paste that has drifted apart, or one rule or value written in several places: edit one copy and the rest are silently wrong.
- A module that depends on a global, a file or an environment value written elsewhere: the dependency is real and invisible.
- One feature spread over folders named after layers: every change to it touches all of them.
- A call order or convention that callers have to know: break it and nothing complains until runtime.
- Related updates that can leave state half applied.

**Needless links:** code coupled to something it shares no reason to change with.

- Stable code that imports volatile code: the stable part is dragged along on every change.
- A general function with a flag or parameter only one caller understands: that caller's needs now shape everyone's function.
- A leaky abstraction: a shallow module whose interface mirrors its internals, or callers that reach into them or have to know them. An internal change breaks code that had no stake in it.
- Feature logic inside a general-purpose module, or orchestration mixed with business rules.

**Dead weight:** code that would never need an edit for its own sake.

- Empty wrappers: pass-through functions and identity abstractions.
- Temporary workarounds that never got deleted: code marked `TODO`, `HACK` or "temporary", or a patch for a bug or a version that is gone. `git blame` and the history show whether the reason still holds. Where it does, list the code as a special case.
- Extension points, options and configuration for things that never vary.
- Dead code, and a bespoke helper beside a canonical one.

Also list every **special case**, code that exists for one particular situation the general design had no answer for: a branch on one specific value, a nullable mode, a silent fallback, a swallowed error, a sleep or retry loop, a skipped test. Return them as one list, apart from the findings.

Two further smells:

- **Oversized files:** a file past 1,000 lines, or pushed past it by this change, splits into focused modules.
- **Needless sequencing:** independent work that runs serially for no stated reason.

## Remedies, strongest first

1. Delete it.
2. Reframe the state model so the conditionals disappear.
3. Turn the special case into the default flow.
4. Move the logic to the module that owns the data it works on.
5. Separate orchestration from logic; extract a pure function or a focused module.
6. Replace a condition chain with a typed model or explicit dispatch.

A remedy that moves complexity without removing any is not a finding.

## Completion

Every file and flow in scope is accounted for, and every special case is listed. Findings are ordered by the cognitive load they remove, and cosmetic ones such as renames are left out. Be direct: name a structural problem as a problem.
