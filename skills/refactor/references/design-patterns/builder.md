# Builder

Construct an object through a series of small, named calls on a helper object, then ask the helper for the finished result.

Builder is a creational pattern, in the same family as the factory patterns ([Factory Method](factory-method.md), [Abstract Factory](abstract-factory.md)).

## The problem

Some objects take many values to create, and most callers care about only a few of them. The usual options are both awkward:

- one creation method with a long parameter list, where callers pass placeholder values and cannot tell the arguments apart
- one big parameter object that callers must fill in first

A factory normally offers a single method that creates the object in one go. A builder offers many methods, and the caller uses just the ones that matter to describe the object bit by bit. That makes it the more flexible interface of the two.

## How it works

A builder for some type, say `Address`, usually looks like this:

- **Name.** It is called `AddressBuilder`. The suffix tells readers which pattern is in use.
- **Start state.** On creation it sets up a private `Address` in a simple or default state.
- **Setting methods.** It has one method per characteristic, such as `with_street` or `with_state`. Each sets a value on the private instance.
- **Chaining.** Each setting method returns the builder itself, so calls can be chained into one expression. This style is called a fluent interface.
- **Build.** A `build` or `create` method hands back the private instance. When creating the real object is expensive, the builder can collect the values first and create the object only in this step.
- **Presets (optional).** Static methods return well-known, commonly used configurations.

Calling code then reads like a description:

```python
address = AddressBuilder().with_street("12 Canal Road").with_state("Ohio").build()
```

## Where it is most useful

Builders are popular in tests. A test for tax rules needs an address in a certain state and should not have to spell out a street, city and postcode it does not care about. The builder's defaults cover the rest, and the one value that matters to the test stands out.

[Object Mother](object-mother.md) solves the same problem with a fixed set of ready-made objects. A builder is the alternative when tests need many small variations.

## What it costs

- A second type that must be kept in step with the first. Every new field needs a new setting method.
- The object under construction is mutable until `build` is called. If `build` returns the same private instance each time, reusing one builder gives two callers the same object. Create a fresh instance per `build` when that matters.
- Required values are no longer enforced by a constructor signature. `build` has to validate, or the defaults have to be valid.

Languages with named and default arguments cover many of the same cases with a plain constructor. Reach for a builder when construction has real steps, when the result should be immutable after it is built, or when presets and variations are reused a lot.

Related: [Factory Method](factory-method.md), [Abstract Factory](abstract-factory.md), [Object Mother](object-mother.md), [Prototype](prototype.md)

Example: [Python](../python-patterns/patterns/creational/builder.py), which shows the classic step-based form where subclasses supply the building steps; it is not the fluent form described above.

Source: <https://deviq.com/design-patterns/builder-pattern/>
