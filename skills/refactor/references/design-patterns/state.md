# State

Represent each status an object can be in as its own object, and let that object decide what every operation does while the status holds.

## The idea: a state machine in objects

Some objects move through a fixed set of statuses, and what you may do with them depends on the current one. An insurance policy is an example. It starts as Unwritten. From there it can be opened or voided. An Open policy can be updated, closed or cancelled. A Void policy can do nothing more.

Drawn on paper this is a **finite state machine**: a diagram with a limited number of states and arrows between them. In graph terms each state is a **node** and each arrow is an **edge**.

```mermaid
stateDiagram-v2
    [*] --> Unwritten
    Unwritten --> Open: open
    Unwritten --> Void: void
    Open --> Open: update
    Open --> Closed: close
    Open --> Cancelled: cancel
```

The State pattern turns the drawing into code:

- All nodes share one type, the state interface.
- Each node is a specific subtype of it.
- The interface has one operation for every edge that appears anywhere in the diagram.
- A subtype gives real behaviour to the edges that leave its node. For every other operation it raises an error, because that operation is not allowed from there.

## Participants

- **Context:** the object whose status is being modelled, here the policy. It exposes its current state so others can read it, and it offers the operations that change it. It holds no rules of its own. Each state-changing operation forwards the call to the matching operation on the current state object.
- **State interface:** the list of operations that can change the status, such as open, void, update, close and cancel.
- **Concrete states:** one per status. Each is given a reference to the context when it is created. It uses that reference to do the transition: it replaces the context's current state with a different state object and updates any related data.

The context normally creates all of its possible state objects once and makes them reachable for the states, so a state can pick the next one.

```mermaid
sequenceDiagram
    Caller->>Policy: open(date)
    Policy->>Unwritten state: open(date)
    Unwritten state->>Policy: current state = Open state
    Unwritten state->>Policy: opened on = date
    Caller->>Policy: cancel()
    Policy->>Open state: cancel()
    Open state->>Policy: current state = Cancelled state
```

## Implementation notes

In the insurance example, the policy implements the same operations interface as its states, and every method is a one-line forward to the current state.

Two details from that example are worth copying:

- **States can describe themselves.** The states implement a slightly wider interface that also returns the names of the operations valid from that state. The Unwritten state returns "Open" and "Void". The user interface uses the list to show only the buttons that will work.
- **States can be nested inside the context.** Each state is an inner class of the policy. An inner class can reach the private fields of its outer class, so the policy does not have to publish its list of states or a public setter for the current state. Where the language allows one class to be spread over several files (C# partial classes), each state gets its own file and the policy class stays short.

Steve Smith's StatePattern repository on GitHub has this complete C# example with unit tests.

## When to use it

Use it when an object has a fairly complicated set of statuses, many business rules about which transitions are allowed, and work that must happen on each change. Objects that stand for real-world things with involved workflows are the typical fit.

Do not use it when the object only has a status field that may be set to any value at any moment with little or no logic. There the pattern adds complexity and gives nothing back. An enum and a small table of allowed transitions is usually enough for anything in between.

## Advantages

- **Fewer conditionals.** Without the pattern, every operation contains an `if` or `switch` on the current status, and those blocks repeat across operations. That repetition is the Switch Statements code smell. With the pattern, the choice is made once, by which state object is current.
- **The diagram maps directly to code.** If you can draw the state machine, you can translate it into the state types and methods almost mechanically.
- **Illegal transitions fail loudly.** An operation that is not allowed from the current state raises an error instead of quietly corrupting the object. See [Fail Fast](../principles/fail-fast.md).

## Disadvantages

It takes a lot of code. Every state must implement every transition operation, and so must the context. For N states and M operations that is (N + 1) × M methods. The policy has 5 states and 5 operations: 25 methods on the states and 5 more on the policy, 30 in total, most of which only raise "not allowed". The count leaves out the helper that lists the valid operations.

The rules are also spread over many small types. To see the whole lifecycle you read every state, or keep the diagram next to the code.

## Related patterns

- **[Strategy](strategy.md).** The structure is the same: a context delegates to an interchangeable object. The difference is who swaps it. A strategy is chosen from outside and usually stays. A state replaces itself as part of the object's lifecycle.
- **[Flyweight](flyweight.md) and [Singleton](singleton.md).** State objects that hold no data of their own can be shared between contexts.
- **[Make Illegal States Unrepresentable](../principles/make-illegal-states-unrepresentable.md).** A related way to reach the same goal with types: give each status its own data type so invalid combinations cannot be built.

Related: [Strategy](strategy.md), [Flyweight](flyweight.md), [Singleton](singleton.md), [Make Illegal States Unrepresentable](../principles/make-illegal-states-unrepresentable.md), [Fail Fast](../principles/fail-fast.md), [Tell, Don't Ask](../principles/tell-dont-ask.md), [Open-Closed Principle](../principles/open-closed-principle.md)

Example: [Python](../python-patterns/patterns/behavioral/state.py), a radio whose AM and FM state objects swap themselves in when the band is toggled.

Source: <https://deviq.com/design-patterns/state-design-pattern/>
