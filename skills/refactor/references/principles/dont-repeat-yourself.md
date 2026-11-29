# Don't Repeat Yourself (DRY)

Remove duplicated logic with abstraction, and duplicated process with automation.

The reasoning behind it is short: duplication is waste.

## Duplicated logic

Every line that does not need to exist still has to be read, understood and kept correct. When the same rule is written in three places, a change to the rule has to be made three times, and the place that is forgotten becomes a bug. Duplicate code is a code smell, a sign of a deeper design problem, and it adds to technical debt, the accumulated problems that slow down later changes.

Duplication has two usual causes. One is Copy Paste Programming, where existing code is copied and adjusted instead of reused. The other is not knowing how to apply abstraction. Both lower the quality of the code. The cure is abstraction: give the shared logic one home, such as a function, a class or a type, and have every caller use it.

## Duplicated process

The principle also covers work that people repeat by hand. A manual step is waste whenever a machine could do it. Testing by hand, building by hand and integrating by hand should all be replaced by automation where that is possible.

## Suspect conditionals

`if` and `switch` statements are a frequent hiding place for duplication, because the same decision gets asked again in many places.

- An application with security rules offers different functions to different roles. The check "is this user in role X?" ends up scattered all over the code.
- An application grows to handle several kinds of data that are similar but not the same. A `switch` on the kind appears at every level of the workflow, each one spelling out how the kinds differ.

Adding a role or a kind then means finding and editing every one of those conditionals. Where possible, refactor them with a well-known design pattern so the decision lives in a single place. For example, give each kind its own class that implements a shared interface. Each class then carries its own behaviour, and the `switch` statements disappear.

## The limit

DRY is about duplicated knowledge, not about every expression that looks alike. Two pieces of code that happen to match today but change for different reasons are not duplicates. See [Fairbairn Threshold](fairbairn-threshold.md) for when a shared name costs more than it saves.

## Other principles that depend on it

- [Once and Only Once](once-and-only-once.md) can be seen as a subset of DRY.
- The [Open-Closed Principle](open-closed-principle.md) depends on DRY being in place.
- The [Single Responsibility Principle](single-responsibility-principle.md) relies on DRY.

DRY was featured in the 2016 Software Craftsmanship Calendar.

Related: [Once and Only Once](once-and-only-once.md), [Open-Closed Principle](open-closed-principle.md), [Single Responsibility Principle](single-responsibility-principle.md), [Separation of Concerns](separation-of-concerns.md), [Fairbairn Threshold](fairbairn-threshold.md)

Source: <https://deviq.com/principles/dont-repeat-yourself/>
