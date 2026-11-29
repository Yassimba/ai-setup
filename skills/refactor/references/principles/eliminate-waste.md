# Eliminate Waste

Remove everything that does not help deliver working, valuable software to its users.

The first of the seven Lean Software Development principles, described by Mary and Tom Poppendieck in *Lean Software Development: An Agile Toolkit*. They adapted it from the Toyota Production System. Toyota's word for waste is *muda*: anything that uses up resources without adding value as the customer sees it.

Waste cannot be removed before it is noticed, so the first step is learning to see it.

## The seven wastes

Lean manufacturing lists seven wastes. The Poppendiecks found the software equivalent of each.

| In a factory     | In software         | What it looks like                                                           |
| ---------------- | ------------------- | ---------------------------------------------------------------------------- |
| Inventory        | Partially done work | Branches not merged, code not tested, features not deployed, specs not built |
| Overproduction   | Extra features      | Gold plating, feature creep, code written for needs nobody has yet (speculative generality)                          |
| Extra processing | Relearning          | Working out again what was known but never written down or shared            |
| Transportation   | Handoffs            | Work passed along from analyst to developer to tester to operations          |
| Motion           | Task switching      | One developer spread over several projects, or interrupted all day           |
| Waiting          | Delays              | Waiting for an approval, an environment, a code review or an answer          |
| Defects          | Defects             | Bugs found late, rework, production incidents                                |

Three of the terms: feature creep is scope that keeps growing. Speculative generality is flexibility built for a need nobody has yet. Gold plating is polish beyond what anyone asked for.

## How to see waste

Waste is hard to see because it has become "how we do things here". These techniques make it visible.

- **Map the value stream.** Follow one feature from the request to production. Note how long someone was actually working on it and how long it sat waiting. The share of waiting is often shockingly large.
- **Ask who it is for.** Every document, meeting and approval step needs a customer. The customer can be the team itself. If nobody uses the thing, stop producing it.
- **Watch the work in progress.** A large pile of half-finished work means the team starts work faster than it finishes it.

## How to remove waste

- Follow [YAGNI](yagni.md), so features that nobody has asked for yet are not built.
- Keep each piece of work small and merge it often with continuous integration. Half-finished work then has no chance to pile up.
- Cut handoffs by forming a whole team: one group with every skill needed to take a feature all the way to release.
- Limit work in progress, so developers are not switching between tasks all the time.
- Prevent defects instead of finding them later. See [Build in Quality](build-in-quality.md).

## What is not waste

Writing code is not the only useful work. A team also gains from planning, tests, documentation and time to learn, provided it does no more of each than the situation calls for. The aim is to drop the activities that contribute nothing. It is not to strip the process to a bare minimum. Steve Smith's phrase for where the line sits: beyond good enough is waste.

## How it fits the other Lean principles

- [Build in Quality](build-in-quality.md): few wastes cost as much as defects.
- [Deliver Fast](deliver-fast.md): a shorter cycle time leaves less room for half-finished work to build up.
- [Optimize the Whole](optimize-the-whole.md): removing waste in one place can create more of it in another, so look at the whole flow.

Related: [Build in Quality](build-in-quality.md), [Deliver Fast](deliver-fast.md), [Optimize the Whole](optimize-the-whole.md), [YAGNI](yagni.md)

Source: <https://deviq.com/principles/eliminate-waste/>
