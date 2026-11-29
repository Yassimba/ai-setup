# Bridge

Split a concept that varies in two independent ways into two separate hierarchies connected by a reference, so each can grow without the other.

## Intent

The Gang of Four (GoF) definition:

> "Decouple an abstraction from its implementation so that the two can vary independently."

Bridge is a structural pattern, meaning it is about how objects are composed.

## The problem

A notification system has kinds of message (alert, reminder) and delivery channels (email, SMS). Modelled with inheritance alone, every combination becomes a class: `EmailAlert`, `SmsAlert`, `EmailReminder`, `SmsReminder`. Two kinds and two channels give four classes. Add a push channel and a digest message and there are nine. The count is the product of the two dimensions.

Inheritance also fixes the pairing when the code is compiled. An `EmailAlert` can never be sent by SMS.

## How it works

Replace inheritance with composition along one of the two dimensions. Composition means an object holds a reference to another object and delegates work to it.

| Participant | Owns | In the example |
| --- | --- | --- |
| Abstraction | The high-level operation callers use. Holds a reference to an implementor. | Notification: "notify this recipient about these details" |
| Refined abstraction | One variant of the high-level concept. | Alert, Reminder: each decides the subject and wording |
| Implementor | The contract for the low-level work. | Message sender: "send this text to this recipient" |
| Concrete implementor | One way of doing the low-level work. | Email sender, SMS sender |

```mermaid
flowchart LR
    subgraph Message kinds
        Alert
        Reminder
    end
    subgraph Channels
        Email
        SMS
    end
    Alert -->|delegates sending to| Sender[Message sender]
    Reminder --> Sender
    Sender -.-> Email
    Sender -.-> SMS
```

An alert is created with a sender. When asked to notify, it builds its own subject and body, then hands them to whatever sender it was given. The same alert type works with email today and SMS tomorrow, and the pairing is chosen at run time.

With two kinds and two channels you still write four classes. The difference shows as the system grows: the count is now the sum of the two dimensions, not the product. A push channel is one new class. A digest message is one new class. Neither touches existing code.

## When to use it

- You do not want an abstraction permanently tied to one implementation.
- Both sides need to be extensible on their own, for example by subclassing.
- A change to the implementation side must not ripple into client code.
- A single hierarchy is multiplying because it encodes two dimensions at once, such as shapes times rendering methods.

## Principles it supports

- [Dependency Inversion Principle](../principles/dependency-inversion-principle.md): the abstraction depends on the implementor contract, not on a concrete class.
- [Open-Closed Principle](../principles/open-closed-principle.md): new abstractions and new implementors are added, existing ones are not edited.

## What it costs

Two hierarchies and a delegation hop are harder to read than one class. If only one dimension really varies, [Strategy](strategy.md) is the smaller tool. If nothing varies yet, wait: see [YAGNI](../principles/yagni.md).

Bridge and [Adapter](adapter.md) look alike in a diagram. The difference is timing and purpose. Bridge is a design decision made up front so two things can vary. Adapter is a fix applied later to make existing things fit together.

Related: [Adapter](adapter.md), [Strategy](strategy.md), [Abstract Factory](abstract-factory.md), [Dependency Inversion Principle](../principles/dependency-inversion-principle.md), [Open-Closed Principle](../principles/open-closed-principle.md)

Example: [Python](../python-patterns/patterns/structural/bridge.py), where a circle shape delegates its drawing to one of two interchangeable drawing APIs.

Source: <https://deviq.com/design-patterns/bridge-pattern/>
