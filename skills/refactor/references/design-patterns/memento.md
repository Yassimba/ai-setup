# Memento

Capture an object's internal state in a separate object, so the state can be restored later without exposing how the object works inside.

The pattern is also called Token. It is one of the Gang of Four patterns from the book *Design Patterns*, and it is classed as behavioural because it gives an object new behaviour: undo and replay.

## The idea

A **memento** is a snapshot. It holds what an object looked like inside at one moment. Familiar versions of the same idea are a save point in a video game, a stack of earlier versions that records each change, and a commit in source control.

The point that sets Memento apart from "just copy the fields" is [encapsulation](../principles/encapsulation.md). The object makes the snapshot itself and reads it back itself. Code outside the object stores the snapshot but never looks inside it, so the object's private state stays private.

## When to use it

- Undo and redo in an editor.
- Rolling an object back to how it was when the user cancels an action.
- Letting other code hold on to an object's internal state without breaking its encapsulation.

In short: whenever an object must be able to return to a specific earlier state.

## Participants

| Role | What it owns |
| --- | --- |
| Originator | The object whose state matters. It creates a memento from its current state and can restore itself from a memento. |
| Memento | The stored state, with a way to put state in and get it out. Only the originator uses those. |
| Caretaker | Keeps mementos safe, typically in a list or a stack. It decides when to save and when to restore. It does no work on a memento and never changes one. |

## How a call flows

```mermaid
sequenceDiagram
    participant C as Caretaker
    participant O as Originator
    participant M as Memento
    C->>O: save
    O->>M: create and fill with current state
    O-->>C: memento
    Note over C: keeps it, unopened
    C->>O: restore from this memento
    O->>M: read state
    Note over O: state is as it was
```

1. The caretaker asks the originator for a memento.
2. The originator creates a new memento.
3. The originator writes its current state into it and hands it over.
4. Later, when the earlier state is wanted, the caretaker gives that memento back to the originator.
5. The originator reads the state from it and replaces its own.

A short run shows the effect. A document has the text "draft 1", and the caretaker saves a memento. The text becomes "draft 2", and a second memento is saved. The caretaker then hands the first memento back, and the document reads "draft 1" again.

## Rules that keep it working

- **Keep mementos small.** Every save costs memory. Store only what is needed to restore the object.
- **The caretaker only reaches a memento through the originator.** It tracks earlier states and nothing more.
- **Creating and restoring belong to the originator.** No other object does either.

## Costs

- A long history of large snapshots uses a lot of memory. Limit the history, or store only what changed.
- If the state refers to other mutable objects, the snapshot must copy them too. Otherwise a later change to those objects alters the snapshot.
- When the state is already a public immutable value, keeping the old value in a variable is enough. The pattern is for state that should stay hidden.

Related: [Command](command.md), [Prototype](prototype.md), [State](state.md), [Iterator](iterator.md), [Encapsulation](../principles/encapsulation.md)

Example: [Python](../python-patterns/patterns/behavioral/memento.py), a memento written as a closure that restores an object's attributes, used to build transactions with commit and rollback.

Source: <https://deviq.com/design-patterns/memento-pattern/>
