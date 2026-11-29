# Amplify Learning

Software development is discovery, so the team that learns fastest gets the best result.

One of the seven Lean Software Development principles of Mary and Tom Poppendieck. Their later work renames it Create Knowledge.

## Why software is discovery

A factory wants the thousandth unit to be identical to the first. A software team never builds the same thing twice, because a product that already exists does not need to be written again. The work is closer to inventing a recipe than to cooking from one.

Two things cannot be known at the start:

- **What users need.** People find out what they want when they use working software, not when they read a specification.
- **Whether a technical approach works.** The only reliable test is to try it.

A process that assumes both are known up front goes wrong in a predictable way. Big Design Up Front, where the whole design is fixed before any code exists, makes its decisions at the moment the team knows least.

## Shorten the feedback loops

A team learns from feedback: a signal that tells it whether something it did was right. It can only learn as fast as that signal arrives. So the practical form of this principle is to make every loop shorter.

| What the team wants to know               | Practice that answers it                      | How fast the answer comes |
| ----------------------------------------- | --------------------------------------------- | ------------------------- |
| Is the code I just wrote correct?         | Test-driven development                       | Seconds                   |
| Does it fit with my teammates' work?      | Continuous integration                        | Minutes                   |
| Am I solving this the right way?          | Pair programming, code review                 | Minutes to hours          |
| Is the feature what users asked for?      | Short iterations, demos, vertical slices      | Days to weeks             |
| Is the product worth anything to them?    | Frequent releases, experiments, usage metrics | Weeks                     |

A vertical slice is a thin piece of a feature that works end to end, from interface to storage, so a user can react to it.

## Ways to learn faster

- **Iterate.** Ship a small piece of working software, collect reactions, then ship the next piece.
- **Experiment.** When the team is unsure, it builds a spike (a quick throwaway attempt) or a prototype of each option and compares them. That settles the question faster than arguing about it.
- **Synchronize often.** Merge everyone's work frequently. Two changes that conflict are cheap to reconcile after a day and expensive after a month.
- **Capture knowledge.** Write down each decision together with the reason for it. A team that has to work out the same answer twice has paid for it twice. Relearning is one of the seven wastes in [Eliminate Waste](eliminate-waste.md).
- **Reflect.** Hold retrospectives regularly, and change something because of them. A retrospective without a follow-up teaches nothing.

## How it fits the other Lean principles

- [Delay Commitment](delay-commitment.md): postponing a decision buys time to learn which answer is right.
- [Deliver Fast](deliver-fast.md): the shorter the delivery cycle, the more often feedback arrives.
- [Build in Quality](build-in-quality.md): automated tests give fast feedback on every change.

Related: [Delay Commitment](delay-commitment.md), [Deliver Fast](deliver-fast.md), [Build in Quality](build-in-quality.md), [Eliminate Waste](eliminate-waste.md)

Source: <https://deviq.com/principles/amplify-learning/>
