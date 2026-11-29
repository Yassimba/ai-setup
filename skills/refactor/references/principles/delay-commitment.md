# Delay Commitment

Make a hard-to-reverse decision at the last responsible moment: the point where not deciding would remove an important option.

One of the seven Lean Software Development principles. The first book by Mary and Tom Poppendieck calls it Decide as Late as Possible. It applies to decisions that are difficult or costly to undo, not to every decision.

## The last responsible moment

The earlier a decision is made, the less the team knows. Over the life of a project the requirements shift, users discover what they really need, and technical limits only show up once parts of the system exist. Choosing a database, a framework or a detailed design on day one is a bet placed with the least information. If the bet is wrong, undoing it is expensive.

Do not confuse the last responsible moment with the latest moment you could decide. Deciding too late fails in its own way: the option is gone, or the choice is made by default because nobody made it. The rule is to keep an option open for as long as that costs less than closing it, and then to decide on purpose.

| Timing                      | What the team has                         | What goes wrong               |
| --------------------------- | ----------------------------------------- | ----------------------------- |
| Too early                   | Little information                        | High risk of rework           |
| The last responsible moment | Enough information, options still open    | Nothing: this is the target   |
| Too late                    | Options already lost                      | The decision happens by default |

Example: a team does not know yet whether it needs a relational or a document database. It writes the domain code against a storage interface and uses a simple in-memory implementation for now. The real choice is made when the first feature needs persistent data in production. By then the team knows the shape of the data and the queries it runs.

## It is not procrastination

- **The waiting time is working time.** While a decision is open, the team actively learns about it: it builds spikes (quick throwaway attempts), compares alternatives and gathers feedback. See [Amplify Learning](amplify-learning.md).
- **Reversible decisions are made fast.** If a choice is cheap to change, there is nothing to gain by postponing it.
- **When the moment comes, decide.** Still not deciding at that point is analysis paralysis, and this principle does not excuse it.

## Keeping options open

A decision can only be postponed in a system that tolerates change. These help:

- [Dependency Inversion](dependency-inversion-principle.md) and [Persistence Ignorance](persistence-ignorance.md) let the team put off infrastructure choices, such as which database to use, until they are needed.
- [Architectural Agility](architectural-agility.md) keeps the architecture able to change as understanding grows.
- [YAGNI](yagni.md) stops the team from committing to features and abstractions before there is a need for them.
- [Separation of Concerns](separation-of-concerns.md) limits how much of the system is affected when a decision has to change later.

Big Design Up Front, fixing the whole design before building anything, is the antipattern this principle most directly opposes.

## How it fits the other Lean principles

- [Amplify Learning](amplify-learning.md): the time gained by waiting is meant to be spent on learning.
- [Deliver Fast](deliver-fast.md): fast delivery leaves room to postpone a decision, because acting on it takes little time.
- [Eliminate Waste](eliminate-waste.md): work built on a decision made too soon often has to be thrown away.

Related: [Amplify Learning](amplify-learning.md), [Deliver Fast](deliver-fast.md), [Eliminate Waste](eliminate-waste.md)

Source: <https://deviq.com/principles/delay-commitment/>
