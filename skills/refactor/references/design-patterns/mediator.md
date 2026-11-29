# Mediator

Let components work together through one central object, so that none of them has to know the others.

Without a mediator, each component calls the components it needs. With one, a component tells the mediator what happened or what it wants. The mediator decides who is involved next and in what order. The components depend on the mediator only, which gives **loose coupling**: a change in one component does not force a change in another.

The pattern shows up where many objects interact: user interfaces, messaging systems, online shops. It matters most in large systems, where the number of direct links between parts is what makes them hard to maintain and grow.

## Participants

- **Mediator:** the object in the middle. It owns the rules about who talks to whom. That ordering of steps is called orchestration.
- **Colleagues:** the components that take part. Each does its own job and knows only the mediator.
- **Messages:** what colleagues hand to the mediator. Depending on the design these are requests, commands (asking for something to be done) or notifications (stating that something happened).

## Example: placing an order

A shop has an order service, an inventory service and a notification service.

```mermaid
flowchart TD
    Order[Order service] -->|order placed| M((Mediator))
    M -->|check stock| Inventory[Inventory service]
    Inventory -->|stock confirmed| M
    M -->|send confirmation| Notification[Notification service]
```

1. The order service places the order and reports this to the mediator.
2. The mediator asks the inventory service to check the stock.
3. The inventory service reports back that the stock is there.
4. The mediator asks the notification service to confirm the order to the customer.

In a handler-based library the same flow reads as messages and handlers: a place-order command reaches the place-order handler, which asks the mediator for an inventory check. The inventory handler does the check and asks the mediator for a notification. The notification handler sends it.

The order service contains order logic and nothing else. It never calls inventory or notifications. It announces that its work is finished, and the mediator, acting as conductor, brings in whoever has to act next.

## When to use it

- Several components communicate in complicated ways, and you expect to add more.
- Components must be able to change on their own without breaking each other.
- A workflow would otherwise be scattered over several classes, and you want it in one place.

## Benefits

- **Loose coupling.** Components interact only via the mediator. The system is more modular, and adding or changing a component is simpler.
- **Readability and maintenance.** The interaction logic is gathered in one spot. For a complicated flow, one place to read beats following calls across many classes.
- **Easier debugging and testing.** A test can replace the mediator with a fake and check one interaction, without constructing every other component.
- **Single responsibility.** A component no longer carries communication duties, only its main function. See the [Single Responsibility Principle](../principles/single-responsibility-principle.md). In the shop, the order service does orders, not stock checks or emails.
- **Scalability.** With direct calls, the number of possible links grows much faster than the number of components. With a mediator, each new component adds one link. This helps in systems with many interacting modules, such as ERP and e-commerce platforms.

## Drawbacks

- **A bloated mediator.** If one mediator takes on too many interactions it becomes a god object: a single huge class that knows everything and is hard to change. The gains in readability and maintainability are then lost again.
- **Single point of failure.** Every interaction passes through the mediator. When it fails, the whole flow stops. It can also become a bottleneck.
- **Harder tracing.** In large or distributed systems, each service is hidden from the others, so following one request across modules is difficult. Without good logging and monitoring of what goes through the mediator, problems are hard to diagnose.
- **Overhead where a direct call fits.** Some components naturally belong together. Forcing their simple interaction through the mediator is wasted effort.
- **Performance.** The extra hop adds latency to every interaction, which matters in latency-sensitive code. For interactions that are simple or rare, the pattern is more than the problem needs.

If two components always work as a pair, let one call the other. A mediator pays for itself when there are many participants and the wiring between them keeps changing.

## Related patterns

- **[Command](command.md).** A command wraps a request in an object. Mediator and command are often used together in systems built from discrete actions: the mediator receives a command and routes it to the handler for it. Libraries such as MediatR are built on commands and handlers.
- **[CQRS](cqrs.md).** CQRS separates writes (commands) from reads (queries). A mediator sends each kind to its own handlers, so the read side and the write side can be scaled separately. The combination is common in distributed and microservice architectures.
- **[Observer](observer.md).** Components can subscribe to events that the mediator publishes. When something happens, the mediator notifies the subscribers, and no component holds a reference to another.
- **[Event Aggregator](event-aggregator.md).** When events must be broadcast widely among many unrelated components, an event aggregator fits better. It is a central hub that carries events from many publishers to many subscribers.
- **[Chain of Responsibility](chain-of-responsibility.md).** The mediator can pass a request through a series of handlers. Each handles part of the work or passes the request on. Handler responsibilities stay clear, and the mediator still orchestrates the whole.
- **[Facade](facade.md).** A facade also sits in front of other objects, but those objects do not know the facade and do not talk back through it. Colleagues know their mediator and talk through it in both directions.

## Tools and further reading

- MediatR, a .NET mediator library.
- Ardalis's Clean Architecture template, whose sample application uses MediatR as its mediator.
- The article "Immediate Domain Event Salvation with MediatR", on dispatching [domain events](domain-events.md) through a mediator.

Related: [Command](command.md), [CQRS](cqrs.md), [Observer](observer.md), [Event Aggregator](event-aggregator.md), [Chain of Responsibility](chain-of-responsibility.md), [Decorator](decorator.md), [Facade](facade.md), [Domain Events](domain-events.md), [Single Responsibility Principle](../principles/single-responsibility-principle.md), [Integration Operation Segregation Principle](../principles/integration-operation-segregation-principle.md)

Example: [Python](../python-patterns/patterns/behavioral/mediator.py), a chat room object through which users send messages without referring to each other.

Source: <https://deviq.com/design-patterns/mediator-pattern/>
