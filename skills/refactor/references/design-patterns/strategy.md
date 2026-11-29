# Strategy

Put a piece of behaviour behind an interface and hand the object the implementation to use, so the behaviour can be swapped without changing the object.

## Intent

The Gang of Four (GoF, the four authors of the 1995 book *Design Patterns*) define it as:

> "Define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it."

## How it works

| Participant | Owns |
| --- | --- |
| Strategy | The contract for one job, for example "calculate shipping cost" or "load movies". |
| Concrete strategy | One way of doing that job. |
| Context | The object that needs the job done. It holds a strategy and calls it. It does not know which one it got. |

The strategy reaches the context from outside: as a constructor argument when the context is created, or as a parameter on the call that needs it.

```mermaid
flowchart LR
    Client -->|chooses and passes in| S[Concrete strategy]
    Context -->|calls through the contract| S
```

"Algorithm" is meant broadly. A strategy can be a sort order or a pricing rule. It can equally be all access to a database.

## Strategy as dependency injection

This pattern is the mechanism behind dependency injection, which means giving an object its collaborators instead of letting it create them.

Take a web controller that lists movies. In the tightly coupled version it creates a database context and queries it directly. To apply Strategy you:

1. Define an interface for what the controller needs, for example "list genres" and "list movies by genre and search text". This one happens to be a [Repository](repository.md).
2. Move the database-specific code out of the controller into a class that implements the interface.
3. Have the controller receive the interface through its constructor.

The controller now states what it needs and no longer decides how it is done. A test can pass a fake that returns fixed movies.

A rule of thumb from Steve Smith: "new is glue". Each time a class creates a dependency itself, it is glued to that exact implementation. In the refactored controller, object creation is almost gone. It may survive in one spot only: a default constructor that builds the real implementation and passes it to the main constructor, sometimes called poor man's dependency injection. Once an Inversion of Control (IoC) container is added, that goes too, because the container builds the objects the application needs.

## Principles it supports

- [Single Responsibility Principle](../principles/single-responsibility-principle.md): the varying behaviour moves out of the context into its own unit.
- [Explicit Dependencies Principle](../principles/explicit-dependencies-principle.md): the context asks for what it needs in its constructor or parameters.
- [Dependency Inversion Principle](../principles/dependency-inversion-principle.md): the context depends on the contract, not on an implementation.
- [Inversion of Control](../principles/inversion-of-control.md): containers work by supplying strategies.

## When to use it

- A class contains a conditional that picks between ways of doing the same thing, and the list of ways keeps growing.
- A class is welded to infrastructure such as a database, a clock or the network, and you want to test it without that infrastructure.

## What it costs

Each strategy adds an interface and a level of indirection. If there is one implementation and no test needs to replace it, call the code directly.

In languages with first-class functions, a strategy with a single method does not need an interface or a class at all. Pass a function.

Related: [State](state.md), [Bridge](bridge.md), [Repository](repository.md), [Factory Method](factory-method.md), [Dependency Inversion Principle](../principles/dependency-inversion-principle.md), [Explicit Dependencies Principle](../principles/explicit-dependencies-principle.md), [Inversion of Control](../principles/inversion-of-control.md), [Single Responsibility Principle](../principles/single-responsibility-principle.md)

Example: [Python](../python-patterns/patterns/behavioral/strategy.py), where the strategies are plain functions passed to an order to compute its discount.

Source: <https://deviq.com/design-patterns/strategy-pattern/>
