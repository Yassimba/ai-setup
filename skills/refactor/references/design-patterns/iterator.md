# Iterator

Give callers one standard way to walk through the elements of a collection, one at a time, without showing them how the collection is built.

The Gang of Four state the intent as: "Provide a way to access the elements of an aggregate object sequentially without exposing its underlying representation." An **aggregate** is any object that holds other objects: a list, a tree, a result set.

## The problem it solves

Code that loops over a collection should not care whether the data sits in an array, a linked list or a tree, or whether it is computed on the fly. With an iterator the caller does only two things: ask for the next element, and read it. Everything else stays inside the collection.

Keeping traversal apart from storage pays off in three situations:

- **More than one traversal order.** The same data may be walked forwards, backwards, sorted, breadth-first or depth-first. Each order is its own iterator, and the collection does not change.
- **Lazy evaluation.** An iterator can produce each element only when asked. Nothing is built up front, which is what makes very large and endless sequences workable.
- **Several walks at once.** Each iterator keeps its own position. Two callers can go through the same collection at the same moment without disturbing each other.

## Participants

- **Iterator:** the traversal interface. It can advance to the next element, return the current one and, in some languages, reset to the start.
- **Concrete iterator:** an implementation of that interface. It remembers how far the walk has got.
- **Aggregate:** the interface with one job, handing out an iterator.
- **Concrete aggregate:** the actual collection. It creates a concrete iterator over its own contents.

```mermaid
sequenceDiagram
    Caller->>Collection: give me an iterator
    Collection-->>Caller: iterator (position: before first)
    loop until no elements remain
        Caller->>Iterator: advance
        Iterator-->>Caller: an element, or "finished"
    end
```

## Built into most languages

You rarely write these four roles by hand, because modern languages ship them.

In C#, `IEnumerable<T>` plays the aggregate: it has `GetEnumerator()`. `IEnumerator<T>` plays the iterator: it has `MoveNext()`, `Current` and `Reset()`. A `foreach` loop is shorthand for getting the enumerator and calling `MoveNext()` and `Current` until the end. LINQ rests entirely on `IEnumerable<T>`, so operators such as `Where`, `Select` and `OrderBy` each return a lazy iterator over their input. Any type that implements `IEnumerable<T>` gets all of those operators with no extra code. Because the support is everywhere, C# developers use the pattern constantly without naming it.

Python has the same split: an iterable has `__iter__`, an iterator has `__next__`, and a `for` loop drives them.

### Generators

A **generator** is a function that hands back one value, pauses, and resumes from the same spot when the next value is requested. C# spells it `yield return` and Python spells it `yield`. The compiler or interpreter builds the position-tracking state machine for you, so a custom iterator shrinks to a short loop.

Take a number range with a start, an end and a step, like Python's `range()`. Written by hand it needs a class with fields for the current value and a "started" flag, plus the advance and reset logic. Written as a generator it is a three-line loop that yields each value. Both behave the same.

A generator is the idiomatic choice. Write the iterator class by hand only when you need control the generator does not give: state that must survive a reset, or a walk that can also go backwards.

## Custom traversal orders

The strongest reason to write your own iterator is to offer a traversal order that the data structure does not make obvious. Take a binary tree with 4 at the root, 2 and 6 below it, and 1, 3, 5, 7 as leaves:

- An **in-order** walk (left subtree, node, right subtree) yields 1 2 3 4 5 6 7.
- A **breadth-first** walk (level by level, using a queue) yields 4 2 6 1 3 5 7.

Both can be added as two separate generator functions, and the node type stays exactly as it was. The caller receives a plain sequence of values. It learns nothing about nodes, children or the algorithm used.

## What it costs

- A hand-written iterator is a small state machine, and those are easy to get wrong at the edges: before the first element, after the last, after a reset.
- Changing a collection while it is being iterated is usually an error or undefined.
- Lazy sequences do their work when they are consumed, not when they are created. Walking one twice may repeat expensive work, and an error surfaces far from the code that built the sequence.

If the language already iterates the collection you have, use that. Do not wrap a list in your own iterator type. A custom iterator earns its place when it hides a structure, offers a special order or produces values lazily.

## Related patterns

- **[Composite](composite.md).** A composite is a tree, and iterators are the usual way to walk it.
- **[Visitor](visitor.md).** The two fit together. The iterator decides which elements are reached and in what order. The visitor decides what is done at each one.
- **[Memento](memento.md).** A memento can capture an iterator's position so the walk can be resumed or rewound later.

Related: [Composite](composite.md), [Visitor](visitor.md), [Memento](memento.md), [Lazy Load](lazy-load.md), [Encapsulation](../principles/encapsulation.md)

Example: [Python](../python-patterns/patterns/behavioral/iterator.py), a generator that yields number words; [the alternative](../python-patterns/patterns/behavioral/iterator_alt.py) builds the same walk by hand with the iterator protocol.

Source: <https://deviq.com/design-patterns/iterator-pattern/>
