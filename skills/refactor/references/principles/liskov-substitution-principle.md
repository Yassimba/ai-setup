# Liskov Substitution Principle (LSP)

Subtypes must be substitutable for their base types.

Code written for a base type must keep working, with the same results, when it is handed any subtype. The caller should not need to know which one it got. The principle is named after Barbara Liskov and is the L in SOLID.

## Why it matters

When a subtype cannot stand in for its base type, callers have to protect themselves. They check the concrete type of each object and treat some types as special cases. Those checks get copied to every place that uses the base type. As the application grows, one of the copies is forgotten or goes out of date, and that is where the bugs appear.

## "Is a" is not enough

Introductions to object-oriented design say a class may inherit from another when it "is a" kind of that other class. That test is needed, but it does not go far enough. The better test is "is always substitutable for".

The standard example uses shapes. `Rectangle` has a height and a width. A square is a special rectangle, so `Square` inherits from `Rectangle`. To stay square, `Square` sets both sides whenever one of them is set, so the two can never differ.

That breaks a rule of `Rectangle`. The rule was never written down, but every client relies on it: height and width can be set separately, and setting one has no side effect on the other. A rule that must always hold for a type is called an invariant.

Take a function that receives a `Rectangle`, sets the height to 3 and the width to 4, and returns height times width:

- Given a real `Rectangle`, it ends with a 3 by 4 shape and returns 12.
- Given a `Square`, setting the width also sets the height. It ends with a 4 by 4 shape and returns 16.

The function is correct and the caller still gets a wrong answer. `Square` "is a" rectangle in geometry, but it is not substitutable for `Rectangle` in code.

## Signs of a violation

- **Partial implementation.** A class implements an interface or extends a base class, but leaves some members to raise an error such as "not implemented". This is acceptable when a single client that you control uses the class. Avoid it in a shared codebase, and avoid it even more in framework code that ships to other parties. When an interface offers more than you need, apply the [Interface Segregation Principle](interface-segregation.md): define a smaller interface with only what your client code uses, and implement all of it.
- **Type checks in code that should be polymorphic.** Polymorphic code treats every object of a base type the same way. Suppose a loop runs over a collection of `Foo` objects and, inside the loop, checks whether the current one is really a `Bar`, a subtype of `Foo`. That check is almost certainly an LSP violation. If `Bar` can replace `Foo` in every respect, the check has no reason to exist.

Related: [Interface Segregation Principle](interface-segregation.md), [SOLID](solid.md)

Source: <https://deviq.com/principles/liskov-substitution-principle/>
