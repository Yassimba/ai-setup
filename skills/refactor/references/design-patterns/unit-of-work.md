# Unit of Work

Collect every change made during one business operation and write them all to the data store in a single step that succeeds or fails as a whole.

## The problem

A business operation often touches several objects. Placing an order creates the order, lowers stock and updates the customer. If each change is saved the moment it is made, two things go wrong:

- **Partial success.** The second save fails after the first one went through. The data now describes half an operation.
- **Many round-trips.** Every change is its own call to the database.

## How it works

A unit of work is an object that lives for the length of one business operation, also called a business transaction. It does two jobs.

1. **Track.** It keeps a record of the objects that were added, changed or deleted while the operation ran.
2. **Commit.** On one call, usually named `save` or `commit`, it writes all recorded changes inside one database transaction. A transaction is atomic: all of it is applied, or none of it.

Martin Fowler, who catalogued the pattern in *Patterns of Enterprise Application Architecture*, gives the intent as:

> "Maintains a list of objects affected by a business transaction and coordinates the writing out of changes and the resolution of concurrency problems."

The last part of that sentence matters. Because the unit of work knows the full set of changes, it is also the place to detect that someone else changed the same data in the meantime.

## Working with repositories

Unit of Work is nearly always paired with [Repository](repository.md). The two split the work:

| Participant | Owns |
| --- | --- |
| Repository | Looks like a collection of domain objects. You query it, add to it and remove from it. Adding and removing only *stage* a change. |
| Unit of work | Owns the one commit that sends every staged change to the store. |

The rule that makes the pair work: a repository never saves on its own. If `add` wrote to the database immediately, there would be nothing left to commit together.

```mermaid
sequenceDiagram
    participant S as Application service
    participant R as Repositories
    participant U as Unit of work
    participant D as Database
    S->>R: load customer
    S->>R: add order (staged)
    S->>R: update stock (staged)
    S->>U: commit
    U->>D: one transaction with all changes
```

A short sketch of the calling side:

```python
def place_order(uow, customer_id, lines):
    customer = uow.customers.get(customer_id)
    if customer is None:
        raise LookupError("unknown customer")
    uow.orders.add(Order.place(customer, lines))   # staged, not written
    uow.commit()                                   # everything is written here
```

## Your ORM probably already has one

Most object-relational mappers ship with both patterns built in. In Entity Framework Core, the `DbContext` tracks changes and `SaveChangesAsync` commits them, while each `DbSet<T>` acts as a repository. SQLAlchemy's `Session` plays the same role in Python.

That does not make your own interface pointless. The value of the pattern is the abstraction: application code that depends on a small `unit of work` interface does not depend on one ORM, and can be tested with a fake. Whether that is worth an extra layer is a judgement call. If the application will only ever use one ORM and tests run against a real database, using the ORM's unit of work directly is simpler.

## When to use it

- Several repositories must change together, and a half-applied change is not acceptable.
- You want to send writes in one batch to cut database round-trips.
- You need to handle concurrent edits, or you need the complete list of changes, for example to write an audit log.

## When not to

- An operation changes one object through one repository. A single save is already atomic.
- The data store has no transactions across the things you change. A unit of work cannot invent atomicity the store does not offer. For changes that span a database and a message broker, see [Outbox](outbox.md).

Related: [Repository](repository.md), [Outbox](outbox.md), [Domain Events](domain-events.md), [Persistence Ignorance](../principles/persistence-ignorance.md)

Source: <https://deviq.com/design-patterns/unit-of-work-pattern/>
