# SOLID

Five principles of object-oriented design.

The name is made of their first letters:

| Letter | Principle                                                                | In one line                                                         |
| ------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| S      | [Single Responsibility Principle](single-responsibility-principle.md) (SRP) | A class has only one reason to change.                              |
| O      | [Open-Closed Principle](open-closed-principle.md) (OCP)                  | Code is open for extension and closed for modification.             |
| L      | [Liskov Substitution Principle](liskov-substitution-principle.md) (LSP)  | A subtype can stand in for its base type.                           |
| I      | [Interface Segregation Principle](interface-segregation.md) (ISP)        | A client is not forced to depend on methods it does not use.        |
| D      | [Dependency Inversion Principle](dependency-inversion-principle.md) (DIP) | High-level and low-level modules both depend on abstractions.       |

## When to use them

SOLID is not a checklist to apply up front. The default is to write software as simply as possible while still getting the result you need. When changing the software starts to hurt, change its design until the pain is gone. That is the moment for these five principles. Together with the more general [Don't Repeat Yourself](dont-repeat-yourself.md), they guide the refactoring towards a better design.

Related: [Don't Repeat Yourself](dont-repeat-yourself.md), [Keep It Simple](keep-it-simple.md)

Source: <https://deviq.com/principles/solid/>
