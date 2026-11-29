# Rules Engine

Keep each business rule as a separate object and let one engine apply the whole set to an input, so rules can be added, changed or removed without editing the code that uses them.

DevIQ files it under the behavioural patterns.

## The three parts

- **Rule.** One condition, and optionally the value it produces. "Books in the Technology category get 25% off" is a rule. A rule usually offers two operations: "does this apply to the input?" and "evaluate". All rules share one interface.
- **Rules engine.** Holds the collection of rules and applies it to an input. The engine decides how: which rules run, in what order, and how their results are combined.
- **Input.** The thing the rules are applied to, often called the context: an email message, a shopping cart, the state of a system.

```mermaid
flowchart LR
    I[Input] --> E[Rules engine]
    R1[Rule] --> E
    R2[Rule] --> E
    R3[Rule] --> E
    E --> O[Result]
```

## Two everyday examples

**Mail filters.** A mail client that lets you say "put messages from my cousin in the Family folder" almost certainly runs a rules engine. A message arrives in the inbox, the engine checks it against your filters, one filter matches the sender, and the message moves to Family.

**Shop discounts.** A web shop gives 25% off one product category, has single items on sale, and ships free above a certain order value. Each of those is a rule. The engine knows which rule takes priority and how to turn them into the cart total.

## A case that fits

A bookshop has these promotions:

- Every book in the Technology category is 25% off.
- Every book from Publisher A is 20% off.
- Books released this month are 15% off.
- A newsletter subscriber may have a personal loyalty discount, for example 30%.
- A cart with the code FREESHIP ships for free.

You can write this as a stack of `if` statements, and for a short stable list that is a fair choice. The stack hurts once promotions change every week, overlap, or need priorities. Then every change edits the same long function. That is the point where a rules engine earns its place.

```python
class PublisherDiscount:
    def __init__(self, publisher, percent):
        self.publisher, self.percent = publisher, percent

    def matches(self, book):
        return book.publisher == self.publisher

    def discount(self, book):
        return self.percent


class BestDiscountEngine:
    def __init__(self, rules):
        self.rules = rules

    def discount_for(self, book):          # the policy "highest discount wins" lives here
        return max((r.discount(book) for r in self.rules if r.matches(book)), default=0)
```

## Refactoring towards it

1. Extract each `if` condition into its own method.
2. Turn each method into a rule object.
3. Write the engine that evaluates the rules.
4. Replace the `if` stack with one call to the engine.

## Guidance

For rules:

- One rule, one job. See the [Single Responsibility Principle](../principles/single-responsibility-principle.md).
- Keep each rule small and plain. [Keep It Simple](../principles/keep-it-simple.md) is how you hold to the first point.
- Rules do not rank themselves. Ordering, filtering and combining them is the engine's work, and so is the logic that decides priority.

For the engine:

- Take the collection of rules as a constructor argument.
- Apply the rules to an input that is passed in.
- Order, filter and combine the rules the way the business logic requires. Common policies are "first match wins", "all matches add up" and "best match wins".
- Offer methods to replace a rule or a whole rule set.

## Benefits

- **Easier maintenance.** Adding, changing or removing a rule leaves the core application code alone.
- **Flexibility.** When rules are stored as data or configuration, the business can adjust them without a full redeployment of the application.
- **Reuse.** One rule can serve several applications or domains.
- **Separation of concerns.** Business logic sits apart from application code, which makes both easier to read. See [Separation of Concerns](../principles/separation-of-concerns.md).
- **One place to look.** All rules are managed together, which gives control and an overview of the business logic.

## Costs

The pattern adds an interface, a class for each rule and an engine. For three fixed conditions, an `if` chain is shorter and clearer. The behaviour of the whole is also spread out: to know the price of a book you must know every rule and the engine's combining policy.

## Two common questions

**Does a rule that returns extra information break the [Open-Closed Principle](../principles/open-closed-principle.md)?** The question came from someone who mixed "first match" with aggregation. Probably not. If the engine grows complicated as a result, introduce types for the different kinds of rule or result and let each type carry its own behaviour (the refactoring called Replace Conditional with Polymorphism).

**With ordered rules, is it wrong to pass context from one rule to the next and change it on the way?** It is not wrong. [Chain of Responsibility](chain-of-responsibility.md) may fit that situation better.

## Related patterns

- [Specification](specification.md): keeps query and matching logic apart from the rest of the application. A rule's condition can be a specification.
- [Chain of Responsibility](chain-of-responsibility.md): puts rules in a sequence for processing.
- [Strategy](strategy.md): wraps the different ways of executing rules.
- [Command](command.md): wraps what a rule does as a separate command, which helps testing and keeps condition and action apart.
- [Interpreter](interpreter.md): models rule expressions that can be combined as a syntax tree, evaluated against a context.
- [Mediator](mediator.md): coordinates between the engine and the components it depends on.
- [Observer](observer.md): tells interested parties when a rule fires or is applied.

Related: [Specification](specification.md), [Chain of Responsibility](chain-of-responsibility.md), [Strategy](strategy.md), [Command](command.md), [Interpreter](interpreter.md), [Mediator](mediator.md), [Observer](observer.md), [Single Responsibility Principle](../principles/single-responsibility-principle.md), [Keep It Simple](../principles/keep-it-simple.md), [Open-Closed Principle](../principles/open-closed-principle.md)

Source: <https://deviq.com/design-patterns/rules-engine-pattern/>
