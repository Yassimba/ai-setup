# Prototype

Create a new object by copying an existing, already configured one instead of building it from scratch.

The existing object is the **prototype**. The copy is a **clone**. The Gang of Four state the intent as: "Specify the kinds of objects to create using a prototypical instance, and create new objects by copying this prototype."

Prototype is a creational pattern: it is one of the ways to bring objects into being.

## When it helps

- **Construction is expensive and you need many similar objects.** Building one may involve a database query, reading a file or a long calculation. Copying the finished result skips that work.
- **The exact type is not known when the code is written.** Code that holds some object can ask that object for a copy of itself and get the right type back, without naming it.
- **The types to create are chosen at run time.** For example from configuration or user input.
- **The object carries configuration you do not want to repeat.** Set up one instance, then copy it wherever the same setup is needed.

A concrete situation: a report generator loads a page template with fonts, margins and a company logo from disk. Each report starts as a copy of that loaded template and changes only its title and body.

If construction is cheap and there is nothing to carry over, call the constructor. Prototype adds nothing there.

## Shallow copy and deep copy

This is the decision that causes most bugs with the pattern.

- A **shallow copy** duplicates the object's own fields. Plain values are copied. For a field that refers to another object, only the reference is copied. Original and clone then share that nested object, and a change made through one is visible through the other.
- A **deep copy** also duplicates every object that is referred to, and the objects those refer to, all the way down. Original and clone share nothing.

Suppose an employee record refers to an address record. After a shallow copy, renaming the clone leaves the original alone, because the name is a plain value. Changing the city on the clone's address changes it for the original too, because both point at the same address. After a deep copy the two addresses are separate.

Which one you need depends on one question: must the clone be the sole owner of its nested objects? If nested objects are immutable, meaning they cannot change after creation, sharing them is safe and a shallow copy is enough.

```mermaid
flowchart LR
    subgraph Shallow
        O1["original"] --> A1["address"]
        C1["clone"] --> A1
    end
    subgraph Deep
        O2["original"] --> A2["address"]
        C2["clone"] --> A3["address copy"]
    end
```

## Ways to implement the copy

- **A clone operation on the object.** The object exposes a method that returns a copy of itself. Many platforms supply a ready-made field-by-field copy, and it is usually shallow.
- **A copy constructor.** A constructor that takes another instance of the same type and copies from it. It builds new instances of the nested objects too, so the result is a deep copy, and the code shows exactly what is copied.
- **Immutable values with "copy and change".** Some languages have value-like types that produce a copy with a few fields replaced in one expression. The copy is shallow. To change something nested you replace the nested value in the same way.

### What this looks like in .NET

.NET ships with support for the pattern: an interface named `ICloneable` with one method, `Clone`. It is usually implemented with the inherited `MemberwiseClone`, which makes a shallow copy.

`ICloneable` has a known flaw: its contract does not say if `Clone` is shallow or deep, so a caller cannot tell what it will get. For that reason many style guides, the .NET Framework Design Guidelines among them, advise keeping it out of public APIs. Offer a copy constructor or a method whose name states the depth, such as `DeepClone`.

Modern C# has cleaner options. `record` types support `with` expressions, which return a shallow copy with the listed properties replaced. For a shallow hierarchy that is short and clear. For a deep change you apply `with` to the nested record as well.

The general lesson holds in any language: make the depth of a copy visible in the name or the documentation.

## Prototype registry

A registry, also called a prototype manager, extends the basic pattern. It keeps a set of prototypes under names. A client asks for a name and receives a fresh clone of the stored prototype. The client needs to know neither the concrete type nor how the prototype was configured, and new prototypes can be registered while the program runs.

The registry must hand out clones, never the stored prototype itself. Otherwise one client's changes leak into every later copy.

Related: [Abstract Factory](abstract-factory.md), [Factory Method](factory-method.md), [Builder](builder.md), [Memento](memento.md), [Flyweight](flyweight.md)

Example: [Python](../python-patterns/patterns/creational/prototype.py), an object that clones itself with optional overrides, plus a dispatcher that acts as the prototype registry.

Source: <https://deviq.com/design-patterns/prototype-pattern/>
