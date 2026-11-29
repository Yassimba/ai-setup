# Parse, Don't Validate

Parse raw input once at the boundary into a type that is valid by construction, instead of checking it every time it is used.

Alexis King named the principle in the 2019 essay "Parse, Don't Validate". Her summary: "Parsing is just validation with a return value — and that return value proves you did the work."

## Validating and parsing

Both look at input and decide whether it is acceptable. They differ in what they hand back.

- **Validating** answers yes or no: it returns a boolean or raises an error. The data stays what it was, for example a plain string. Nothing records that the check happened.
- **Parsing** returns a new value of a stricter type. A value of that type can only be made by the parser, so holding one is proof that the check passed.

Correctness moves from checks spread through the code to the one place where the type is built. After a successful parse nobody checks again, because the type has no way to hold a bad value.

## What goes wrong with validating everywhere

When raw data travels through the system and is checked where it is used:

- **Duplication.** The same rule is written in many places. The copies drift apart and each one can have its own bug.
- **Defensive rechecking.** A function that takes a raw type cannot know whether its caller checked, so it checks again.
- **No help from the type system.** A `str` that was checked as an email address looks exactly like one that was not. You cannot tell which functions received checked data.
- **Forgotten checks.** Nothing forces the check to happen. The longer the path from input to use, the easier it is to skip.

## A parsed type

The constructor is not meant to be called directly. `parse` is the only way in, so every `EmailAddress` in the program is valid. `try_parse` is the same rule for callers who expect bad input and do not want an exception.

```python
from dataclasses import dataclass


@dataclass(frozen=True)
class EmailAddress:
    value: str

    @classmethod
    def parse(cls, raw: str) -> "EmailAddress":
        cleaned = raw.strip().lower() if raw else ""
        if "@" not in cleaned:
            raise ValueError(f"{raw!r} is not an email address")
        return cls(cleaned)

    @classmethod
    def try_parse(cls, raw: str) -> "EmailAddress | None":
        try:
            return cls.parse(raw)
        except ValueError:
            return None
```

A function that asks for an `EmailAddress` says in its signature that it needs a checked address, and it needs no guard of its own:

```python
# Before: takes any string, so it must check.
def send_welcome(email: str) -> None:
    if not email or "@" not in email:
        raise ValueError("invalid email")
    mailer.send(email, "Welcome!")


# After: the type is the proof.
def send_welcome(email: EmailAddress) -> None:
    mailer.send(email.value, "Welcome!")
```

## Parsing states, not only fields

The wider aim is that a value that should not exist cannot be built. That is [Make Illegal States Unrepresentable](make-illegal-states-unrepresentable.md), and this principle is one way to reach it. It works for the state of a whole object as well as for a single field.

Take the rule "an order ships only if it has at least one line and a confirmed payment". With one loose `Order` type, any order can be passed to `ship`, so `ship` has to defend itself:

```python
@dataclass
class Order:
    lines: list[OrderLine]
    payment: Payment | None = None
    status: str = "pending"


def ship(order: Order) -> None:
    if not order.lines or order.payment is None:
        raise ValueError("order cannot ship")
    order.status = "shipped"
```

Parse the order once, at the moment it becomes shippable, into a type that only exists when the rule holds:

```python
@dataclass(frozen=True)
class ShippableOrder:
    lines: tuple[OrderLine, ...]
    payment: Payment

    @classmethod
    def parse(cls, order: Order) -> "ShippableOrder":
        if not order.lines:
            raise ValueError("an order with no lines cannot ship")
        if order.payment is None:
            raise ValueError("an unpaid order cannot ship")
        return cls(tuple(order.lines), order.payment)


def ship(order: ShippableOrder) -> None:
    shipper.dispatch(order)  # nothing left to check
```

## Where to parse

Parse at the boundaries of the system, the places where unstructured data comes in:

- **HTTP requests:** turn JSON or form data into domain types before it reaches a handler.
- **Command line and configuration:** turn raw strings into a typed configuration object at startup.
- **Database reads:** map rows into domain objects that hold their own rules.
- **Incoming events:** turn each event into a checked value type before the domain logic sees it.

Code past the boundary trusts the types it is given and does not check again.

## How it relates to other ideas

- [Make Illegal States Unrepresentable](make-illegal-states-unrepresentable.md): the larger goal this principle serves.
- [Encapsulation](encapsulation.md): the type guards its own validity; outside code does not.
- [Tell, Don't Ask](tell-dont-ask.md): asking a raw value "are you valid?" and then acting on the answer is the validate-everywhere habit this principle replaces.
- [Explicit Dependencies Principle](explicit-dependencies-principle.md): a parameter of a parsed type states the function's assumption in its signature.
- [Fail Fast](fail-fast.md): parsing at the boundary rejects bad data at the earliest point.
- Primitive Obsession (a code smell): using `str`, `int` or `bool` for a domain concept that has its own meaning and rules. It is the root cause that parsing removes.

Steve Smith (Ardalis) has a video walkthrough of the principle with C# examples, titled "Parse Don't Validate".

Related: [Make Illegal States Unrepresentable](make-illegal-states-unrepresentable.md), [Encapsulation](encapsulation.md), [Tell, Don't Ask](tell-dont-ask.md), [Explicit Dependencies Principle](explicit-dependencies-principle.md), [Fail Fast](fail-fast.md)

Source: <https://deviq.com/principles/parse-dont-validate/>
