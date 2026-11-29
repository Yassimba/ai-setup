# Deliver Fast

The faster an idea becomes working software in users' hands, the more value, the earlier the feedback and the less waste.

One of the seven Lean Software Development principles. Mary and Tom Poppendieck have also called it Deliver as Fast as Possible.

## Fast means short cycle time, not haste

Cycle time is the time between the moment work is requested and the moment it is delivered. Delivering fast means making that time shorter. It does not mean longer hours, cut corners or rushing.

In most teams a piece of work spends far more of its cycle time waiting than being worked on. It waits for a review, for a test environment, for a release date. So the large gains come from removing queues and delays, and almost none come from typing faster.

Rushing makes things slower. Two antipatterns describe how: Fast Beats Right, where speed is put ahead of correctness, and the Death March, where a team is pushed through sustained overwork towards a deadline it cannot meet.

## Why speed matters

- **Users get value sooner.** Code that sits in a branch or waits in a release queue earns nothing.
- **Feedback comes sooner.** The sooner software ships, the sooner the team learns from it. See [Amplify Learning](amplify-learning.md).
- **Decisions can wait.** A team that can react quickly can [delay commitment](delay-commitment.md) until it knows more.
- **Less work is in progress.** Half-finished work is the software version of inventory in a warehouse. It is one of the main kinds of waste in [Eliminate Waste](eliminate-waste.md).

## How to deliver fast

- **Work in small batches.** A small change moves through the process faster and carries less risk. Vertical slices, thin pieces of a feature that work end to end, are a way to cut a feature into parts that can each be delivered.
- **Limit work in progress.** Finish one thing before starting the next.
- **Automate the path to production.** Use continuous integration and continuous delivery, so that building, testing and releasing need no manual steps.
- **Reduce handoffs and queues.** Work as a whole team: one group that holds all the skills needed to finish the work.
- **Treat shipping as a feature.** Getting the software released is part of the job. Timeboxing, giving a piece of work a fixed amount of time, keeps scope under control.

## Speed depends on quality

Fast delivery only lasts when the team also [builds quality in](build-in-quality.md). Without automated tests and a clean design, each release is slower and riskier than the one before. The speed gained by skipping them is eaten up by technical debt, the accumulated design problems that slow down every later change.

## How it fits the other Lean principles

- [Build in Quality](build-in-quality.md): without quality the team cannot keep up its pace.
- [Eliminate Waste](eliminate-waste.md): waiting and half-finished work are the biggest obstacles to speed.
- [Optimize the Whole](optimize-the-whole.md): cycle time belongs to the entire path from request to delivery, not to any single step in it.

Related: [Build in Quality](build-in-quality.md), [Eliminate Waste](eliminate-waste.md), [Optimize the Whole](optimize-the-whole.md), [Amplify Learning](amplify-learning.md), [Delay Commitment](delay-commitment.md)

Source: <https://deviq.com/principles/deliver-fast/>
