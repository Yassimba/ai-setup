# Guard Clause

Check for an invalid condition at the top of a function and leave at once, so the main logic that follows is not wrapped in nested conditions.

## The problem it solves

Code is easy to work with when you can look at a function and see quickly what it does. Small, well-named, focused functions make that possible. The thing that most often spoils it is conditional complexity: `if` and `switch` statements that pile up. Left alone, they turn a short, readable function into a long and intimidating one.

A common shape is the "arrow": check that the first input is fine, then inside that check the second, then inside that do the work. The error handling for each check ends up in an `else` branch far below the check it belongs to.

```python
def subscribe(user, plan, term):
    if user is not None:
        if plan is not None:
            if term == Term.ANNUAL:
                ...  # annual subscription
            elif term == Term.MONTHLY:
                ...  # monthly subscription
            else:
                raise ValueError("term")
        else:
            raise ValueError("plan is required")
    else:
        raise ValueError("user is required")
```

The real work sits three levels deep, and you have to scroll to the bottom to learn what happens when `user` is missing.

## What a guard clause is

A guard clause is a check that exits the function immediately when it fails. The exit is a `return` or a raised exception.

If you are used to writing "if everything is valid, do the work, else handle the error", the change is to turn each condition around. Test for the *bad* case, leave right there, and carry on at the same indentation level. The `else` branches disappear.

```python
def subscribe(user, plan, term):
    if user is None:
        raise ValueError("user is required")
    if plan is None:
        raise ValueError("plan is required")

    if term == Term.ANNUAL:
        ...  # annual subscription
    elif term == Term.MONTHLY:
        ...  # monthly subscription
    else:
        raise ValueError("term")
```

The function is shorter and flatter. Each check sits next to its own error. A reader can skip the guards and know that everything below them runs with valid input.

## Removing the repetition

Across a codebase the same guards appear again and again: "is this missing?" followed by the same kind of exception. That repetition breaks [Don't Repeat Yourself](../principles/dont-repeat-yourself.md). The fix is a small set of helper functions, each of which performs one check and raises when it fails.

```python
def subscribe(user, plan, term):
    guard.against_none(user, "user")
    guard.against_none(plan, "plan")
    guard.against_invalid_term(term, "term")

    if term == Term.ANNUAL:
        ...  # annual subscription
        return
    ...  # monthly subscription
```

The calling function now holds no `if` for validation at all. A failed guard raises, and the exception travels up and out of the function on its own. Because the term has already been checked, the final `else` is gone too: anything that is not annual must be monthly.

The helper set grows as you meet new common cases, such as empty strings, negative numbers or values outside an enumeration. In .NET, the Ardalis.GuardClauses package is a ready-made set of this kind.

## When to hold back

- A helper is only worth its name when it saves more than it costs to look up. A one-off check that is clearer written inline should stay inline. See the [Fairbairn Threshold](../principles/fairbairn-threshold.md).
- Guards that repeat the same validation in many functions suggest the value should be checked once, at the boundary, and carried in a type that cannot be invalid. See [Parse, Don't Validate](../principles/parse-dont-validate.md).

## How it relates to principles

- **[Fail Fast](../principles/fail-fast.md).** A guard reports a bad input at the first possible moment, before any work is done with it.
- **[Keep It Simple](../principles/keep-it-simple.md).** Less nesting means fewer paths to hold in your head.
- **[Don't Repeat Yourself](../principles/dont-repeat-yourself.md).** Shared guard helpers put each check in one place.

Related: [Null Object](null-object.md), [Fail Fast](../principles/fail-fast.md), [Keep It Simple](../principles/keep-it-simple.md), [Don't Repeat Yourself](../principles/dont-repeat-yourself.md), [Parse, Don't Validate](../principles/parse-dont-validate.md), [Fairbairn Threshold](../principles/fairbairn-threshold.md)

Source: <https://deviq.com/design-patterns/guard-clause/>
