# Modularity design

The modularity branch of [`blueprint`](../SKILL.md): draw the module boundaries of a new system with the Balanced Coupling model. Read [`balanced-coupling.md`](../../modularity-review/references/balanced-coupling.md) before starting, and ground every boundary in its three dimensions: strength, distance and volatility.

Ask the user one question at a time with `AskUserQuestion`, and only a question whose answer would move a boundary.

## 1. Understand the requirements

The requirements are a file the user names, or the change as the conversation states it.

Restate them, grouped into functional areas. Propose a subdomain for each area, since the subdomain sets its volatility:

| Subdomain | Classification              | Rationale |
| --------- | --------------------------- | --------- |
| {area}    | Core / Supporting / Generic | {why}     |

Then ask about each gap that a coupling decision depends on:

- an area whose classification is ambiguous: propose your reading and ask the user to confirm it
- team ownership, deployment units and shared infrastructure, which set distance
- strategic direction, which shows where change will be highest
- an integration whose strength the requirements leave open

Done when the user approves the restated requirements and the classification.

## 2. Draw the boundaries

Name the modules, their responsibilities and the integrations between them. Assess every integration on all three dimensions, apply the balance rule, and give each unbalanced one a concrete action:

| Integration | Strength | Distance                 | Volatility  | Balanced?           | Action                                      |
| ----------- | -------- | ------------------------ | ----------- | ------------------- | ------------------------------------------- |
| A -> B      | Model    | High (separate services) | High (core) | No — tight coupling | Reduce strength: introduce contract via API |

- Volatility comes from the domain. Code that changes often because it is badly designed has accidental volatility, which the design should remove instead of plan around.
- Distance includes people: the same code structure owned by two teams is further apart than when one team owns it.
- A low-volatility integration may stay unbalanced. Say that it is a pragmatic shortcut.

For each module, state:

- **Responsibilities:** the business capabilities it provides.
- **Encapsulated knowledge:** the concepts, rules and implementation details that only this module knows.
- **Integration contracts:** for each module it integrates with, the direction of the dependency, the strength (contract, model or functional), the knowledge shared, and the interface, events or data structures that define the boundary.
- **Change vectors:** the reasonable future changes that would touch only this module.

Done when the user approves the modules and every row of the table.

## 3. Review the design

Writing the contracts reveals knowledge that the table missed, so assess every integration again from the contracts as written, and look for knowledge shared implicitly. Rate each imbalance:

- **Critical:** high strength, high distance and high volatility.
- **Significant:** unbalanced coupling in a moderately volatile area, or implicit coupling that hides an integration point.
- **Minor:** unbalanced coupling in a low-volatility area, or low cohesion that adds cognitive load without cascading changes.

For each Critical or Significant imbalance, name the knowledge that leaks and propose the change that rebalances it. Once the user approves, change the design and review it again.

Done when no Critical or Significant imbalance remains. Then return to `blueprint`, which presents the design; the Minor imbalances go in its trade-offs with the condition under which to revisit each.

---

Adapted from [vladikk/modularity](https://github.com/vladikk/modularity), copyright (c) 2026 Vlad Khononov, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Changes: moved from a standalone `design` skill into a reference of `blueprint`, shortened, and the design is presented by `blueprint` instead of written to files.
