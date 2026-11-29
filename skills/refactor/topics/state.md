# State review

Which lifecycle is the code tracking without saying so?

Read the [review contract](../references/review-contract.md). An **implicit state machine** is behaviour where what an event may do depends on a remembered phase, and that phase is spread over flags, nullable handles and status strings instead of held in one named value. The test: does the right response to an event depend on what happened before?

## Find

Follow every write and read of a value that remembers a phase. A keyword hit is a lead, not a candidate.

- Booleans that describe one lifecycle between them: `is_loading`, `has_error`, `done`.
- A status string or number compared in many places.
- A handle that is empty while idle: a task, timer, connection or controller that is `None` until work starts.
- A sentinel with a second meaning: `-1`, an empty string, or `None` beside a missing key, where one says "never fetched" and the other "fetched, nothing there".
- A set or map of ids named after a phase: `pending`, `in_flight`, `deleting`.
- Several fields that every writer updates as a group, or a property that combines them into a single verdict.
- A shutdown flag (`closed`, `disposed`, `stopping`) and every path that has to check it.
- A phase that one module stores and another works out again from raw values.
- Status literals checked in labels, colours or templates, far from the module in charge of that status.
- A counter or token compared after an `await`, to detect that the world moved on.

Values that track the same entity in the same owner are one candidate. Concerns that change independently are separate machines; multiplying their flags together invents states nobody meant.

## Describe

For each candidate, state what the code never wrote down:

- the values that hold the phase, and the module that owns them
- the phases, in the product's words
- the events, and for each phase which events are allowed
- the combinations of values that mean nothing, and which of them the code can reach
- a successful run and a failed or cancelled run, each followed through the source with `file:line`

Show the machine as a Mermaid `stateDiagram-v2` in the finding.

## Make it explicit

Use the lightest form that removes the meaningless combinations. Replace the old values; a machine wrapped around the flags it was meant to retire is one more thing to learn.

1. **One closed type.** An enum, or a tagged union with one variant per phase. Data that exists only in one phase lives in that phase's variant. See [Make Illegal States Unrepresentable](../references/principles/make-illegal-states-unrepresentable.md).
2. **One transition function.** `next_state(state, event)` in the owning module, with an exhaustive match, so every allowed move is in one place and a new phase fails the type check until it is handled.
3. **The State pattern** when the behaviour itself differs per phase, not only the allowed moves. See [State](../references/design-patterns/state.md).
4. **A library** when the machine has nested phases, regions that run in parallel, delays, or effects with their own lifecycle. For JavaScript and TypeScript that is `xstate`, in the major version the project already uses. For Python it is `python-statemachine`. A new dependency goes through the [OSS](oss.md) topic's cost comparison.

```python
# Before: three fields, eight combinations, four of them meaningless.
class Upload:
    uploading: bool = False
    url: str | None = None
    error: str | None = None

# After: one value, and only the phases that exist.
@dataclass(frozen=True)
class Idle: ...
@dataclass(frozen=True)
class Uploading: ...
@dataclass(frozen=True)
class Done:
    url: str
@dataclass(frozen=True)
class Failed:
    error: str

UploadState = Idle | Uploading | Done | Failed
```

Leave a candidate alone when it has two phases, one owner, no `await`, timer or callback separating the check of the phase from the action taken on it, and no meaningless combination. Report it as kept, with that reason.

A machine made explicit often exposes a bug: a busy flag that stays set after an error, an event accepted in a phase where it means nothing. Fixing it changes behaviour, so label it as the contract requires.

## Completion

Every value in scope that remembers a phase belongs to a candidate or is noted as plain data. Every candidate is proposed in one of the four forms, kept with its reason, or unresolved.
