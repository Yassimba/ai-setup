# Service Locator

A central registry that code asks for its collaborators at runtime, in place of having them passed in; widely regarded as an antipattern.

Martin Fowler describes the intent in *Patterns of Enterprise Application Architecture*: a central registry hands out dependencies to the objects that ask for them at runtime.

## What it is

A *dependency* is another object that a piece of code needs to do its job, such as a repository that stores orders. With a service locator, a class does not receive its dependencies. It fetches them: inside a method it asks the global locator "give me the order repository" and uses what comes back.

```python
class OrderService:
    def place_order(self, order):
        repository = ServiceLocator.get(OrderRepository)   # fetched, not passed in
        repository.add(order)
```

This looks like a tidy answer to the question of how objects get connected across an application. Older .NET and Java frameworks used it a lot. Experience since then shows that it creates more problems than it removes.

## Why it is considered an antipattern

### 1. Dependencies are hidden

This is the largest problem. A constructor that takes no arguments tells the reader that the class needs nothing. In reality it may pull dozens of services out of the locator. The only way to find out is to read the whole implementation.

That breaks the [Explicit Dependencies Principle](../principles/explicit-dependencies-principle.md) and produces the Hidden Dependencies code smell.

### 2. Tests get harder

A unit test replaces real dependencies with test doubles: mocks, stubs or fakes. With a locator there is nowhere to pass a double in. The test has to load it into the global registry first and clear the registry afterwards.

Forget the clean-up and one test leaves state behind for the next. Tests then pass or fail depending on the order they run in, and every test carries extra setup. With constructor injection the test just builds the object with a fake and is done.

### 3. Errors move from startup to runtime

A missing registration is only noticed when the code that asks for it runs, often deep inside a call and possibly in production. With constructor injection, the dependency injection container reports the gap when the application starts, and a compiler will refuse a call that leaves out a required argument.

### 4. Static cling

The locator is almost always reached through a static method or property. Every caller is therefore tied to one specific global. That brings all the trouble of the Static Cling antipattern: the global is hard to replace in tests, the coupling is invisible, and shared mutable state raises thread-safety questions.

## The preferred alternative: dependency injection

Declare what a class needs and let something else supply it.

```python
class OrderService:
    def __init__(self, repository: OrderRepository):
        self._repository = repository

    def place_order(self, order):
        self._repository.add(order)
```

- The constructor lists everything the class requires.
- A test passes in any implementation it likes.
- In production a dependency injection container builds the real objects and connects them. It does so at the *composition root*, the single place near the program's entry point where the object graph is assembled.
- The class knows nothing about how its dependencies are created or found.

## The one place it is acceptable

Sometimes a framework calls your code before the container is fully built. Factory delegates for hosted services and some plug-in architectures are examples. At such extension points a form of service location cannot be avoided.

Keep it inside the composition root even then. It must never appear in domain or application logic.

Mark Seemann, author of *Dependency Injection Principles, Practices, and Patterns*, draws the line this way: "A DI container used as a Service Locator is an anti-pattern. A DI container used as a composition root is fine." The same container is fine or harmful depending on who calls it: the wiring code at the edge, or the classes in the middle.

Related: [Singleton](singleton.md), [Explicit Dependencies Principle](../principles/explicit-dependencies-principle.md), [Dependency Inversion Principle](../principles/dependency-inversion-principle.md), [Inversion of Control](../principles/inversion-of-control.md)

Source: <https://deviq.com/design-patterns/service-locator-pattern/>
