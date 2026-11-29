# Principles

Software design principles, summarised from the [DevIQ principles catalogue](https://deviq.com/principles/). Each file states the principle, describes it, and links to the DevIQ page it summarises.

Read this index, then only the files for the principles a finding touches.

## Code design

| Principle | Statement |
| --- | --- |
| [Boy Scout Rule](boy-scout-rule.md) | Leave the code better than you found it. |
| [Don't Repeat Yourself (DRY)](dont-repeat-yourself.md) | Remove duplicated logic with abstraction, and duplicated process with automation. |
| [Encapsulation](encapsulation.md) | An object manages its own state and behaviour, so its collaborators need not know how it works inside. |
| [Explicit Dependencies Principle](explicit-dependencies-principle.md) | Methods and classes explicitly require every collaborator they need to work, usually as constructor or method parameters. |
| [Fail Fast](fail-fast.md) | If something is going to fail, detect it as early as possible. |
| [Fairbairn Threshold](fairbairn-threshold.md) | A name is not worth having when looking it up or keeping track of it costs more than rederiving or inlining its definition. |
| [Hollywood Principle](hollywood-principle.md) | Don't call us, we'll call you. |
| [Integration Operation Segregation Principle (IOSP)](integration-operation-segregation-principle.md) | A function either integrates other functions or operates with logic of its own. It never does both. |
| [Inversion of Control (IoC)](inversion-of-control.md) | The framework controls the flow of the application; the application does not. |
| [Keep It Simple (KISS)](keep-it-simple.md) | Keep things as simple as possible for as long as possible. |
| [Make Illegal States Unrepresentable](make-illegal-states-unrepresentable.md) | Model the domain so that invalid states cannot be expressed in code. |
| [Once and Only Once](once-and-only-once.md) | Each behaviour in an application is defined once and only once. |
| [Parse, Don't Validate](parse-dont-validate.md) | Parse raw input once at the boundary into a type that is valid by construction, instead of checking it every time it is used. |
| [Persistence Ignorance](persistence-ignorance.md) | Classes that model the business domain are not affected by how they are persisted. |
| [Principle of Least Astonishment](principle-of-least-astonishment.md) | Design software so that it behaves the way its users and developers expect. |
| [Progressive Disclosure](progressive-disclosure.md) | Reveal complexity gradually, as it is needed, instead of all at once. |
| [Separation of Concerns](separation-of-concerns.md) | Do not put different concerns in the same place in the design or code. |
| [Tell, Don't Ask](tell-dont-ask.md) | Tell an object to do something; do not query its state and then act on the answer. |
| [YAGNI (You Aren't Gonna Need It)](yagni.md) | Implement something when you actually need it, never when you only foresee needing it. |

## SOLID

| Principle | Statement |
| --- | --- |
| [Dependency Inversion Principle (DIP)](dependency-inversion-principle.md) | High-level modules must not depend on low-level modules; both depend on abstractions. Abstractions must not depend on details; details depend on abstractions. |
| [Interface Segregation Principle (ISP)](interface-segregation.md) | Clients must not be forced to depend on methods they do not use. |
| [Liskov Substitution Principle (LSP)](liskov-substitution-principle.md) | Subtypes must be substitutable for their base types. |
| [Open-Closed Principle (OCP)](open-closed-principle.md) | Software entities (classes, modules, methods) are open for extension and closed for modification. |
| [Single Responsibility Principle (SRP)](single-responsibility-principle.md) | A class should have only one reason to change. |
| [SOLID](solid.md) | Five principles of object-oriented design. |

## Architecture

| Principle | Statement |
| --- | --- |
| [Architectural Agility](architectural-agility.md) | Design the architecture so that it can adapt when requirements, conditions or technology change. |
| [Stable Dependencies Principle](stable-dependencies.md) | Dependencies between packages point in the direction of stability: a package depends only on packages more stable than itself. |
| [Tolerance for Imperfection](tolerance-for-imperfection.md) | No architecture is perfect; balance the competing concerns and accept the trade-offs. |

## Lean software development

| Principle | Statement |
| --- | --- |
| [Amplify Learning](amplify-learning.md) | Software development is discovery, so the team that learns fastest gets the best result. |
| [Build in Quality](build-in-quality.md) | Build quality into the product as it is made instead of inspecting for it at the end. |
| [Delay Commitment](delay-commitment.md) | Make a hard-to-reverse decision at the last responsible moment: the point where not deciding would remove an important option. |
| [Deliver Fast](deliver-fast.md) | The faster an idea becomes working software in users' hands, the more value, the earlier the feedback and the less waste. |
| [Eliminate Waste](eliminate-waste.md) | Remove everything that does not help deliver working, valuable software to its users. |
| [Optimize the Whole](optimize-the-whole.md) | Judge an improvement by its effect on the whole system, from customer need to working software, not on one team, role or step. |
| [Respect People](respect-people.md) | The people who do the work understand it best, so give them the authority, information and support to improve it. |

## Learning

| Principle | Statement |
| --- | --- |
| [Bennett Principle](bennett-principle.md) | The value you get from an activity is proportional to the energy you put into it. |
