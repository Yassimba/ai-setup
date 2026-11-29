# Encapsulation

An object manages its own state and behaviour, so its collaborators need not know how it works inside.

State is the data an object holds. Behaviour is what it does with that data. A collaborator is any other code that uses the object. Encapsulation means the object alone decides how its state changes, and everyone else goes through a small public interface.

Object-oriented languages have visibility controls for this: `private` and `public` in Java or C#, a leading underscore by convention in Python. Use them to draw a clear line between what callers may use and what is internal.

## What goes wrong without it

When state is open to everyone, the rules about that state end up outside the object, repeated wherever the state is touched. That causes several other problems:

- The same check is written in many places, which breaks [Don't Repeat Yourself](dont-repeat-yourself.md).
- Callers read the object's data and decide for it, which breaks [Tell, Don't Ask](tell-dont-ask.md).
- Callers steer the object with status flags instead of letting a proper type carry the behaviour (the Flags Over Objects antipattern).

## Keep the object valid

An object should never be in a state that makes no sense, so it must control every change to its state. Take a product with a volume in litres. A volume below zero is meaningless. The design can be improved in four steps.

**Step 1: an open attribute.** Any code anywhere can store a negative volume.

```python
class Product:
    def __init__(self, volume: float):
        self.volume = volume

product.volume = -3   # accepted
```

**Step 2: a pass-through property.** In languages with properties, many developers wrap the field in a getter and setter that do nothing else. It looks more disciplined, but the value is exactly as unprotected as before.

```python
class Product:
    @property
    def volume(self) -> float:
        return self._volume

    @volume.setter
    def volume(self, value: float) -> None:
        self._volume = value   # still accepts -3
```

**Step 3: a guarded setter.** The value lives in a private field and the setter refuses bad input. Now the rule holds.

```python
    @volume.setter
    def volume(self, value: float) -> None:
        if value < 0:
            raise ValueError("volume must not be negative")
        self._volume = value
```

**Step 4: a type for the concept.** Step 3 works, but the rule sits in the wrong place. A volume is never negative, for products or for anything else, so `Product` should not be the one that knows this. Storing a concept with its own rules as a bare number is the Primitive Obsession code smell. Give volume its own small type, a value object: an object defined only by its values, with no identity of its own. It checks its own limits and can carry related details such as the unit.

```python
class Volume:
    def __init__(self, amount: float, unit: str):
        if amount < 0:
            raise ValueError("volume must not be negative")
        self._amount = amount
        self._unit = unit

    @classmethod
    def litres(cls, amount: float) -> "Volume":
        return cls(amount, "L")

    # one factory per unit, plus methods that convert between units

    @property
    def amount(self) -> float:
        return self._amount

    @property
    def unit(self) -> str:
        return self._unit
```

`Volume` has no setters, so an invalid one cannot exist. `Product` no longer checks anything about volume and gets simpler.

`Product` should still not hand out its own state for anyone to replace. It will usually want to react when its volume changes, for example to recalculate a shipping cost, and it can only do that if the change goes through one of its own methods.

## The two most common violations

- **Plain getters and setters on every field.** They expose the state with extra steps.
- **Exposed collections.** Returning the internal list lets callers add and remove items behind the object's back, even when the property itself has no setter.

Related: [Tell, Don't Ask](tell-dont-ask.md), [Don't Repeat Yourself](dont-repeat-yourself.md), [Make Illegal States Unrepresentable](make-illegal-states-unrepresentable.md), [Parse, Don't Validate](parse-dont-validate.md)

Source: <https://deviq.com/principles/encapsulation/>
