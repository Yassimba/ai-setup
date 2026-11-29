# CQRS (Command Query Responsibility Segregation)

Use one model to change data and a separate model to read it, so each can be shaped for its own job.

A **command** is a request that changes something: create, update or delete. A **query** is a request that only reads. CQRS splits the code, and often the storage, along that line.

## The problem

Most applications start with a single data model and a single database schema that serve both reading and writing. That is fine while the application is small.

As it grows, the two sides start to pull apart. Writing needs validation, business rules and consistent data. Reading needs speed and data in the shape a screen wants, often joined from many places. One model that tries to serve both becomes a compromise, and tuning it for one side hurts the other. CQRS removes the compromise by decoupling how data is stored from how it is retrieved.

## How it works

```mermaid
flowchart LR
    UI["Client"] -->|command| C["Command path"]
    C --> W[("Write store")]
    C -->|event| Q(["Queue or bus"])
    Q --> R[("Read store")]
    UI -->|query| P["Query path"]
    P --> R
```

### Two models

- The **command model** handles writes. Its job is to keep the data correct: it enforces the rules and protects integrity.
- The **query model** handles reads. Its job is to return data quickly in the shape the caller needs.

### Two paths through the code

- The **command path** receives create, update and delete requests, validates them and applies them.
- The **query path** receives read requests and returns data for display. It changes nothing.

### Stores tuned for reading

The query side often has its own storage, built for retrieval: a read-only database, a cache or a search index.

When the read store is updated separately from the write store, it can be behind. A change that was just made may not show up in a query yet. A common way to deal with this has two parts:

1. Tell the user that changes can take a moment to appear.
2. Show the user's own change in their client straight away, even though the read store does not have it yet.

For example, a person replies in a discussion thread. Their own browser shows the reply at once. The server may not have processed the command yet, so other people do not see it for a moment.

### Asynchronous processing

CQRS does not require asynchronous messaging. The two fit well together, though, because asynchrony improves scalability and responsiveness and keeps the two sides further apart. It suits systems where writes should be processed independently of reads and where **eventual consistency** is acceptable. Eventual consistency means the read side will match the write side after a short delay, not at every instant.

A social media profile, step by step:

1. Someone writes a new post on their own profile page. The API turns that into a create-post command.
2. The command side checks the command and carries it out. The data changes on the write side. An event is then published to a queue or a message bus.
3. The user opens their profile details. The client sends a query to the API.
4. The query returns the profile from the read store. The new post may be missing.
5. The event arrives and the read store is brought up to date.
6. From then on the profile shows there is something new, and a refresh displays the message.

Because the sides are separate, a read does not have to wait for a write to finish. The price is that code on the query side must never assume its data is current. Assuming so is the fallacy known as "the data is consistent".

## Patterns often used with it

- **Event Sourcing.** Every change to the application's state is stored as an event, in order. Replaying the events rebuilds the state as it was at any moment. This gives a dependable audit trail and helps with debugging. It is frequently paired with CQRS, but CQRS works without it.
- **Materialized views.** Read-only, precomputed sets of data, arranged for the queries that will be run against them. They serve as the read store and shorten response times.

## Costs and when to use it

CQRS can improve performance, scalability and maintainability in a complex system. It also adds real complexity: two models to keep in step, more moving parts, and stale reads to design around.

It is not a default. Use it when the read and write sides of a feature have clearly different needs, and check that the gain is worth the extra machinery. For a simple application with modest load, one model for both is easier to build and to reason about. The split can also be applied to one part of a system and not to the rest.

Further reading: Martin Fowler's article "CQRS", the CQRS pages in the Azure Architecture Center and in AWS Prescriptive Guidance, and "Introducing CQRS" by Steve Smith (Ardalis).

Related: [Domain Events](domain-events.md), [Outbox](outbox.md), [Data Transfer Object](data-transfer-object.md), [Mediator](mediator.md), [Repository](repository.md), [Separation of Concerns](../principles/separation-of-concerns.md)

Source: <https://deviq.com/design-patterns/cqrs-pattern/>
