# Event Aggregator

Route every event through one central hub, so the code that announces something and the code that reacts to it never refer to each other.

## The problem it solves

Placing an order in a web shop should send a confirmation email, reserve stock and write an audit record. If the order service calls the email, inventory and audit services itself, it depends on all three, and every new reaction means editing the order service.

With the [Observer](observer.md) pattern the publisher at least stops calling concrete services, but it still keeps its own list of subscribers, and subscribers must find the publisher to register. An event aggregator removes that last link. Both sides know only the hub.

## The three roles

- **Publisher.** Hands an event to the aggregator. It does not know who listens, or if anyone does.
- **Event aggregator.** The broker in the middle. It keeps, for each type of event, the list of handlers registered for it. When an event arrives it calls every handler for that type.
- **Subscriber.** Registers a handler for one or more event types and gets a callback when a matching event is published.

An **event** is a plain, immutable data object that records what happened, for example "order placed" with the order id, the customer id and the total.

```mermaid
flowchart LR
    O[Order service] -->|publishes OrderPlaced| A[Event aggregator]
    A -->|calls handler| E[Email service]
    A -->|calls handler| I[Inventory service]
    A -->|calls handler| L[Audit service]
```

The aggregator offers three operations: subscribe a handler to an event type, unsubscribe it, and publish an event. It is normally one shared instance, either a singleton or a scoped service, and it is injected into every component that publishes or subscribes.

In the shop, the order service saves the order and publishes "order placed". The email service and the inventory service each subscribed to that event type when they were created, so each one runs its handler. The order service imports none of them. Adding a subscriber, dropping one or swapping one for another leaves the publisher's code as it is.

## Where it is used

- **UI frameworks.** View components that do not know each other stay in step, for example through Prism's `IEventAggregator` in WPF and MAUI applications.
- **Modular monoliths.** Modules built by different teams react to each other's events with no compile-time dependency between them.
- **Dispatching domain events.** The aggregator gathers the [domain events](domain-events.md) that domain objects raised and delivers them to handlers once the data is saved.
- **Notifications that cut across the system.** A user logged in, configuration changed, a background job finished: one event, several unrelated listeners.

## Benefits

- **Full decoupling.** Publisher and subscriber have no dependency on each other. A new reaction to an event is a new subscriber, with no change to the publisher or to existing subscribers. This is the [Open-Closed Principle](../principles/open-closed-principle.md) at work.
- **One dependency for all events.** A component needs the aggregator only. It does not collect a growing list of services it has to notify.
- **Flexibility at run time.** Handlers can be registered and removed while the program runs. That supports feature toggles, plug-ins and behaviour that depends on conditions.
- **Testability.** Replace the aggregator with a test double to check what a publisher announces. Or publish an event directly in a test to exercise one subscriber alone.

## Drawbacks

- **Memory leaks.** The aggregator holds a reference to every registered handler. A subscriber that is never unsubscribed stays reachable through that reference, so the garbage collector cannot free it. Unsubscribe during cleanup (in .NET, by implementing `IDisposable`), or have the aggregator hold weak references.
- **Hidden control flow.** Nothing in the publisher shows what happens after it publishes. To find the handlers for an event you search the codebase. Naming conventions and tooling reduce the pain, but the indirection is built into the pattern.
- **Order and errors.** Handlers usually run in the order they registered, which nobody can see at the call site. If one handler throws, the handlers after it do not run, unless the aggregator catches and handles the error itself.
- **Overuse.** Indirection has a price. When one component must call one other component and needs the answer, a direct method call is clearer. Do not send it through the hub.

## Compared with similar patterns

| Pattern | How it differs |
| --- | --- |
| [Observer](observer.md) | The subject itself holds references to its observers. Publisher and subscriber live in one process and often in one layer of the code, and they know of each other. |
| [Mediator](mediator.md) | Coordinates a known set of components, usually to run a workflow. It does not broadcast to subscribers it has never heard of. |
| [Domain Events](domain-events.md) | Describes what the events mean: state changes that matter in the domain model. Delivery is often left to an event aggregator or a mediator. |

Martin Fowler describes the pattern under this name.

Related: [Observer](observer.md), [Mediator](mediator.md), [Domain Events](domain-events.md), [Outbox](outbox.md), [Singleton](singleton.md), [Open-Closed Principle](../principles/open-closed-principle.md), [Dependency Inversion Principle](../principles/dependency-inversion-principle.md)

Example: [Python](../python-patterns/patterns/behavioral/publish_subscribe.py), a message centre that sits between publishers and subscribers, keyed by message name; it queues messages and delivers them on `update`.

Source: <https://deviq.com/design-patterns/event-aggregator-pattern/>
