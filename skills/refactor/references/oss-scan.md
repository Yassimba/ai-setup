# Whole-repository OSS scan

The [OSS review](../topics/oss.md) for a scope too large to read in one pass.

## 1. Survey

Split the source in scope into slices, one package or subsystem each. For each slice note its rough size, the dependencies available to it, and the flows that cross into other slices.

## 2. Inspect

Read each slice against the codebase's helpers, its dependencies and the matching [catalog](oss-libraries.md) entries. Run a clone detector if the project has one; otherwise find duplication by reading.

For each mechanism record, beside the contract's fields: its purpose, roughly how much code we own, the candidates, how well each fits, and the net reduction after the adapter and the migration. Keep drift from an upstream vocabulary apart from like-for-like swaps.

Done when every slice, every clone candidate and every cross-slice flow is accounted for.

## 3. Synthesize

Put each finding in one group:

1. Dependencies, standard library or platform features the project has and underuses.
2. New dependencies with a shown net benefit.
3. Bugs and behaviour changes.
4. Kept, with reasons.
5. Unresolved candidates and coverage gaps.

Name what each finding needs from other slices, and suggest an order that follows those prerequisites, lowest risk first. Estimate the total reduction, counting overlapping alternatives once.

Planned or empty modules hold no code to refactor. Leave them out.
