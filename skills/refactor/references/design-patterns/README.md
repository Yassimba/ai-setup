# Design patterns

Common solutions to recurring design problems, summarised from the [DevIQ design patterns catalogue](https://deviq.com/design-patterns/). Each file explains one pattern without tying it to a language: the problem, the participants, what it costs and when a simpler construct is better. It ends with a link to the DevIQ page it summarises.

Read this index, then only the files for the patterns a finding touches.

Where [python-patterns](../python-patterns/README.md) has an implementation, the pattern file links to it on its `Example:` line. That code is one example in one language. Adapt the collaboration to the target language; do not copy the class structure. A pattern marked ⚠️ is often considered an antipattern.

## Creational

Patterns for creating objects.

| Pattern | Statement | Python example |
| --- | --- | --- |
| [Abstract Factory](abstract-factory.md) | Create whole families of related objects through one interface, so the caller never names a concrete type. | [abstract_factory.py](../python-patterns/patterns/creational/abstract_factory.py) |
| [Builder](builder.md) | Construct an object through a series of small, named calls on a helper object, then ask the helper for the finished result. | [builder.py](../python-patterns/patterns/creational/builder.py) |
| [Factory Method](factory-method.md) | Declare an operation that creates an object, and let each implementation of that operation decide which concrete type to create. | [factory.py](../python-patterns/patterns/creational/factory.py) |
| [Prototype](prototype.md) | Create a new object by copying an existing, already configured one instead of building it from scratch. | [prototype.py](../python-patterns/patterns/creational/prototype.py) |
| [Singleton](singleton.md) ⚠️ | Make sure an application never has more than one instance of a type, by having the type itself control its creation. |  |

## Structural

Patterns for composing objects into larger structures.

| Pattern | Statement | Python example |
| --- | --- | --- |
| [Adapter](adapter.md) | Wrap a component whose interface does not fit behind the interface your code expects, so the two can work together. | [adapter.py](../python-patterns/patterns/structural/adapter.py) |
| [Bridge](bridge.md) | Split a concept that varies in two independent ways into two separate hierarchies connected by a reference, so each can grow without the other. | [bridge.py](../python-patterns/patterns/structural/bridge.py) |
| [Composite](composite.md) | Arrange objects in a tree and give single items and groups of items the same interface, so that callers can treat a part and a whole in the same way. | [composite.py](../python-patterns/patterns/structural/composite.py) |
| [Decorator](decorator.md) | Wrap an object in another object with the same interface, so the wrapper can add behaviour before or after it passes the call on. | [decorator.py](../python-patterns/patterns/structural/decorator.py) |
| [Facade](facade.md) | Give callers one small, simple interface to the part of a large system they need, and hide the rest behind it. | [facade.py](../python-patterns/patterns/structural/facade.py) |
| [Flyweight](flyweight.md) | Share one object for the data that many small objects have in common, and pass in the data that differs, so a huge number of similar objects fits in memory. | [flyweight.py](../python-patterns/patterns/structural/flyweight.py) |
| [Proxy](proxy.md) | Put a stand-in with the same interface in front of an object, so the stand-in decides how and when the real object is reached. | [proxy.py](../python-patterns/patterns/structural/proxy.py) |

## Behavioural

Patterns for how objects share work and talk to each other.

| Pattern | Statement | Python example |
| --- | --- | --- |
| [Chain of Responsibility](chain-of-responsibility.md) | Send a request down a line of handlers, where each handler either deals with it or hands it to the next one. | [chain_of_responsibility.py](../python-patterns/patterns/behavioral/chain_of_responsibility.py) |
| [Command](command.md) | Turn a request into an object that holds everything needed to carry it out, so the request can be passed around, stored, queued, logged or undone. | [command.py](../python-patterns/patterns/behavioral/command.py) |
| [Interpreter](interpreter.md) | Model each rule of a small language as an object, so that a sentence in the language becomes a tree of objects that can evaluate itself. |  |
| [Iterator](iterator.md) | Give callers one standard way to walk through the elements of a collection, one at a time, without showing them how the collection is built. | [iterator.py](../python-patterns/patterns/behavioral/iterator.py) |
| [Mediator](mediator.md) | Let components work together through one central object, so that none of them has to know the others. | [mediator.py](../python-patterns/patterns/behavioral/mediator.py) |
| [Memento](memento.md) | Capture an object's internal state in a separate object, so the state can be restored later without exposing how the object works inside. | [memento.py](../python-patterns/patterns/behavioral/memento.py) |
| [Null Object](null-object.md) | Return a real object that stands for "nothing here" and behaves in a safe, neutral way, so callers do not have to check for null. |  |
| [Observer](observer.md) | Let an object keep a list of interested parties and tell all of them when its state changes, without knowing who they are or what they do with the news. | [observer.py](../python-patterns/patterns/behavioral/observer.py) |
| [Rules Engine](rules-engine.md) | Keep each business rule as a separate object and let one engine apply the whole set to an input, so rules can be added, changed or removed without editing the code that uses them. |  |
| [State](state.md) | Represent each status an object can be in as its own object, and let that object decide what every operation does while the status holds. | [state.py](../python-patterns/patterns/behavioral/state.py) |
| [Strategy](strategy.md) | Put a piece of behaviour behind an interface and hand the object the implementation to use, so the behaviour can be swapped without changing the object. | [strategy.py](../python-patterns/patterns/behavioral/strategy.py) |
| [Visitor](visitor.md) | Put an operation that works across a fixed set of types into one separate object, so you can add new operations without changing those types. | [visitor.py](../python-patterns/patterns/behavioral/visitor.py) |

## Presentation

Patterns for structuring a user interface or an API surface.

| Pattern | Statement | Python example |
| --- | --- | --- |
| [Model-View-Controller (MVC)](mvc.md) | Split a user-facing application into a model that holds data and rules, a view that shows them, and a controller that turns user input into work, so each part can change and be tested without the others. | [mvc.py](../python-patterns/patterns/structural/mvc.py) |
| [Model-View-Presenter (MVP)](mvp.md) | Move all presentation logic out of the screen and into a presenter that drives the screen through an interface, so that logic can be unit tested without any UI. |  |
| [Model-View-ViewModel (MVVM)](mvvm.md) | Put the state and behaviour of a screen in a view model that the screen binds to, so the screen updates itself and the UI logic can be tested without a UI. |  |
| [REPR (Request-Endpoint-Response)](repr.md) | Build a web API from single-purpose endpoints, each defined by three things: a request type, the endpoint itself and a response type. |  |

## Data access

Patterns for reading, writing and carrying data.

| Pattern | Statement | Python example |
| --- | --- | --- |
| [Data Transfer Object (DTO)](data-transfer-object.md) | A Data Transfer Object carries a set of values from one part of a system to another and does nothing else. |  |
| [Lazy Load](lazy-load.md) | Postpone loading or building something expensive until the first time it is actually used. | [lazy_evaluation.py](../python-patterns/patterns/creational/lazy_evaluation.py) |
| [Repository](repository.md) | A repository lets the application store and fetch domain objects as if they sat in an in-memory collection, and hides the database behind that. |  |
| [Specification](specification.md) | Describe a query or a rule as a named object, so it can be discussed, tested and reused apart from the code that runs it. | [specification.py](../python-patterns/patterns/behavioral/specification.py) |
| [Unit of Work](unit-of-work.md) | Collect every change made during one business operation and write them all to the data store in a single step that succeeds or fails as a whole. |  |

## Messaging and events

Patterns for telling other code that something happened.

| Pattern | Statement | Python example |
| --- | --- | --- |
| [CQRS (Command Query Responsibility Segregation)](cqrs.md) | Use one model to change data and a separate model to read it, so each can be shaped for its own job. |  |
| [Domain Events](domain-events.md) | Record that something meaningful happened in the domain as an event object, so other code can react to it without the code that caused it knowing who reacts. |  |
| [Event Aggregator](event-aggregator.md) | Route every event through one central hub, so the code that announces something and the code that reacts to it never refer to each other. | [publish_subscribe.py](../python-patterns/patterns/behavioral/publish_subscribe.py) |
| [Outbox](outbox.md) | The Outbox pattern stores an outgoing message in the same database transaction as the data change it reports, and a separate process delivers it afterwards. |  |

## Other

| Pattern | Statement | Python example |
| --- | --- | --- |
| [Guard Clause](guard-clause.md) | Check for an invalid condition at the top of a function and leave at once, so the main logic that follows is not wrapped in nested conditions. |  |
| [Object Mother](object-mother.md) | Keep one test helper that hands out ready-made, well-known example objects, so tests do not build their own. |  |
| [Service Locator](service-locator.md) ⚠️ | A central registry that code asks for its collaborators at runtime, in place of having them passed in; widely regarded as an antipattern. |  |
| [Strangler Fig](strangler-fig.md) | Replace a legacy system piece by piece, behind an entry point that sends each request to the old system or the new one, until nothing uses the old system any more. |  |
