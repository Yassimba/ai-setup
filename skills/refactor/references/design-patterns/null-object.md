# Null Object

Return a real object that stands for "nothing here" and behaves in a safe, neutral way, so callers do not have to check for null.

## Origin

The pattern was first written up in 1995 in the book *Pattern Languages of Program Design*, edited by James Coplien.

## The problem

A call-centre application looks a customer up by phone number. When no customer has that number, the lookup returns null. The screen that follows wants to show the order count and the total spent, so it must test for null before each read: "if there is a customer, use the count, otherwise use zero".

Those tests have three drawbacks:

- They are noisy, more so when written as full `if` blocks.
- They repeat. The same "otherwise zero" decision appears wherever a customer is used.
- They are easy to forget. One missed check is a null reference error at run time.

Null spreads this way through a codebase because it breaks the [Liskov Substitution Principle](../principles/liskov-substitution-principle.md). A variable of type customer should be usable as a customer. Null is accepted where a customer is expected but supports none of a customer's operations, so every caller must treat it as a special case.

## How it works

1. Decide what should happen when the thing is missing. For the call centre: zero orders, zero spent.
2. Build that behaviour into an actual instance of the type.
3. Make that instance the one well-known value for "missing", and return it wherever null would have been returned.

There are two common ways to create the instance:

| Variant | How | Note |
| --- | --- | --- |
| Shared constant | The type exposes one fixed instance, for example `Customer.NOT_FOUND`, filled with neutral values. | Callers can still ask "is this the not-found customer?" when they truly need to. |
| Subclass | A `NullCustomer` type inherits from customer and sets or overrides everything to the neutral behaviour. | Use when the neutral behaviour is more than default field values. The lookup returns a new instance of it. |

A sketch of the shared-constant variant:

```python
class Customer:
    def __init__(self, order_count=0, total_spent=0):
        self.order_count = order_count
        self.total_spent = total_spent

Customer.NOT_FOUND = Customer()


def find_by_phone(customers, phone):
    return next((c for c in customers if c.phone == phone), Customer.NOT_FOUND)
```

## What changes for callers

The screen reads `customer.order_count` and `customer.total_spent` directly. The helper variables that only existed to hold "value or zero" disappear along with their checks. The decision about what "no customer" means is made once, inside the type, so the duplicated checks across the codebase go too.

## When not to use it

- **The absence must be handled.** If a missing customer should stop the operation, show an error or trigger a different flow, a quiet neutral object hides the problem. Prefer an explicit result, an optional type or an exception: see [Fail Fast](../principles/fail-fast.md).
- **No neutral behaviour exists.** There is no sensible "do nothing" price or bank account.
- **Writes.** A null object that silently accepts changes and discards them will surprise people, which goes against the [Principle of Least Astonishment](../principles/principle-of-least-astonishment.md).

Related: [Guard Clause](guard-clause.md), [Strategy](strategy.md), [Liskov Substitution Principle](../principles/liskov-substitution-principle.md), [Don't Repeat Yourself](../principles/dont-repeat-yourself.md), [Fail Fast](../principles/fail-fast.md)

Source: <https://deviq.com/design-patterns/null-object-pattern/>
