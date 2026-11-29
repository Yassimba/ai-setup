# Singleton

Make sure an application never has more than one instance of a type, by having the type itself control its creation.

**Often considered an antipattern.** Wanting a single instance is fine. The trouble is the way the classic pattern enforces it.

## How the classic version works

- The type hides its constructor, so no outside code can create an instance.
- It keeps one instance in a static field.
- It exposes that instance through a static accessor, usually called `Instance`. The first call creates the object and later calls return the same one.

Any code anywhere gets the object by writing `TheType.Instance`.

The naive form of this is also unsafe when several threads run at once: two threads that both find the field empty each create an instance. Jon Skeet's article "Implementing the Singleton Pattern in C#" walks through that version and the safer ones.

## Why it is a problem

- **Two responsibilities in one type.** The type does its real job and also polices how many copies of itself exist. That breaks the [Single Responsibility Principle](../principles/single-responsibility-principle.md).
- **Tight coupling.** Every piece of code that reads the static accessor is bound to that concrete type, and the dependency is invisible from outside. This is the antipattern known as Static Cling. Such code cannot be given a substitute, so it cannot be tested in isolation.
- **Shared global state.** One test changes the instance and the next test inherits the change.

## What to do instead

Separate the two concerns: "there is one" and "who uses it".

1. Follow the [Explicit Dependencies Principle](../principles/explicit-dependencies-principle.md). A class that needs the object asks for it as a constructor or method parameter. It never fetches it from a static accessor.
2. Use dependency injection, which means passing an object its collaborators from outside.
3. Tell the inversion of control (IoC) container, or the code that wires the application together at startup, to create the object once and hand that same object to everyone. Containers call this a singleton lifetime.

```python
class ReportService:
    def __init__(self, settings):      # asks for what it needs
        self.settings = settings

settings = load_settings()             # created once, at startup
reports = ReportService(settings)      # and passed in
```

The application still has exactly one settings object. The settings type is now an ordinary type that knows nothing about how many of it exist, and a test can pass in any settings it likes.

## When a plain singleton is acceptable

Small scripts and programs with no tests to protect lose little. In many languages a module-level value already gives you one shared instance without any pattern machinery. Python modules, for example, are loaded once.

A variant named Borg, or Monostate, lets many instances share one state instead of sharing one identity. It has the same global-state drawbacks. The Python collection includes it as [borg.py](../python-patterns/patterns/creational/borg.py).

Related: [Service Locator](service-locator.md), [Flyweight](flyweight.md), [Single Responsibility Principle](../principles/single-responsibility-principle.md), [Explicit Dependencies Principle](../principles/explicit-dependencies-principle.md), [Inversion of Control](../principles/inversion-of-control.md)

Source: <https://deviq.com/design-patterns/singleton/>
