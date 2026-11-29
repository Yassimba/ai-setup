# Visitor

Put an operation that works across a fixed set of types into one separate object, so you can add new operations without changing those types.

The Gang of Four state the intent as: "Represent an operation to be performed on elements of an object structure. Visitor lets you define a new operation without changing the classes of the elements on which it operates."

## The problem it solves

You have a structure made of several kinds of element, for example the nodes of an expression tree. You keep needing new things to do with it: evaluate it, print it, type-check it, optimise it. If each of those becomes a method on every element type, the element types fill up with code that has nothing to do with what they are, and each operation is scattered over many files.

Visitor is a behavioural pattern that keeps the algorithm apart from the structure it runs on. One operation becomes one object, and that object holds the code for every element type.

## Participants

- **Element.** A node type in the structure. Besides its own data, it has a single `accept` operation that takes a visitor.
- **Visitor.** The interface of an operation. It declares one method per element type, such as "visit a number" and "visit an addition".
- **Concrete visitor.** One actual operation. It implements every visit method, so all the code for that operation sits together.

## How a call flows: double dispatch

*Dispatch* means choosing which piece of code runs for a call. Most languages choose by the type of one object. Visitor needs the choice to depend on two things: which operation, and which element type. It gets there with two calls in a row, which is why the technique is called *double dispatch*.

Take an expression tree for `(1 + 2) + 3`, with an evaluating visitor.

1. The caller hands the evaluator to the root node: "accept this visitor".
2. The root is an addition. Its `accept` calls the visitor's "visit an addition" method and passes itself. The element has now chosen the method that matches its type.
3. The evaluator's addition method asks the left and right child to accept the same visitor, then adds the two results.
4. A number node's `accept` calls "visit a number", which returns the value.

A printing visitor walks the same tree through the same `accept` calls and returns the text `((1 + 2) + 3)`. The node types did not change. A type checker or an optimiser would be one more visitor, again with no change to the nodes.

## When to use it

- You need many separate, unrelated operations over a set of types, and you do not want operation-specific code inside those types.
- The set of types is stable and rarely gains a member, while new operations keep arriving.
- You want everything that belongs to one operation in one place.

## The trade-off

Visitor makes one kind of change cheap and the other expensive:

| Change | Cost with Visitor | Cost with ordinary polymorphism |
| --- | --- | --- |
| Add an operation | One new visitor | A new method on every type |
| Add an element type | A new method on every visitor | One new type |

This is the reverse of the trade-off the [Open-Closed Principle](../principles/open-closed-principle.md) gives you with ordinary polymorphism, where types are easy to add and operations are not. Choose Visitor when the types are a closed set and the operations grow. If you expect new element types, every visitor you wrote has to be reopened, and the pattern works against you.

## Removing a mirrored hierarchy

The Parallel Inheritance Hierarchies code smell is a second type tree that shadows the first, one class for one class, to hold behaviour that does not belong in the domain objects. Persistence and serialisation code often end up this way. A visitor can hold that behaviour instead. It stays out of the domain types, and no mirrored tree is needed.

## A simpler alternative: pattern matching

Many current languages can branch on the type of a value directly. C# has `switch` expressions over sealed hierarchies and records, Python has `match`, and functional languages have discriminated unions. For a small case, one function with a branch per type does the same job with far less machinery:

```python
def evaluate(expr):
    match expr:
        case Number(value):
            return value
        case Add(left, right):
            return evaluate(left) + evaluate(right)
```

Prefer this when there are few operations. What you give up is the formal structure of double dispatch, and with many operations the functions become harder to organise across files than a set of visitor objects.

## How it relates to other patterns

- **[Interpreter](interpreter.md)** uses the same kind of expression tree. There the tree nodes carry the evaluation logic themselves. With Visitor they hand it to an outside object.
- **[Iterator](iterator.md)** decides *which* elements are reached. Visitor decides *what* is done to them. Use both when you need control over each.
- **[Composite](composite.md)** trees are the structures visitors most often walk.

Related: [Interpreter](interpreter.md), [Iterator](iterator.md), [Composite](composite.md), [Open-Closed Principle](../principles/open-closed-principle.md), [Separation of Concerns](../principles/separation-of-concerns.md)

Example: [Python](../python-patterns/patterns/behavioral/visitor.py), a visitor that finds the right `visit_` method by the node's class name instead of an `accept` method on each node.

Source: <https://deviq.com/design-patterns/visitor-pattern/>
