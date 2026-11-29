# Factory Method

Declare an operation that creates an object, and let each implementation of that operation decide which concrete type to create.

Factory Method is a creational pattern from the Gang of Four (GoF) book *Design Patterns*. Creational patterns deal with how objects get made.

## The problem

Code that creates an object by naming its concrete type is tied to that type. If the type should differ by situation, the creating code fills up with conditionals, and every new variant means editing it. Creation can also be complicated in itself, with setup steps that callers should not have to repeat.

## How it works

1. Define a contract with one method that creates and returns an object. The contract is an interface or an abstract base class. This is the **creator**.
2. Write an implementation of the contract for each variant. Each **concrete creator** returns a different **concrete product**.
3. Give the calling code whichever creator fits. Swap it when needed.

The created objects share a contract as well, the **product**, so the caller can use the result without knowing its concrete type.

| Participant | Owns |
| --- | --- |
| Product | What every created object can do. |
| Concrete product | One kind of object. |
| Creator | The promise "I can create a product". |
| Concrete creator | The decision which product to create, and any setup it needs. |

```mermaid
flowchart LR
    Client -->|create product| Creator
    Creator -.-> MF[Mentoring creator] -->|returns| M[Mentoring opportunity]
    Creator -.-> TF[Training creator] -->|returns| T[Training offering]
```

## Example situation

A company sells mentoring opportunities and training courses. Both are products that can show their details. There is a creator for each.

The calling code is identical in both cases: ask the creator for a product, then ask the product to display itself. Only the creator that was handed in differs.

This combines well with dependency injection, the practice of passing an object its collaborators from outside. Suppose a base page type displays a list of products and receives a creator when it is constructed. The mentoring page is given the mentoring creator, and the training page the training creator. The page code is written once.

## What you gain

- **Loose coupling.** Callers depend on the creator and product contracts, not on concrete types.
- **Flexibility.** A new product is a new creator and a new product type. Existing callers stay as they are: see the [Open-Closed Principle](../principles/open-closed-principle.md).
- **Encapsulated construction.** Whatever is hard about building the object lives in one place.

## What it costs

Every product needs a matching creator, so the number of types doubles. That is a poor trade when there is one product, or when creating it is a single plain call.

In languages where functions and types are values, a creator with one method is often just a function, or the type itself passed as an argument. No creator hierarchy is needed.

## Related patterns

- [Abstract Factory](abstract-factory.md) groups several factory methods that create a family of related objects.
- [Builder](builder.md) assembles one object over several calls. A factory method creates it in one.
- [Object Mother](object-mother.md) applies the same idea to test data.

Related: [Abstract Factory](abstract-factory.md), [Builder](builder.md), [Object Mother](object-mother.md), [Prototype](prototype.md), [Strategy](strategy.md), [Dependency Inversion Principle](../principles/dependency-inversion-principle.md), [Open-Closed Principle](../principles/open-closed-principle.md)

Example: [Python](../python-patterns/patterns/creational/factory.py), where a factory function returns an English or Greek localizer and the caller uses either the same way.

Source: <https://deviq.com/design-patterns/factory-method-pattern/>
