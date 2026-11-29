# Decorator

Wrap an object in another object with the same interface, so the wrapper can add behaviour before or after it passes the call on.

## The problem it solves

A service does one job, for example saving a book. Then the team wants every save to be timed, logged and validated. Writing that into the service mixes four jobs in one place. Making subclasses for each combination (logged, validated, logged and validated, and so on) multiplies the number of classes.

Decorator keeps the service as it is. Each extra job goes into its own wrapper. Wrappers stack, so the combinations are built by composing objects, not by writing more types.

## Participants

- **Component:** the interface that callers depend on, such as "a book service with an add operation".
- **Concrete component:** the real implementation. It knows nothing about being wrapped.
- **Decorator:** an object that implements the same interface and holds a reference to another component. On each call it does its own work and delegates the rest to the component it holds.
- **Composition code:** the place that decides which decorators wrap which component and in what order. It is usually the dependency injection setup or a factory.

The caller only sees the component interface. It cannot tell whether it holds the bare service or the service inside three wrappers.

## How a call flows

Take a book service wrapped first in a validation decorator and then in a logging decorator.

```mermaid
sequenceDiagram
    Caller->>Logging: add(book)
    Logging->>Logging: note the start time
    Logging->>Validation: add(book)
    Validation->>Validation: check title, author, price
    Validation->>BookService: add(book)
    BookService-->>Validation: done
    Validation-->>Logging: done
    Logging->>Logging: log how long it took
    Logging-->>Caller: done
```

The logging wrapper is outermost, so it measures everything inside it. If validation fails, the validation wrapper raises an error and the real service is never reached. Each of the three objects has one responsibility, and together they give the richer behaviour.

Order matters. Whichever decorator is applied last sits on the outside and runs first. Swapping logging and validation here would mean invalid books are rejected before anything is logged.

The wrapping has to be wired somewhere. Some dependency injection containers have no built-in way to register a decorator, the default .NET container among them. There you build the stack by hand in a factory function: resolve the real service under its concrete type, wrap it, and register the outermost wrapper as the interface. Helper extensions and third-party container libraries exist to shorten this.

## When to use it

- **Behaviour added at runtime.** One object needs the extra behaviour and other objects of the same type do not.
- **Reusable add-ons.** The same extension should apply to many objects without changing their classes.
- **Too many subclasses.** Inheritance would need one subclass per combination of features. Decorators combine freely.
- **Code you cannot edit.** The class is sealed, private or part of a library you do not own.
- **Conditional behaviour.** The extra behaviour applies only in some contexts, so it is wrapped on or left off as needed.
- **Legacy code.** Changing the original is risky. A wrapper adds or corrects behaviour and leaves the old code untouched.
- **Audit, compliance and logging.** These matter, but they are not the business logic. A wrapper adds them without the core class knowing.
- **Validation and security.** Input checks, authentication and authorisation sit around the core operation, not inside it.
- **Inheritance is too rigid.** You want to mix and match behaviours per object.

Caching is another common case.

Logging, validation, authorisation and caching are **cross-cutting concerns**: needs that show up in many parts of a system and belong to none of them.

## Principles it supports

- [Single Responsibility Principle](../principles/single-responsibility-principle.md): each cross-cutting concern leaves the core class and gets a wrapper with that one purpose.
- [Open-Closed Principle](../principles/open-closed-principle.md): the existing class gains behaviour without being edited.
- [Separation of Concerns](../principles/separation-of-concerns.md): business logic and supporting concerns live in different objects.

## What it costs

- Every decorator must implement the whole interface, including the operations it does not care about. A wide interface makes decorators tedious. See [Interface Segregation](../principles/interface-segregation.md).
- A decorator is written for one interface. Ten services with ten interfaces need ten logging decorators.
- The behaviour of a call now depends on the wiring, which is in another file. A reader of the service alone will not see the logging or validation.
- Stack traces get deeper, and a wrong order gives subtle bugs.

If only one class needs the extra behaviour and it will never be combined or switched off, a few lines inside that class are simpler. If the thing being wrapped is a single function, a higher-order function (a function that takes a function and returns a new one) does the same job with no interface at all.

## Related patterns

- **[Proxy](proxy.md).** The structure is the same: a wrapper with the wrapped object's interface. The intent differs. A proxy controls access to the object behind it. A decorator adds behaviour to it.
- **[Chain of Responsibility](chain-of-responsibility.md).** It also splits responsibilities across objects that each hold the next one. The difference is the interface. A chain needs every wrapped service to share one handler shape. A decorator works on any interface, which makes it more flexible for a single service. But if most of your services can sit behind one `handle` operation, you write each wrapper once and reuse it for all of them. Such wrappers are often called middleware or behaviours. With decorators you would write a custom one per service.

Related: [Proxy](proxy.md), [Chain of Responsibility](chain-of-responsibility.md), [Mediator](mediator.md), [Adapter](adapter.md), [Composite](composite.md), [Single Responsibility Principle](../principles/single-responsibility-principle.md), [Open-Closed Principle](../principles/open-closed-principle.md), [Separation of Concerns](../principles/separation-of-concerns.md)

Example: [Python](../python-patterns/patterns/structural/decorator.py), which stacks a bold wrapper and an italic wrapper around a text object.

Source: <https://deviq.com/design-patterns/decorator-pattern/>
