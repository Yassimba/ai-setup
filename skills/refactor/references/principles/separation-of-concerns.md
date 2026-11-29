# Separation of Concerns

Do not put different concerns in the same place in the design or code.

A concern is one thing the software has to take care of: deciding a business rule, drawing a screen, storing data. Separation of Concerns (SoC) is a core idea of both software development and architecture. Each concern gets its own place, so it can be understood and changed without touching the others.

## In code

At the level of classes, SoC is a close relative of the [Single Responsibility Principle](single-responsibility-principle.md).

Example: an application marks some items as noteworthy and displays them in a way that stands out. Two concerns are involved. Deciding which items are noteworthy is business logic. Making them stand out is formatting. If one piece of code does both, the concerns are mixed.

Separate them like this. The rule lives in one place, next to the rest of the business logic. It shows its answer as a simple property, such as `is_noteworthy`. The user interface code reads that property and only does the formatting. The design is now easier to maintain and less tightly coupled. It is also less likely to break [Don't Repeat Yourself](dont-repeat-yourself.md), because a second screen reuses the property and does not copy the rule.

## In architecture

Layered applications are built on this principle. Each layer owns one concern.

- A traditional N-tier application has layers for data access, business logic and user interface.
- A more modern design has a core domain model, separate infrastructure modules, and one or more front-end services or user interfaces.
- Web pages keep structure, behaviour and presentation apart, more or less strictly, in HTML, JavaScript and CSS.
- The networking model behind the Internet is a stack of layers. Each layer has its own concerns and responsibilities. It shows how well the principle works at a low level.

## By feature

Layers are not the only way to cut. Concerns can also be separated along feature sets. An application can be written so that functions are added or removed as modules. Many commercial products do this to sell different editions with different features, or to let third parties write plug-ins.

## How it connects

- **Don't Repeat Yourself.** SoC tends to follow from it. Removing repetition forces you to build an abstraction that holds each repeated concept in one place. If those abstractions are grouped and organised logically, the concerns end up separated.
- **Clean Architecture.** SoC is one of its guiding principles. It draws a firm line between the business logic and the technical decisions.
- **Common Architectural Vision.** A practice in which the team shares one picture of the architecture, including where each concern belongs.

Edsger W. Dijkstra on the principle: "even if not perfectly possible, is yet the only available technique for effective ordering of one's thoughts, that I know of."

Related: [Single Responsibility Principle](single-responsibility-principle.md), [Don't Repeat Yourself](dont-repeat-yourself.md), [Integration Operation Segregation Principle](integration-operation-segregation-principle.md), [Persistence Ignorance](persistence-ignorance.md)

Source: <https://deviq.com/principles/separation-of-concerns/>
