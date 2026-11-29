# Observer

Let an object keep a list of interested parties and tell all of them when its state changes, without knowing who they are or what they do with the news.

## The problem it solves

One object changes, and several others must react. If the changing object calls each of them by name, it depends on all of them, and every new reaction means editing it. Observer turns the dependency around: interested objects sign up, and the changing object only knows that it has a list of things to notify.

The result is loose coupling. The two sides share one small notification contract and nothing else. The pattern is common in event-driven systems, graphical user interface frameworks and real-time applications.

## Participants

- **Subject.** The contract for the thing being watched. It can attach an observer, detach an observer and notify all attached observers.
- **Observer.** The contract for a watcher: one operation, usually called `update`, that the subject calls when something changed.
- **Concrete subject.** The actual object that holds the state and triggers a notification when the state changes.
- **Concrete observer.** An actual watcher that implements `update` and reacts.

## Example: back in stock

A web shop has a product that is sold out, and a customer who wants to hear when new stock comes in. Mapped to the roles:

| Role | In the shop |
| --- | --- |
| Subject | The general notion of a product that tracks stock |
| Observer | The contract with an `update` operation |
| Concrete subject | A specific product with its stock level |
| Concrete observer | A customer who receives stock notifications |

A stock service sits between the two. It takes the subscription, registers the customer with the product and delivers the notifications.

```mermaid
sequenceDiagram
    participant C as Customer
    participant S as Stock service
    participant P as Product

    C->>S: tell me when this is back
    S->>P: attach customer
    Note over P: a shipment arrives
    P->>S: stock changed
    S->>C: it is available again
    C->>P: buy
```

1. The customer asks the stock service for stock alerts.
2. The service attaches the customer to the product.
3. The stock level changes, for instance because a shipment arrives. The product reports this.
4. The service notifies every subscribed customer. Each one decides for themselves what to do, such as buying the product.

The product never learns how customers are contacted or what they do next. The stock service is the notification mechanism: it manages who is subscribed and sends the messages when the product's stock changes.

## Where it is used

- **Event handling.** User interface frameworks use it to react to clicks, key presses and other input.
- **Data binding.** A view stays in step with its data model, as in [MVC](mvc.md) designs.
- **Real-time notifications.** Several components need to hear about a state change, as in a chat application or a stock ticker.
- **Publish-subscribe messaging.** A publisher sends messages to many subscribers. The [Event Aggregator](event-aggregator.md) pattern takes this further with a central hub, so publishers and subscribers do not know each other at all.

## Benefits

- **Loose coupling.** The subject knows nothing about its observers beyond the notification contract. Either side can change without the other.
- **Relationships can change at runtime.** Observers are attached and detached while the program runs, so behaviour is added or removed without editing the subject.
- **Consistency.** Every attached observer gets every update, so they all stay in line with the subject's state.

## Drawbacks

- **Memory leaks.** The subject holds a reference to each observer. An observer that is never detached cannot be freed. This bites hardest when the subject lives for a long time.
- **Harder to follow.** The link between a change and its effects is no longer visible in the code that makes the change. As the number of subjects and observers grows, it gets hard to trace who reacts to what.
- **Performance.** Notifying many observers takes time, and more so when individual observers are slow to handle the update.

When exactly one thing reacts to a change and that will not vary, a direct call or a single callback is simpler and easier to read.

Related: [Event Aggregator](event-aggregator.md), [Mediator](mediator.md), [Domain Events](domain-events.md), [MVC](mvc.md), [Hollywood Principle](../principles/hollywood-principle.md)

Example: [Python](../python-patterns/patterns/behavioral/observer.py), a subject with attach, detach and notify, and two viewers that print its data in different formats.

Source: <https://deviq.com/design-patterns/observer-pattern/>
