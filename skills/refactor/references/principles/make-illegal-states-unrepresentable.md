# Make Illegal States Unrepresentable

Model the domain so that invalid states cannot be expressed in code.

An illegal state is a combination of values that the code can hold but that means nothing, or does harm, in the domain. The usual defences are runtime checks, validation methods and documentation. This principle replaces them with the type system. If the compiler or type checker rejects the invalid combination, it cannot happen at runtime.

The phrase is usually credited to Yaron Minsky, who used it about OCaml's type system. The idea works in any language with expressive types, including C#, F#, TypeScript, Kotlin and typed Python.

## The problem

Primitive and loosely typed fields accept more than the domain allows. Take a discount on an order. It is either a percentage or a fixed amount, never both and never neither:

```python
@dataclass
class Discount:
    percent: int | None
    fixed_amount: Decimal | None
```

Two optional fields give four combinations. Only two are valid. "Both empty" and "both filled" are illegal, and every function that receives a `Discount` has to guard against them.

## The fix: put the rule in the type

Redesign the type so that only the valid cases exist:

```python
@dataclass(frozen=True)
class PercentOff:
    percent: int

@dataclass(frozen=True)
class AmountOff:
    amount: Decimal

Discount = PercentOff | AmountOff
```

A `Discount` is now one of two things and nothing else. The two illegal combinations have no representation. A function that takes a `Discount` validates nothing. It handles the two cases.

## Unions and pattern matching

A type that is "exactly one of these alternatives" is called a discriminated union or sum type. F# has it built in. C# approximates it with class hierarchies or records and a `switch` expression that matches on the type. Python uses a union of classes with `match`:

```python
def apply(discount: Discount, price: Decimal) -> Decimal:
    match discount:
        case PercentOff(percent):
            return price * (100 - percent) / 100
        case AmountOff(amount):
            return max(price - amount, Decimal(0))
        case _:
            assert_never(discount)
```

The checker requires every case to be handled. No default branch quietly absorbs a case that someone adds later: the new case fails the check until the function handles it.

## Lifecycles and transitions

The principle also covers objects that move through states. An illegal transition should be impossible to write, not only documented as forbidden.

```python
@dataclass
class Invoice:
    status: str = "draft"            # any string, at any time
    paid_at: datetime | None = None
    payment_reference: str | None = None
```

A payment date and a payment reference belong only to a paid invoice. Nothing here stops a draft from carrying them, or a paid invoice from lacking them. Give each state its own type:

```python
@dataclass(frozen=True)
class Draft: ...

@dataclass(frozen=True)
class Paid:
    paid_at: datetime
    payment_reference: str

@dataclass(frozen=True)
class Void:
    reason: str

InvoiceStatus = Draft | Paid | Void
```

`Paid` cannot be built without a date and a reference, because the constructor requires them. `Draft` cannot hold them, because it has no such fields. The checker enforces both rules.

## Single fields

The same idea applies to one field. A plain `str` can hold any text. An `EmailAddress` type can only be created from a valid address. Such a type is a value object.

```python
customer_email: str            # accepts anything
customer_email: EmailAddress   # accepts only a valid address
```

This is the basis of [Parse, Don't Validate](parse-dont-validate.md): convert raw input at the boundary into a type that cannot hold an invalid value. Code further in then needs no checks.

## Benefits

- **Fewer runtime errors.** A state that cannot be represented cannot cause a bug.
- **Less defensive code.** A function that receives well-typed values has no impossible input to guard against.
- **Self-documenting.** The type shows which combinations are legal. No comment or document is needed to find out.
- **Help from the checker.** Exhaustive matching confirms that every valid case is handled.
- **Easier refactoring.** What counts as valid is defined once, in the type. When the model changes, every place that assumed the old shape fails the check, in place of failing silently at runtime.

## How it relates to other principles

- **[Parse, Don't Validate](parse-dont-validate.md).** The guarantees of this principle have to be created somewhere, and parsing untyped input at the edge is the usual place.
- **[Encapsulation](encapsulation.md).** Private constructors and controlled factory methods stop code outside the class from building an invalid value.
- **[Tell, Don't Ask](tell-dont-ask.md).** When no illegal state exists, callers have no flag or property to query to find out whether an object is usable.
- **Primitive obsession.** This code smell is the use of `str`, `int` or `bool` for domain concepts that have constraints. It is the problem this principle answers directly.
- **[Fail Fast](fail-fast.md).** A type that cannot be created in an invalid state fails at construction, not at some unpredictable later point.

Related: [Parse, Don't Validate](parse-dont-validate.md), [Encapsulation](encapsulation.md), [Tell, Don't Ask](tell-dont-ask.md), [Fail Fast](fail-fast.md)

Source: <https://deviq.com/principles/make-illegal-states-unrepresentable/>
