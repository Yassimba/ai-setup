# Command

Turn a request into an object that holds everything needed to carry it out, so the request can be passed around, stored, queued, logged or undone.

The Gang of Four state the intent as: "Encapsulate a request as an object, thereby letting you parameterize clients with different requests, queue or log requests, and support undoable operations."

## The problem it solves

A direct call happens now, once, and then it is gone. Sometimes you need more than that from a request:

- hand it to another piece of code as an argument,
- run it later, or put it in a queue,
- undo it and redo it,
- combine several into one macro that runs them in order,
- write it to a log and replay it.

None of that works with a plain call, because a call is not a thing you can hold. Command is a behavioural pattern that makes the request a thing.

## Participants

- **Command.** The contract every request follows: an `execute` operation, and an `undo` operation if undo is supported.
- **Concrete command.** One specific request. It stores the data of the request and a reference to its receiver.
- **Receiver.** The object that knows how to do the actual work.
- **Invoker.** The object that triggers commands. It calls `execute` and knows nothing about the concrete command or the receiver behind it.

```mermaid
flowchart LR
    Client -->|creates| Cmd["Concrete command<br/>(data + receiver)"]
    Client -->|hands over| Inv[Invoker]
    Inv -->|execute / undo| Cmd
    Cmd -->|does the work on| Rec[Receiver]
```

## How a call flows

Take a text editor with undo.

1. The user types "Hello". The client creates a "type text" command that holds the text and a reference to the document, which is the receiver.
2. The client gives the command to the history, which is the invoker. The history calls `execute` and puts the command on a stack.
3. `execute` asks the document to append the text.
4. The user presses undo. The history takes the newest command off the stack and calls `undo`. The command asks the document to remove as many characters as it added.

The history only ever calls `execute` and `undo`. A "make bold" or "delete word" command can be added later without changing the history or the document.

## Two forms: classic and handler-based

**Classic (Gang of Four).** The command object contains the logic. `execute` is a method on the command, and the command holds its receiver. This is the form described above. A command is self-contained: whoever holds it can run it.

**Handler-based.** Many current messaging and application frameworks split the command in two:

- The command is a plain [Data Transfer Object](data-transfer-object.md): it carries the data that describes the request and has no behaviour. "Place order for customer 42 with these lines" is such a message.
- A separate **command handler** owns the logic for that kind of command.

This keeps *what should happen* apart from *how it is done*. A command without behaviour is easy to serialise, put on a queue and send to another process or service.

In this form a dispatcher receives the command and finds the handler for it. The dispatcher is often an application of the [Mediator](mediator.md) pattern. Concerns that apply to every command, such as logging, validation, authorisation and retries, are not written into the commands. They are wrapped around the handlers as pipeline steps or middleware, which is the [Chain of Responsibility](chain-of-responsibility.md) pattern. MediatR and Wolverine are .NET frameworks that work this way.

| | Classic | Handler-based |
| --- | --- | --- |
| Where the logic lives | In the command | In a separate handler |
| The command is | An object with behaviour | Data only |
| Good at | Undo, macros, self-contained requests | Queues, crossing process boundaries, shared pipeline steps |

Both forms keep the core idea: a request is an object. The handler-based form trades the self-contained command for looser coupling and more freedom in the infrastructure.

## When a plain function is enough

If a request only has to run later and never needs undo, storage or transport, a function or closure already is a command. Most languages let you pass one around directly. Use the full pattern when a request needs identity, data you can inspect, or a second operation such as undo.

## How it relates to other patterns

- **[Mediator](mediator.md)** often routes commands to their handlers.
- **[CQRS](cqrs.md)** (Command Query Responsibility Segregation) is built around commands: it separates requests that change state from requests that read it.
- **[Chain of Responsibility](chain-of-responsibility.md)** supplies the pipeline around handlers.
- **[Memento](memento.md)** is another route to undo: it saves state, where a command reverses its own action.

Related: [Mediator](mediator.md), [CQRS](cqrs.md), [Chain of Responsibility](chain-of-responsibility.md), [Data Transfer Object](data-transfer-object.md), [Memento](memento.md)

Example: [Python](../python-patterns/patterns/behavioral/command.py), menu items that run a hide-file or delete-file command and can undo it.

Source: <https://deviq.com/design-patterns/command-pattern/>
