# Principle of Least Astonishment

Design software so that it behaves the way its users and developers expect.

Also called POLA or the Principle of Least Surprise. It is a design guideline: when there are several ways to make something behave, pick the one that surprises people least.

## Why

Every surprise costs attention. A person who meets unexpected behaviour has to stop, work out what happened and adjust their picture of the system. This mental effort is called cognitive load. Software that does what people already expect keeps the load low. Developers follow the code more easily, and users get their work done with less trouble. The result is a system that feels intuitive and predictable and is quick to learn.

A small example: a function called `get_user` that also updates the user's last-seen time surprises its callers. Nothing in the name says that reading changes data.

## Where to apply it

- **User interface:** keep the interface consistent with itself and with the conventions of the platform it runs on. Users then already know how most of it works.
- **API design:** make the API consistent and predictable, so that developers can guess how a call behaves and use it correctly.
- **Code structure and organisation:** arrange the code in a logical, consistent way, so that developers find things where they look for them.
- **Error handling and messages:** write error messages that say clearly what went wrong and what the user can do about it.

## What you gain

- **Usability:** consistent, predictable software is easier to learn and to use well.
- **Shorter development time:** developers move through an intuitive codebase faster.
- **Maintainability:** well-organised, predictable code is easier to change and extend, which keeps technical debt and maintenance cost down.
- **User satisfaction:** people have a better experience with software that behaves as they expect.

Related: [Progressive Disclosure](progressive-disclosure.md), [Explicit Dependencies Principle](explicit-dependencies-principle.md), [Keep It Simple](keep-it-simple.md)

Source: <https://deviq.com/principles/principle-of-least-astonishment/>
