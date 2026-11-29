# Lazy Load

Postpone loading or building something expensive until the first time it is actually used.

## Intent

Martin Fowler, in *Patterns of Enterprise Application Architecture*:

> "An object that doesn't contain all of the data you need but knows how to get it."

The opposite is eager loading: do the work when the object is created, whether or not anyone will need the result.

## When it helps

- Getting the data is costly, for example a round-trip to the database for a related object or collection.
- Only some code paths use the data.
- A fast start matters more than a slower first access.
- The objects are big and memory is tight.

In each case the saving comes from work that is never done, because nobody asked.

## Four ways to do it

| Variant | How it works |
| --- | --- |
| Virtual proxy | A light stand-in with the same interface as the real object. It creates or loads the real one when a method is first called. |
| Value holder | A wrapper around a factory function. The first request for the value runs the function, and the result is kept for later requests. |
| Built-in lazy wrapper | A value holder supplied by the platform, often thread-safe. .NET has `Lazy<T>`. Python has `functools.cached_property`. |
| Ghost | The real object, loaded from storage with only its identity filled in. The first access to any other field loads the rest. |

Object-relational mappers such as Entity Framework use virtual proxies. They generate a subclass of your entity that loads related entities when you touch the property that points to them. The calling code cannot tell the difference, which is why this is called transparent lazy loading.

All variants make the same promise: the expensive work happens at most once, and only if it is needed.

## An example

A customer report shows a customer's details and, on one tab, their orders. Loading the orders is a database query. With a value holder, the report is created with a function that knows how to fetch the orders. Opening the report runs no query. Opening the orders tab runs it once. Opening the tab again reuses the stored result.

## When to avoid it

Lazy loading has a well-known failure: the **N+1 query problem**. Code loads a list of N items with one query, then loops over the list and touches a lazily loaded property on each item. Every touch is another query, so the page costs N+1 round-trips where one would do. Web request handlers are where this bites most often.

When you know up front which related data a request needs, load it in the same query. A [Specification](specification.md) can describe what to include, and ORMs have explicit eager-loading calls, such as `Include` in Entity Framework Core.

Other costs:

- The moment the work happens is hidden. A property read that looks free may block on the network, or fail.
- The lazy access can outlive the connection or session it needs.
- Without a thread-safe holder, two threads can both do the first load.

## Related patterns

- [Proxy](proxy.md): the virtual proxy is the main way to make lazy loading transparent.
- [Repository](repository.md): repositories often defer child collections this way.

Related: [Proxy](proxy.md), [Repository](repository.md), [Specification](specification.md), [YAGNI](../principles/yagni.md)

Example: [Python](../python-patterns/patterns/creational/lazy_evaluation.py), a value holder written as a property that computes its value on first read and stores it.

Source: <https://deviq.com/design-patterns/lazy-load-pattern/>
