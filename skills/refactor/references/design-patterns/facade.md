# Facade

Give callers one small, simple interface to the part of a large system they need, and hide the rest behind it.

The pattern comes from the Gang of Four (GoF) book *Design Patterns*.

## The problem

Large systems tend to grow into what is known as a big ball of mud: a system with no clear structure, where everything can reach everything. It often starts as a blob, a single class or module that keeps absorbing responsibilities. A caller that needs one corner of such a system is still confronted with all of it.

## How it works

| Participant | Owns |
| --- | --- |
| Facade | A narrow interface holding only the operations one kind of caller needs. It forwards each call to the subsystem. |
| Subsystem | The existing code that does the work. |
| Client | Talks to the facade and to nothing behind it. |

The dependency points one way. The facade knows the subsystem. The subsystem has no idea a facade exists, so it does not change when one is added, and several facades can sit over the same system.

## Example situation

An e-commerce company has one monolithic API. It exposes orders, invoices, customer profiles, products, product categories, store locations and more, all side by side. Some of these are related, but putting them in one interface goes against [Keep It Simple](../principles/keep-it-simple.md) and [Separation of Concerns](../principles/separation-of-concerns.md).

One client only maintains the product catalogue. Give it a product facade with four operations: list products, get one product, list categories, get one category.

```mermaid
flowchart LR
    C[Catalogue client] --> F[Product facade]
    F --> P[Products]
    F --> K[Categories]
    subgraph Monolith
        P
        K
        O[Orders]
        I[Invoices]
        U[Customer profiles]
        S[Stores]
    end
```

The catalogue client never deals with a customer id, an order id or an invoice id. It does not need to know those areas exist.

## Finding the right facades with Domain-Driven Design

Domain-Driven Design (DDD) offers a way to decide where facades belong:

- The **domain**, here e-commerce as a whole, is too big for a single interface.
- **Subdomains** such as orders, invoices and products are natural groupings. Each one is a candidate for a facade.
- A **bounded context** is the boundary inside which one model applies. It tells you where a facade should stop.

## What it costs

- A facade hides complexity. It does not remove it. The mud is still behind the wall.
- A facade that keeps gaining operations turns into the wide interface it was meant to replace. Keep each one focused on one kind of caller.
- If a caller needs something the facade lacks, you must extend the facade or let the caller go around it. Going around it brings back the coupling.

A facade is often the first step in replacing a legacy system. Once callers only use the facade, the code behind it can be swapped piece by piece: see [Strangler Fig](strangler-fig.md).

## Do not confuse it with

- [Adapter](adapter.md) converts an interface so it matches one the caller already expects. Facade defines a new, simpler one.
- [Mediator](mediator.md) coordinates objects that know about the mediator. A subsystem does not know its facade.

Related: [Strangler Fig](strangler-fig.md), [Adapter](adapter.md), [Mediator](mediator.md), [Keep It Simple](../principles/keep-it-simple.md), [Separation of Concerns](../principles/separation-of-concerns.md), [Interface Segregation Principle](../principles/interface-segregation.md)

Example: [Python](../python-patterns/patterns/structural/facade.py), where a computer's single `start` operation hides the CPU, memory and disk steps behind it.

Source: <https://deviq.com/design-patterns/facade-pattern/>
