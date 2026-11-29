# Stable Dependencies Principle

Dependencies between packages point in the direction of stability: a package depends only on packages more stable than itself.

A stable package is one that rarely changes. An unstable package changes often.

The rule follows from what a change costs. When a package changes, every package that depends on it has to be checked again to confirm it still behaves as expected. An unstable package with many dependents therefore causes that work often, and across a wide area. The more packages lean on it, the bigger the disruption each time it changes. A package with many dependents should be one that seldom changes, and a package that changes often should have few dependents.

Example: a `billing` package that changes every sprint may depend on a `money` package that has not changed in a year. The reverse, `money` depending on `billing`, would push every billing change into everything that uses `money`.

An anonymous saying makes the same point about stability: writing software that fully meets its specification is like walking on water, easy when it is frozen and close to impossible when it is fluid.

Related: [Dependency Inversion Principle](dependency-inversion-principle.md)

Source: <https://deviq.com/principles/stable-dependencies/>
