# Types review

Which domain rules are implicit or unenforced?

Read the [review contract](../references/review-contract.md). Find the language version, the type-checker configuration, and how the project already models its data.

## 1. Encode invariants

Follow input that comes from outside (users, storage, other processes, the network) from where it is parsed to where it is used. Look for a validation whose result is thrown away, the same check repeated, and combinations of booleans or nullable fields that mean nothing.

- Parse input into a value that is valid by construction, and have internal signatures take that value. Untrusted input is still checked at runtime, where it enters.
- Represent states that exclude each other as a union, and check that every closed set of states is handled exhaustively.
- Give an id, version, path or result its own type where that prevents a concrete mix-up or makes a caller's contract clear.
- Pass required state as an argument, in place of a lookup of ambient state deep in the flow.

`version = Version.parse(raw); install(version)` carries the proof that `validate_version(raw); install(raw)` throws away.

## 2. Model records

Use a record where fields have their own types or construction rules. Keep a mapping for dynamic keys, lookup tables and open-ended data.

Use the modelling tools the project already has. In Python, a dataclass owns internal invariants, a `TypedDict` describes an interface shaped like a dict, and the project's schema library parses outside input. Freeze a record only where nothing mutates it today. A new validation dependency has to do more than replace a few checks.

Account for every producer and consumer of the record, including those outside the function being edited. Check that serialization, equality, mutation and public call sites still work.

## 3. Put behaviour with its owner

An operation that keeps an invariant lives on the type that holds the state. `session.promote(message)` replaces separate edits to the message and the status when the two form one domain operation.

A transformation that needs no private state stays a function. Construction from a file or the network goes on a type only when that is the type's job. Judge by whether a change and its validation land in one place, and ignore the method count.

## 4. Modernize spellings

After the first three passes, list the rewrites that are purely mechanical apart from the design changes. For Python, read [Python typing](../references/python-typing.md); for other languages, follow the configured compiler and the project's conventions. Each rewrite has to make a contract clearer or remove a named maintenance cost.

## Completion

All four passes are covered, or marked as not applicable, in the coverage table. Every proposed type names its invariant and the consumers it affects.
