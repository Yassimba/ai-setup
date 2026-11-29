# Repository

A repository lets the application store and fetch domain objects as if they sat in an in-memory collection, and hides the database behind that.

The pattern comes from Domain-Driven Design (2003). The domain model defines an interface with collection-like operations: add, remove, update, find. An implementation outside the domain model talks to the database. Calling code never sees connections, commands, cursors or readers.

```mermaid
flowchart LR
    S[Application code] -->|add, get, list| I[Repository interface<br/>owned by the domain]
    Impl[Repository implementation] -.implements.-> I
    Impl --> DB[(Database)]
```

Two things follow. The application is loosely coupled to its storage, so the storage can be swapped or faked in tests. And domain objects stay unaware of how they are saved, which is [Persistence Ignorance](../principles/persistence-ignorance.md).

The pattern is popular and often misapplied. A frequent mistake is to call an ORM type (an object-relational mapper's session or context) a repository and use it directly everywhere. That type exposes the database library to every caller, so it hides nothing.

There are several ways to build repositories. Each has a cost.

## One repository per business object

Write a separate repository for each business object you store, and give it only the methods the application calls today.

- Do not start with a base class or standard interface that every repository must fill in. A repository for a lookup table that is only ever listed needs no delete method.
- Do keep the methods you have consistent across repositories. If delete takes an id in one, it should not take the whole object in another.
- Offer repositories only for aggregate roots. An aggregate is a cluster of objects that change together, and its root is the single object through which outsiders reach the rest. A repository for an inner member lets callers go around the root and break the aggregate's rules.

The gain is [YAGNI](../principles/yagni.md): no method is written that nobody calls. This is the easiest start in an existing system. It fits when there are few aggregates and each needs a handful of specific operations. When you find yourself writing the same create, read, update and delete methods again and again, go generic.

## Generic repository interface

Define one interface with a type parameter, restricted to types that have an identity (for example through a shared base type with an `id`). It offers get by id, list all, list by filter, add, update and delete. Make the operations asynchronous: the storage is nearly always another process.

Every entity is now reached the same way.

Passing a filter (a predicate) into `list` means the repository does not have to hand back an open query. Details of data access can still leak, because callers now write the filter. If that hurts, use the [Specification](specification.md) pattern: each query becomes a named object that lives in the domain model.

## Generic repository implementation

A generic interface can have one generic implementation. A class that needs orders declares a dependency on "repository of Order" (see the [Explicit Dependencies Principle](../principles/explicit-dependencies-principle.md)), and the dependency injection container supplies the generic class for that type. A new entity needs no new repository code.

A short sketch of the idea:

```python
class Repository(Generic[T]):
    def __init__(self, session, entity_type: type[T]):
        self._session = session
        self._type = entity_type

    async def get(self, id) -> T | None:
        return await self._session.get(self._type, id)

    async def list(self, where=None) -> list[T]:
        query = select(self._type)
        if where is not None:
            query = query.where(where)
        return list(await self._session.scalars(query))

    async def add(self, entity: T) -> None:
        self._session.add(entity)
        await self._session.commit()    # every call commits on its own
```

Note the commit inside `add`. Written this way, each operation is saved the moment it runs, so two changes cannot succeed or fail together. That grouping is the job of a [Unit of Work](unit-of-work.md). The simplest way to get it is to take the commit out of the individual operations and give the repository an explicit `save` method that performs it.

## Return data or a query?

Should a read method return finished data, or a query object the caller can refine before it runs (`IQueryable` in .NET)?

| Returns | For | Against |
| --- | --- | --- |
| Data | Safe. The repository decides what is fetched. | Needs a method or specification for each kind of query. |
| Open query | Very flexible. One read method can serve every case. | Query rules move into the callers and get duplicated there. |

The second problem is the serious one. Say a "valid customer" is one who is not disabled and bought something within the past year. With an open query, that condition gets written out in each screen and service that needs it. One method, `list_valid_customers()`, keeps the rule in one place.

Soft deletes are the everyday case. A soft-deleted row is not removed. It is flagged with a field such as `is_deleted` or `is_active`. Almost every screen must leave those rows out, so with an open query almost every caller adds the same filter. Put it in the repository: make it the default of `list()`, or rename the method `list_active()`, and add a separate method for the rare case that needs deleted rows too. Some data access libraries can apply such a filter globally. EF Core calls this a global query filter.

## Repository plus Specification

A repository that returns data and adds one method per query grows without end. Each new query edits the repository, which breaks the [Open-Closed Principle](../principles/open-closed-principle.md), and all that extra code lowers productivity and gives bugs more room.

The [Specification](specification.md) pattern fixes this by making each query its own type. A specification holds the filter, the filter's parameters, and how much related data to load with the result. The repository gets one method that accepts any specification. Queries have names, live in the domain model and can be added without changing the repository. The two patterns together keep data access in line with the [Single Responsibility Principle](../principles/single-responsibility-principle.md) and the Open-Closed Principle. Separate query objects, used wherever a query is needed, are another way to reach the same result.

In .NET with EF or EF Core, the Ardalis.Specification package supplies specifications and an optional ready-made repository.

## Variations

A cached repository wraps another repository and answers repeated reads from a cache. It is a [Decorator](decorator.md) or [Strategy](strategy.md) around the same interface, so callers do not change.

## When a repository does not pay

A repository is an extra layer. It earns its place when the domain has rules worth protecting, when queries carry business meaning, or when tests need to run without a database. If the application only forwards single database calls with no rules of its own, calling the data access library directly is simpler and hides nothing of value.

Related: [Specification](specification.md), [Unit of Work](unit-of-work.md), [Persistence Ignorance](../principles/persistence-ignorance.md), [YAGNI](../principles/yagni.md), [Explicit Dependencies Principle](../principles/explicit-dependencies-principle.md), [Single Responsibility Principle](../principles/single-responsibility-principle.md), [Open-Closed Principle](../principles/open-closed-principle.md)

Source: <https://deviq.com/design-patterns/repository-pattern/>
