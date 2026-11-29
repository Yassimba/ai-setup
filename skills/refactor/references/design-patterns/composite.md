# Composite

Arrange objects in a tree and give single items and groups of items the same interface, so that callers can treat a part and a whole in the same way.

The Gang of Four state the intent as: "Compose objects into tree structures to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects uniformly."

## The problem it solves

Some data is naturally a tree: a thing is either a single item or a container of more things, and containers can hold containers. Without the pattern, every caller has to ask "is this an item or a group?" and then loop over the group itself. That check spreads through the code.

Composite is a structural pattern that removes the check. The caller asks any node the same question and gets an answer, whatever the node is.

Typical cases:

- **File systems.** A file and a folder can both be opened, deleted or asked for their size.
- **User interface trees.** A button and a panel that holds buttons can both be drawn.
- **Organisations.** One employee and a whole team can both report a cost or a headcount.

## Participants

- **Component.** The shared interface of every node in the tree. It names the operations that make sense for a part and for a whole, such as "give me your size".
- **Leaf.** A node without children. It does the real work and answers from its own data.
- **Composite.** A node that holds children, each of them a Component. It answers by passing the request to every child and combining the results. It also owns adding and removing children.

```mermaid
flowchart TD
    Client --> Root["Composite: root folder"]
    Root --> Docs["Composite: docs folder"]
    Root --> Readme["Leaf: readme file"]
    Docs --> Cv["Leaf: cv file"]
    Docs --> Letter["Leaf: letter file"]
```

## How a call flows

Take a file system where every node can report its size.

1. The client asks the root folder for its size. It does not know or care that the root is a folder.
2. The root asks each of its children for their size.
3. A file answers with its own byte count. A folder repeats step 2 for its own children.
4. Each folder adds up what it received and returns the sum.

The recursion lives inside the composite, not in the client. A new kind of node, such as a symbolic link or an archive file, only has to implement the Component interface. No existing traversal code changes.

## Not every hierarchy is a Composite

An object that owns child objects is not automatically this pattern. What defines Composite is **uniform treatment**: leaf and composite implement one interface, and the caller never needs to tell them apart.

An invoice with invoice lines fails that test. The invoice and a line are different kinds of thing with different jobs, and nobody would use one where the other is expected. Code that totals an invoice asks the invoice, and the invoice reads its lines. No single operation is applied to invoices and lines alike through a common interface. In Domain-Driven Design this structure is an Aggregate: a parent that owns a collection.

Use Composite only when the part and the whole must be interchangeable. When parent and child have separate responsibilities and separate interfaces, a plain owner with a collection is the simpler and more honest design. Forcing a shared interface onto them gives you operations that mean nothing on one of the two types.

## How it relates to other patterns and principles

- **[Interpreter](interpreter.md)** is built on this structure. Its abstract syntax tree is a Composite: terminal expressions are the leaves and nonterminal expressions are the composites.
- **[Iterator](iterator.md)** pairs well with it when callers need to walk the elements of the tree one by one without learning how the tree is built.
- **[Visitor](visitor.md)** adds new operations to a composite tree without changing the node types.
- **[Single Responsibility Principle](../principles/single-responsibility-principle.md).** The logic for walking the tree has one home, the composite.
- **[Open-Closed Principle](../principles/open-closed-principle.md).** New leaf types are added without touching the traversal.

Related: [Interpreter](interpreter.md), [Iterator](iterator.md), [Visitor](visitor.md), [Decorator](decorator.md), [Single Responsibility Principle](../principles/single-responsibility-principle.md), [Open-Closed Principle](../principles/open-closed-principle.md)

Example: [Python](../python-patterns/patterns/structural/composite.py), a graphic that is either one ellipse or a group of graphics, all rendered through the same call.

Source: <https://deviq.com/design-patterns/composite-pattern/>
