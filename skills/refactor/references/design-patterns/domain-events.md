# Domain Events

Record that something meaningful happened in the domain as an event object, so other code can react to it without the code that caused it knowing who reacts.

## The problem

An order is placed. As a result an email must go out, stock must be reserved and the sales dashboard must update. If the order code calls all three directly, it depends on mail, inventory and reporting, and every new reaction means editing it again.

## How it works

A **domain event** is a small object that states a fact about a state change in the domain, named in the past tense: `OrderPlaced`, `PaymentRefused`. It carries the data a listener needs, such as the order id.

Three participants are involved:

| Participant | Owns |
| --- | --- |
| Publisher | The entity or service that changed state. It creates the event. It does not know the handlers. |
| Dispatcher | Delivers an event to every handler registered for its type. |
| Handler | One reaction to one kind of event, for example "send the confirmation email". |

```mermaid
flowchart LR
    P[Order placed] -->|OrderPlaced| D[Dispatcher]
    D --> H1[Send email]
    D --> H2[Reserve stock]
    D --> H3[Update dashboard]
```

Two properties set an event apart from a command, which is a request to do something:

- An event has any number of handlers: none, one or many. A command has exactly one.
- An event returns nothing. The publisher is announcing a fact and is not waiting for an answer.

## Before or after saving

The most important design choice is *when* handlers run relative to saving the change. Persistence means writing the change to the database.

| Kind | When handlers run | Typical mechanics | Use for |
| --- | --- | --- | --- |
| Pre-persistence | Before the change is saved | Raised and handled at once, in the same call | Reactions that are part of the same change and should be saved with it |
| Post-persistence | After the change is saved | The entity keeps a list of pending events. Once the save has succeeded, the list is dispatched | Reactions that must only happen if the change really was stored, such as sending an email |

The post-persistence style exists to prevent one specific bug: the customer gets a confirmation email, and then the save fails.

A sketch of the post-persistence style:

```python
class Order:
    def __init__(self):
        self.pending_events = []

    def place(self):
        self.status = "placed"
        self.pending_events.append(OrderPlaced(self.id))


def save(order, database, dispatcher):
    database.store(order)                 # first make the change durable
    for event in order.pending_events:    # then tell the world
        dispatcher.publish(event)
    order.pending_events.clear()
```

## Choosing a dispatcher

- [Mediator](mediator.md) is the usual choice. In .NET the MediatR library is common: an event is a notification type, and each handler implements a handler interface for that type.
- [Event Aggregator](event-aggregator.md) fits when events are broadcast to many independent subscribers, especially across module boundaries.

## Beyond the domain model

Domain events decouple parts of one domain model. Together with **integration events**, which are messages meant for other applications, they can also inform other parts of the application such as the user interface, or other systems altogether. If an event must reach another system reliably, pair it with [Outbox](outbox.md).

## What it costs

- The flow is harder to follow. Reading the publisher no longer tells you everything that happens, so you have to search for the handlers.
- Order between handlers is usually not guaranteed. A handler that needs another one to run first is a sign the two belong together.
- For a single reaction that will never get a sibling, a direct method call is clearer.

What you gain: new behaviour in response to a state change is a new handler. The entity or service that raised the event stays as simple as it was, which is the [Open-Closed Principle](../principles/open-closed-principle.md) at work.

Related: [Mediator](mediator.md), [Event Aggregator](event-aggregator.md), [Observer](observer.md), [Outbox](outbox.md), [Unit of Work](unit-of-work.md), [Open-Closed Principle](../principles/open-closed-principle.md), [Separation of Concerns](../principles/separation-of-concerns.md)

Source: <https://deviq.com/design-patterns/domain-events-pattern/>
