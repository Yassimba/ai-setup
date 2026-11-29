# Chain of Responsibility

Send a request down a line of handlers, where each handler either deals with it or hands it to the next one.

It is a behavioural pattern: it describes how objects share out work. The sender gives the request to the first handler and does not know which handler, if any, will act on it.

## Participants

- **Request:** the data to be processed. It travels along the chain until some handler deals with it or the chain runs out.
- **Abstract handler:** the shape every handler has. It normally offers two things: a way to set the handler that comes next, and an operation that processes a request.
- **Concrete handler:** one implementation of that shape. It knows how to deal with one kind of request. Anything else it forwards.

## How a call flows

```mermaid
flowchart LR
    Client -->|request| H1[Handler 1]
    H1 -->|not mine| H2[Handler 2]
    H2 -->|not mine| H3[Handler 3]
    H3 -->|handled| Client
    H3 -.->|nobody took it| Unhandled[Request is unhandled]
```

The client talks only to the head of the chain. A handler that can deal with the request does so and the walk ends. A handler that cannot calls its successor. If the last handler also declines, the request is unhandled, and the design has to say what that means: an error, a default result or silence.

There are two flavours:

- **First match wins.** Exactly one handler acts and the rest are skipped. A list of credential providers works this way.
- **Pipeline.** Every handler does a little work, may change the request, and then calls the next one. Any handler may also stop the walk early by returning a result itself. Web middleware works this way.

## Benefits

- **Decoupling.** The sender has no knowledge of the handlers behind the first one, so handlers can change when requirements do without touching the sender.
- **Reuse.** One handler can take part in several chains, which cuts duplicated code.
- **Handling decided at runtime.** The chain can be assembled or reordered from configuration or context, so the same request can be treated differently in different situations.
- **Error handling in one place.** A request can be routed to handlers dedicated to failures, which gives one mechanism for errors and exceptions.

## Where it is used

Many uses are **cross-cutting concerns**: aspects that affect several modules and do not fit inside any one of them.

- **Authentication.** Each handler accepts one kind of credential, and the chain tries them in turn.
- **Event handling.** A series of handlers reacts to different kinds of domain events, as in Domain-Driven Design. See [Domain Events](domain-events.md).
- **Workflow.** The steps of an automated business process run in a set order.
- **Authorisation.** Each handler checks one permission rule, which allows fine-grained access policies.

## Using it for cross-cutting concerns

Logging, authentication, authorisation, caching and transaction management are the usual examples. A chain pulls them out of the business logic and keeps them organised in one mechanism.

1. **Define the abstractions.** One for a handler: process a request, and accept a next handler. One for a request: the data that moves along the chain.
2. **Write the concrete handlers.** One per concern, each holding only the logic for that concern.
3. **Link them.** Give each handler its successor, typically when it is constructed. The order of the links is the order of processing.
4. **Start a request.** Pass it to the first handler. Each handler may process it, change it before forwarding, or forward it as it is.
5. **Handle or pass on.** When a handler fully deals with the request, the walk stops there. Otherwise the request keeps moving until some handler takes it or no handlers remain.

## Examples in .NET

- **ASP.NET Core middleware.** An incoming HTTP request passes through a series of middleware components. They are added in `Program.cs`, and the sequence in which they are added is the sequence in which they run. That list is the chain. For some components the framework documents a required position, for example routing before authorisation.
- **MediatR pipeline behaviours.** MediatR is a .NET mediator library. A request sent through it first passes through the behaviours registered for that request type, and only then reaches its handler. A behaviour runs code before and after the handler. It can inspect the request, alter it, or answer it directly, in which case the handler is never called. To continue, it invokes the next step in the pipeline.
- **`ChainedTokenCredential`.** This Azure identity class takes a list of credential sources in its constructor, for example the Azure CLI login followed by a managed identity. It tries them in that order and uses the first one that yields a token. `DefaultAzureCredential` is the same idea with a chain already chosen for you. `ChainedTokenCredential` lets you pick the members, including custom ones, and their order.

## What it costs

- Nothing guarantees that a request is handled. A missing handler shows up only at runtime.
- Behaviour depends on order, and the order is set where the chain is assembled, not in the handlers.
- Following one request means stepping through every handler it passed.

When the set of cases is small and fixed, an `if`/`else` block or a lookup table says the same thing in one place. Reach for a chain when handlers are added, removed or reordered independently, or reused across several chains.

## Related patterns

- **[Decorator](decorator.md).** Both wrap one object in the next. A decorator matches whatever interface it wraps. A chain requires one shared handler interface, and in return each handler is reusable across many services.
- **[Mediator](mediator.md).** A mediator can pass a request through a chain of handlers before it reaches its target. MediatR does exactly that.
- **[Command](command.md).** The request that travels down the chain is often a command object.

Related: [Decorator](decorator.md), [Mediator](mediator.md), [Command](command.md), [Domain Events](domain-events.md), [Separation of Concerns](../principles/separation-of-concerns.md), [Single Responsibility Principle](../principles/single-responsibility-principle.md)

Example: [Python](../python-patterns/patterns/behavioral/chain_of_responsibility.py), which passes a number along handlers that each accept one range, with a fallback handler at the end.

Source: <https://deviq.com/design-patterns/chain-of-responsibility-pattern/>
