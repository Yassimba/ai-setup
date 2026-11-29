# Object Mother

Keep one test helper that hands out ready-made, well-known example objects, so tests do not build their own.

## Origin

Martin Fowler wrote the pattern up and called the name a catchy one for a factory that returns standard fixtures for use across many tests. A fixture is the set of objects a test needs in place before it runs. The name was coined on a Thoughtworks project.

## The problem

Many tests need "a regular user" or "an admin user". If each test builds its own, the setup is repeated everywhere, and a change to how users are created breaks every one of those tests.

## How it works

An object mother is a class or module with one creation method per standard example. For the users of a membership site it might offer:

```mermaid
classDiagram
    class TestUsers {
        +regular_user()
        +member()
        +alumnus()
        +admin()
    }
```

A test asks for `TestUsers.admin()` and gets a complete, valid admin. How to construct one is known in a single place, the mother, and not in the tests.

The pattern builds on [Factory Method](factory-method.md) and goes further. Besides creating objects, a mother can offer methods to:

- customise an object as it is created
- update an object while a test is running
- delete the objects from the data store afterwards

## What it costs

A mother tends to swell. Each test that needs something a little different adds one more method: an admin with an expired password, an admin with two teams. These methods mostly repeat one another. Keep [Don't Repeat Yourself](../principles/dont-repeat-yourself.md) in mind, because different kinds of object from the same mother often share parts of their construction, and those parts should be written once.

There is a second, quieter cost. Tests become coupled to the exact data in the standard objects. Change the standard admin, and tests that silently relied on the old values fail.

## The alternative

[Builder](builder.md) is the usual alternative. A builder starts from defaults and lets each test state only what is special about its object, so no new method is needed per variation.

The two also combine well: the mother's methods return builders that are already set up for a standard case, and a test adjusts from there.

Use a mother while the set of standard examples is small and stable. Move to builders once the variations start to multiply.

Related: [Builder](builder.md), [Factory Method](factory-method.md), [Don't Repeat Yourself](../principles/dont-repeat-yourself.md)

Source: <https://deviq.com/design-patterns/object-mother-pattern/>
