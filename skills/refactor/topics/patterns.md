# Patterns review

Which recurring collaboration needs one consistent shape?

Read the [review contract](../references/review-contract.md). A **collaboration** is a set of pieces that work together on one job. Before naming a pattern, trace who takes part, what each is responsible for, and what actually varies.

## Four moves

- **Recognize:** a collaboration that recurs gets a named pattern, when real variation or an invariant justifies one.
- **Unify:** a collaboration the code solves in several ways gets one shape everywhere.
- **Align:** an existing pattern with unclear responsibilities or a mismatched contract gets repaired.
- **Dissolve:** pattern machinery whose variation is gone, or that costs more concepts than it saves, becomes a direct function, a language construct or an existing module.

For a candidate, read the [pattern index](../references/design-patterns/README.md), then only its file. Where that file links a [Python implementation](../references/python-patterns/README.md), read it as one example: adapt the collaboration to the target language, and leave the class structure behind.

## A pattern must pay rent

A pattern **pays rent** by owning an invariant, hiding complexity, isolating variation that exists today, or removing stable duplication.

Compare each candidate with the simplest direct code, counting what callers must learn and maintain. A controller, service and repository chain that forwards one database call pays nothing. A repository that hides a real persistence contract can pay. A callable expresses a strategy without a class hierarchy.

## Completion

Every recurring collaboration and every piece of pattern machinery in scope is accounted for. Each proposal names its move, its rent, and the direct alternative it beat. A near-pattern left alone is kept with its reason.
