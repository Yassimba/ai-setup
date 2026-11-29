# Abstract Factory

Create whole families of related objects through one interface, so the caller never names a concrete type.

## The idea

Some objects only make sense together. A SQL connection goes with a SQL command and a SQL transaction. A dark-theme button goes with a dark-theme menu. Such a group is a **family** of products.

An abstract factory is an interface with one creation operation per kind of product. Each family has its own factory that implements the interface. The client receives a factory, asks it for what it needs and works with the results through their abstract types. It cannot mix families by accident, because one factory only makes members of one family.

## Participants

| Role | What it owns |
| --- | --- |
| Abstract product | The interface the client uses for one kind of product, for example "a database you can connect to". |
| Concrete product | One family's version of that product, for example a SQL database or a NoSQL database. |
| Abstract factory | The interface that declares how to create each kind of product. |
| Concrete factory | Creates the products of one family. |
| Client | Depends only on the abstract factory and the abstract products. |

## How a call flows

Take an application that can run on a SQL or a NoSQL database.

```mermaid
sequenceDiagram
    participant C as Client
    participant F as Factory (SQL family)
    participant D as Database (SQL)
    C->>F: create a database
    F-->>C: a database, seen through its abstract type
    C->>D: connect
    D-->>C: connected
```

1. At start-up something picks the factory for the SQL family and hands it to the client.
2. The client asks the factory for a database.
3. The factory builds a SQL database and returns it as the abstract type.
4. The client calls `connect` on it. It never learns which concrete type it holds.

Swap in the NoSQL factory and the same client code produces and uses a NoSQL database. The choice of family is made in one place.

## When to use it

1. **The system should not depend on how its objects are made.** How they are created, assembled and represented stays hidden from the code that uses them.
2. **Products belong together and must be used together.** The factory enforces that rule for you.
3. **You ship a library and want to expose only interfaces.** Callers see the abstract products. The implementations stay private.

## What you gain

- **Consistency.** Everything a client holds comes from the same family.
- **Loose coupling.** Client code has no reference to concrete types, so it does not change when they do.
- **Room to extend.** A new variant of the products arrives as a new factory and new concrete types. Existing client code is not edited.
- **High cohesion.** Cohesion is how closely the parts of a unit belong together. All the creation code for one family sits in one factory.

The pattern earns its place mostly in large systems and in libraries that need to stay consistent and modular.

## What it costs

- Every family needs a factory and a full set of product types. That is a lot of structure for little variation.
- Adding a new *kind* of product means adding a creation operation to the abstract factory and to every concrete factory.
- With only one kind of product, this is just a [Factory Method](factory-method.md).
- In a language where functions and types are values, you can often pass a function or the type itself as the factory. No factory hierarchy is needed.

## Abstract Factory and dependency injection containers

Dependency injection (DI) means an object receives its collaborators from outside instead of creating them. A DI container, also called an Inversion of Control (IoC) container, is a library that does this wiring from configuration. Both it and Abstract Factory manage dependencies. They go about it differently and suit different cases.

What they share:

- **Decoupling.** Both reduce how much classes or modules know about each other. The factory does it by putting creation behind an interface. DI does it by handing a class its dependencies so the class does not construct them.
- **Maintainability.** Both isolate construction code, so a later change touches one place.
- **They work together.** A factory often has dependencies injected into it and passes them to the objects it creates. DI complements the factory. It does not replace it.
- **Configuration.** With a container you configure how each dependency is resolved. With a factory you configure which factory to use, usually by hand.

Where they differ:

| | Abstract Factory | DI container |
| --- | --- | --- |
| Scope | Can be limited to one part of the application | Normally spans the whole application |
| Flexibility | Best when objects must be created as a family | Handles more: object lifetimes, lazy creation and other complex cases |
| Who triggers creation | Your code calls the factory | The container builds the whole object graph on demand |
| Complexity | Plain code, no extra library | An extra dependency and something to learn |

Related: [Factory Method](factory-method.md), [Builder](builder.md), [Prototype](prototype.md), [Singleton](singleton.md), [Service Locator](service-locator.md), [Dependency Inversion Principle](../principles/dependency-inversion-principle.md), [Explicit Dependencies Principle](../principles/explicit-dependencies-principle.md), [Inversion of Control](../principles/inversion-of-control.md)

Example: [Python](../python-patterns/patterns/creational/abstract_factory.py), a pet shop that is handed its factory as a callable and so creates dogs or cats without naming either.

Source: <https://deviq.com/design-patterns/abstract-factory-pattern/>
