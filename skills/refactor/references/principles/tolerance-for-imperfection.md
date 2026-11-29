# Tolerance for Imperfection

No architecture is perfect; balance the competing concerns and accept the trade-offs.

An architecture has to serve goals that pull against each other, such as speed and cost, or flexibility and simplicity. Improving one usually costs another. The architect's job is therefore not to find the flawless design. It is to decide what matters most for this system, serve that well, and accept flaws elsewhere.

Two sayings sum it up. "Perfect is the enemy of good", attributed to Voltaire. And the first law of software architecture: "Everything is a tradeoff."

## Key ideas

- **Balance competing concerns.** Every approach has benefits and drawbacks. Weigh them against the requirements, constraints and context of this project, not in general.
- **Make trade-offs.** A system that meets its requirements within its constraints is a result of compromises. Make them on purpose.
- **Prioritise.** Put the effort into the most critical parts of the system and accept that the rest will have imperfections. Chasing the perfect architecture often ends in Analysis Paralysis, the antipattern where a team keeps analysing and never decides.

Example: a team picks one relational database for everything. Search is slower than a dedicated search engine would be. They accept that, because search is a minor feature and one database is far cheaper to run.

Work past "good enough" is waste: it costs effort and delivers nothing the system needs. The book Balancing Agility and Discipline: A Guide for the Perplexed covers how to weigh agility against discipline, which is the same kind of trade-off.

Related: [Architectural Agility](architectural-agility.md), [Delay Commitment](delay-commitment.md), [Eliminate Waste](eliminate-waste.md)

Source: <https://deviq.com/principles/tolerance-for-imperfection/>
