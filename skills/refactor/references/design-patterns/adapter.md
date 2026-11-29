# Adapter

Wrap a component whose interface does not fit behind the interface your code expects, so the two can work together.

The pattern is also called Wrapper.

## Intent

The Gang of Four (GoF) definition:

> "Convert the interface of a class into another interface clients expect. Adapter lets classes work together that couldn't otherwise because of incompatible interfaces."

## The everyday picture

A phone cannot plug straight into a wall socket. A power adapter sits between them: one side fits the socket, the other fits the phone. Adapters also chain. A USB cable fits the phone, and the cable fits a wall plug or a car socket that has a USB port.

## How it works

| Participant | Owns |
| --- | --- |
| Target | The interface the application wants to call. It is written in the application's own terms. |
| Adaptee | The existing component with a different interface, often a third-party library. |
| Adapter | Implements the target and translates each call into calls on the adaptee. |
| Client | Calls the target. It never sees the adaptee. |

```mermaid
flowchart LR
    Client -->|notify user, message| T[Target interface]
    T -.implemented by.-> A1[Email adapter] --> E[Email library]
    T -.implemented by.-> A2[Text adapter] --> S[SMS library]
    T -.implemented by.-> A3[Toast adapter] --> P[Push library]
```

## Example situation

An application sends notifications. Three libraries can deliver them, and each wants different arguments:

- email needs a to-address, a from-address, a subject and a body
- text messages need a phone number and a message
- toast notifications need a username and a message

Without an adapter, every place that notifies someone has to know all three shapes. With one, the application defines a single operation: notify this user with this message. Each adapter does the translation for one library. The email adapter, for example, reads the address from the user, takes the from-address out of its settings, maps the message title to the subject, and skips users who turned email notifications off.

## Design the target for the application

The target interface should use the application's own concepts, here a user and a message. It should give no hint of how delivery happens. If an email address or an SMTP setting appears in the target's signature, the abstraction has started to depend on a detail, which the [Dependency Inversion Principle](../principles/dependency-inversion-principle.md) forbids. The leak can also be implicit, for example a method that only makes sense for one of the libraries.

## What you gain

- **Extension without edits.** A new delivery channel is a new adapter. Existing code is untouched, which is the [Open-Closed Principle](../principles/open-closed-principle.md).
- **Isolation from other models.** In Domain-Driven Design, adapters are a building block of an anti-corruption layer: the layer that stops another system's model from spreading into yours.

## What it costs

One extra type and one extra hop per call. If you own both sides, change one of them to fit. If there is a single caller and a single library that will not change, calling the library directly is fine.

## Do not confuse it with

- [Facade](facade.md) simplifies a large interface. Adapter converts one interface into another that already exists.
- [Decorator](decorator.md) keeps the interface the same and adds behaviour.
- [Bridge](bridge.md) is designed in up front to let two things vary. Adapter is applied afterwards to make existing things fit.

Related: [Facade](facade.md), [Decorator](decorator.md), [Bridge](bridge.md), [Proxy](proxy.md), [Dependency Inversion Principle](../principles/dependency-inversion-principle.md), [Open-Closed Principle](../principles/open-closed-principle.md)

Example: [Python](../python-patterns/patterns/structural/adapter.py), where one adapter exposes the differently named methods of several objects under a single `make_noise` name.

Source: <https://deviq.com/design-patterns/adapter-design-pattern/>
