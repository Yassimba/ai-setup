# Persistence Ignorance

Classes that model the business domain are not affected by how they are persisted.

Persisting an object means saving its state, usually to a database, and loading it again later. Persistence Ignorance (PI) says a domain class should be shaped only by the business problem it solves. Nothing in it should exist because of the way its state is stored and retrieved. A reader of an `Invoice` class should see invoicing rules, not database plumbing.

Signs that persistence has leaked into a domain class:

- It has to inherit from a base class that the persistence tool supplies.
- It has to expose particular properties, such as an ID or setters the tool writes through, that the business model does not need.
- It carries attributes or annotations that describe tables, columns or keys.
- Its design is limited to what the tool can handle: only certain collection types, or only public members.

Persistence ignorance comes in degrees, since most tools ask for something. At the far end is a class with no trace of persistence at all. .NET calls it a POCO (Plain Old CLR Object) and Java calls it a POJO (Plain Old Java Object).

Related: [Separation of Concerns](separation-of-concerns.md), [Dependency Inversion Principle](dependency-inversion-principle.md), [Delay Commitment](delay-commitment.md)

Source: <https://deviq.com/principles/persistence-ignorance/>
