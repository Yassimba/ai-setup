# Flyweight

Share one object for the data that many small objects have in common, and pass in the data that differs, so a huge number of similar objects fits in memory.

The Gang of Four state the intent as: "Use sharing to efficiently support large numbers of fine-grained objects." It is a structural pattern.

## The idea: split the state in two

Every object in a large crowd of similar objects carries two kinds of data.

| | Intrinsic state | Extrinsic state |
| --- | --- | --- |
| What it is | Data that is the same for many objects, whatever the context | Data that belongs to one use and depends on context |
| Example | A tree's species, texture and colour | A tree's position and scale |
| Kept in | The flyweight | The caller, or a small context object |
| Shared | Yes | No |
| May change | No | Yes |

The **flyweight** is the shared object. It stores only the intrinsic state. The extrinsic state is handed to it as arguments when an operation runs. With thousands or millions of similar objects, storing the common part once cuts memory use sharply.

The whole design rests on where you draw the line. For each field ask: in normal use, would many instances hold the identical value? If so, it is intrinsic and goes in the flyweight. If it differs from one use to the next, it is extrinsic and becomes a parameter.

## The participants

- **Flyweight.** Holds the shared data and offers the operations. Each operation takes the extrinsic state as input, for example `draw(x, y, scale)`.
- **Flyweight factory.** Hands out flyweights and keeps a cache of them, keyed by the intrinsic values. It creates a flyweight the first time a key is requested and returns the same instance afterwards. This guarantees one instance for each distinct combination.
- **Context.** A light object for each individual item. It stores the extrinsic state and a reference to its flyweight, and forwards the work to it.

```mermaid
flowchart LR
    C1["Tree at (37, 849)"] --> F1[Oak type]
    C2["Tree at (520, 191)"] --> F1
    C3["Tree at (62, 718)"] --> F2[Pine type]
    Fa[Tree type factory] -->|creates once, then reuses| F1
    Fa --> F2
```

## Example: drawing a forest

A renderer draws a forest of 10,000 trees. There are three species. Without sharing, every tree stores its own species name, texture path and colour: 10,000 copies of three distinct sets of values.

With the pattern, a tree type holds species, texture and colour and can draw itself at a given position and scale. A factory returns the tree type for a requested combination and builds it only on the first request. Each tree keeps its coordinates, its scale and a reference to its type. To draw itself, it passes its own coordinates and scale to the type.

The result is 10,000 small tree objects and three tree types. The expensive texture and colour data is loaded once for each species and used by every tree of that species.

## Flyweights must be immutable

The intrinsic state of a flyweight must never change after creation. The instance is shared, so a change made through one user would silently alter it for every other user. That bug is hard to find. Make the fields read-only.

## Where it is used

- **Game engines.** Thousands of trees, particles or enemies share one mesh and one texture and differ in position.
- **Text editors.** Each character shape (glyph) is one shared object. Position and formatting are tracked outside it.
- **UI frameworks.** Icon and style objects are reused across many controls on screen.

## When to use it

Use it only when all three hold:

1. There are a great many objects alive at once.
2. A large part of their state is the same across many of them.
3. The memory those objects take, or the cost of building them, causes a problem you have measured.

With few objects, or with little shared state, the pattern adds a factory, a cache and a split object model for no gain. Keep the straightforward design until a profiler shows that the sheer number of objects is the bottleneck.

## Related patterns

- [Proxy](proxy.md) also puts an object in between. A proxy controls access to another object. A flyweight exists to save memory through sharing.
- [Factory Method](factory-method.md), or a dedicated factory, is the usual way to manage the cache of shared instances.

Related: [Proxy](proxy.md), [Factory Method](factory-method.md), [Prototype](prototype.md), [Singleton](singleton.md), [YAGNI](../principles/yagni.md), [Keep It Simple](../principles/keep-it-simple.md)

Example: [Python](../python-patterns/patterns/structural/flyweight.py), playing cards drawn from a pool so that asking twice for the same value and suit returns the same object.

Source: <https://deviq.com/design-patterns/flyweight-pattern/>
