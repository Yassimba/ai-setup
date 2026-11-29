# Single Responsibility Principle (SRP)

A class should have only one reason to change.

Robert C. Martin first stated it in this form, in an article that became a chapter of his book Principles, Patterns, and Practices of Agile Software Development. It is the S in [SOLID](solid.md).

## What a responsibility is

Martin's definition: a responsibility is a reason for change. To test a class, ask why anyone would want to change it. If you find more than one motive, the class probably has more than one responsibility. Those parts of its behaviour will then be changed at different times and for different reasons.

Example: a `Report` class that works out the totals and also writes the PDF. A new tax rule changes it, and so does a new page layout. Those are two reasons, so two responsibilities.

## Why it matters: coupling and cohesion

Two terms explain the cost.

- **Coupling** is how tightly parts of an application are bound to each other.
- **Cohesion** is how closely the things inside one class or package belong together.

Everything inside a class is tightly coupled, because a class is one unit: you use all of it or none of it (static methods and data aside). When a class changes, every class that depends on it has to be tested again to confirm it still works.

Now take a class with poor cohesion. One part changes, and only some of the dependent classes use that part. All of them still need retesting, because they depend on the class as a whole. The change touches more of the application than it should.

Split the class into several cohesive ones and each is used by fewer parts of the system. A change to any one of them then reaches less of it.

## When not to apply it

Like other principles, SRP should not be forced on everything from the start. A class that is stable, and that causes no needless pain when it does change, can stay as it is. Split a class when it starts to hurt. This approach is called Pain Driven Development.

## Responsibilities that often need their own class

- Persistence
- Validation
- Notification
- Error handling
- Logging
- Class selection or instantiation (deciding which class to create, and creating it)
- Formatting
- Parsing
- Mapping

Related: [SOLID](solid.md), [Separation of Concerns](separation-of-concerns.md), [Integration Operation Segregation Principle](integration-operation-segregation-principle.md), [Don't Repeat Yourself](dont-repeat-yourself.md)

Source: <https://deviq.com/principles/single-responsibility-principle/>
