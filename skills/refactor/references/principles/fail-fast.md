# Fail Fast

If something is going to fail, detect it as early as possible.

## The problem

Bad input is one of the most common causes of trouble, whether it enters the system from outside or is passed to a single method. If nobody checks it at the door, it travels on. Two things can then happen:

- **It gets saved.** The database now holds corrupt or invalid data. The damage shows up much later, far from the cause, and is hard to trace and repair.
- **It hangs the system.** The system gets stuck on work it can never finish. It eats resources and may lock other users out.

## The principle

Check early and stop at once when something is wrong. This shortens the feedback loop: the time between the mistake and the moment someone hears about it. The sooner the user or the calling system learns that its input cannot be processed, the better. The system also stays responsive, because it wastes nothing on a request that was going to end in an error anyway.

Two common ways to do it:

- **Defensive programming:** code does not trust what it receives and checks it before use.
- **Guard clauses:** the checks sit at the top of a function and leave immediately on bad input, before any real work starts.

```python
def transfer(amount: Decimal, source: Account, target: Account) -> None:
    if amount <= 0:
        raise ValueError("amount must be positive")
    if source is target:
        raise ValueError("source and target must differ")
    ...  # the real work starts only with valid input
```

Without the guards, a negative amount could be booked and found weeks later in a report.

Failing fast means detecting the problem early and reporting it clearly. It does not mean hiding the problem or carrying on with a guessed default value.

## Beyond code

The same idea applies to products and marketing. Do not put a large budget into a product or campaign that may be doomed. Run a small, quick experiment first to learn whether the idea has merit, and commit the full resources only after that.

Related: [Parse, Don't Validate](parse-dont-validate.md), [Make Illegal States Unrepresentable](make-illegal-states-unrepresentable.md), [Build in Quality](build-in-quality.md), [Amplify Learning](amplify-learning.md)

Source: <https://deviq.com/principles/fail-fast/>
