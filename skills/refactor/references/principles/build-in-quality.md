# Build in Quality

Build quality into the product as it is made instead of inspecting for it at the end.

One of the seven Lean Software Development principles. The first book by Mary and Tom Poppendieck calls it Build Integrity In. The core claim: preventing a defect is always faster and cheaper than finding it afterwards.

## Why inspection does not create quality

In a waterfall process, the work moves through fixed phases and testing is a phase that starts when development is called done. A defect found there takes a long route:

1. It is sent back to a developer who is already busy with something else.
2. That developer has to work out again what the code was meant to do.
3. The fix is made and the whole thing is tested once more.

Meanwhile the defect has aged. The longer it exists, the more other code is written on top of it, and the more it costs to remove.

Lean takes the answer from Toyota, where it is called *jidoka*: when a problem is detected, stop the production line and fix it right away. For a software team this means a broken build or a failing test is the most urgent thing on the board. It is not put on a list for later.

## Practices that build quality in

Many practices from agile development and extreme programming exist for exactly this purpose.

- **Test-driven development.** The expected behaviour is written down as a test before the code. The code is checked from the first moment it exists.
- **Continuous integration.** Every change is merged and verified often, so a clash between two changes shows up within minutes.
- **Automated tests.** A fast and repeatable safety net. With it, changing code is safe.
- **Pair programming and code review.** A second person spots problems while the author still remembers every detail.
- **Refactoring.** Regularly improving the structure keeps the design clean, so quality does not wear away over time.
- **[Fail Fast](fail-fast.md).** A problem is reported as close as possible to where it was caused.

## Two kinds of integrity

The Poppendiecks split quality into two parts.

- **Perceived integrity** is what the user experiences. The product feels like one coherent thing, behaves as expected, is easy to use and solves the user's problem well.
- **Conceptual integrity** is what the developer experiences. The internal concepts fit together as one cohesive whole. The architecture is consistent, so changing and growing the system stays cheap.

A team that owns quality together, every day, reaches both kinds of integrity more easily than one that hands quality to a different group once the building is done.

## Quality and speed

Skipping tests or cutting corners looks like a way to go faster. For a short while it is. Then the technical debt, the accumulated design problems, slows down every later change. A team that builds quality in can [deliver fast](deliver-fast.md) for a plain reason: it does not spend this week repairing what it shipped last week.

## How it fits the other Lean principles

- [Eliminate Waste](eliminate-waste.md): defects and the rework they cause are among the most expensive wastes.
- [Deliver Fast](deliver-fast.md): speed only lasts when quality is high.
- [Amplify Learning](amplify-learning.md): quick feedback from tests is a way of learning.

Related: [Eliminate Waste](eliminate-waste.md), [Deliver Fast](deliver-fast.md), [Amplify Learning](amplify-learning.md), [Fail Fast](fail-fast.md)

Source: <https://deviq.com/principles/build-in-quality/>
