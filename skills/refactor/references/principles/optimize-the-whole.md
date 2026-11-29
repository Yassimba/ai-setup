# Optimize the Whole

Judge an improvement by its effect on the whole system, from customer need to working software, not on one team, role or step.

One of the seven Lean Software Development principles of Mary and Tom Poppendieck. Their first book called it See the Whole. The "whole" is the value stream: every step between the moment a customer need is identified and the moment working software meets it.

## Why local optimisation fails

When each part of an organisation improves its own numbers, the whole often gets worse:

- A development team is measured on features completed. It finishes more than the testing team can take in, and the work piles up.
- An operations team is measured on uptime. Every deployment is a risk to that number, so the team resists deploying at all.

Each group does well by its own standard. Meanwhile value reaches customers more slowly.

Systems thinking explains this. The slowest step of a system is its constraint, also called the bottleneck. The system as a whole can go no faster than that step. Making any other step faster gains nothing. It may even add harm, because more half-finished work queues up in front of the bottleneck. Amdahl's Law says the same about computing: speeding up one part of a workload helps only as far as that part matters to the total.

## Measure the whole

A local measure invites local optimisation. Goodhart's Law adds a warning: once a measure becomes a target, it stops being a good measure, because people work on the number and not on what it stood for. Lean therefore measures at a higher level:

- **Cycle time.** How long a request takes to become working software in production.
- **Business outcomes.** Did shipping the software pay off for the organisation?
- **Customer satisfaction.** Are the users better off than before?

The Poppendiecks advise measuring one level up. Do not hold each team accountable for its own piece. Make all the teams answer together for what the complete value stream delivers.

## In practice

- Map the value stream from end to end. Find the constraint before you optimise anything.
- Organise teams around delivering value, not around specialties. A cross-functional team that has every skill needed to deliver (the Whole Team practice) is one form. Conway's Law says software takes the shape of the organisation that builds it, so the team structure will show up in the design.
- Prefer vertical slices. A vertical slice is a small piece of work that passes through every layer and delivers value on its own. Prefer it to a component that is "done" in isolation.
- When something goes wrong, look at the system before the individual. Most problems come from the process people work in. See [Respect People](respect-people.md).

## How it relates to the other Lean principles

- **[Eliminate Waste](eliminate-waste.md).** Optimising one step often only moves the waste to another step.
- **[Deliver Fast](deliver-fast.md).** Cycle time is the clearest measure of how the whole system performs.
- **[Respect People](respect-people.md).** Systems, not individuals, produce most outcomes.

Related: [Eliminate Waste](eliminate-waste.md), [Deliver Fast](deliver-fast.md), [Respect People](respect-people.md)

Source: <https://deviq.com/principles/optimize-the-whole/>
