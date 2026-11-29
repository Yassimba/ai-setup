# Strangler Fig

Replace a legacy system piece by piece, behind an entry point that sends each request to the old system or the new one, until nothing uses the old system any more.

## The problem it solves

Some replacements are too big to do in one step. Splitting a monolith into microservices is one case. Moving from one technology to another is a second, for example from ASP.NET WebForms to Blazor. A full rewrite with one big switch-over is slow and risky, and the business cannot wait for it.

Strangler Fig lets you move one module at a time. The old system keeps running while the new one grows next to it.

## Where the name comes from

A strangler fig is a tree that starts life as a seed in the crown of another tree. Its roots grow downward along the host until they reach the soil. Once rooted, the fig thickens, surrounds the host and finally replaces it.

The software version follows the same course. The new system starts small, attached to the old one. It takes over one function after another. In the end the old system has no work left and is removed. Martin Fowler gave the pattern its name in his article "Strangler Fig Application".

## How it works

The key part is a [Facade](facade.md) placed in front of the old system. A facade is one entry point that hides what sits behind it. Callers talk to the facade, and the facade decides which system answers. Because callers only know the facade, you can change what is behind it without changing them.

The migration runs through four phases:

```mermaid
flowchart LR
    subgraph P1["1. Before"]
        C1[Client] --> O1[Old system]
    end
    subgraph P2["2. Facade added"]
        C2[Client] --> F2[Facade] --> O2[Old system]
    end
    subgraph P3["3. Moving over"]
        C3[Client] --> F3[Facade]
        F3 -->|migrated features| N3[New system]
        F3 -->|the rest| O3[Old system]
    end
    subgraph P4["4. Done"]
        C4[Client] --> N4[New system]
    end
```

1. **Before.** The client calls the old system directly.
2. **Facade added.** The client calls the facade. The facade forwards everything to the old system. Behaviour is unchanged, but you now control the routing.
3. **Moving over.** Each time a feature is rebuilt in the new system, the facade starts routing that feature's requests there. Other requests still reach the old system. This phase repeats for every feature and usually takes the longest.
4. **Done.** Every request ends up in the new system. The old system is switched off, and the client can call the new system directly, so the facade can go as well.

## When to use it

- You are moving a legacy backend to a new architecture and the work will take a long time.
- The old system must keep serving users during the move, with as little disruption as possible.

## When not to use it

- **The system is small.** If you can replace it in a short time, do that. Stretching a quick job over many steps only adds routing work.
- **Calls to the backend cannot be intercepted.** The pattern depends on putting something between the callers and the old system. Without that, a facade has nothing to route.

## Advantages

- The old services stay available for the whole migration.
- New services can be added to the facade and the new platform at any time, while the old ones are still in use.
- Risk is lower, because each step is small. You can also stop for a while and run both systems side by side through the facade or a [Proxy](proxy.md).

## Disadvantages

- **Rollback must be ready.** When a migrated feature misbehaves, you need a fast and simple way to send its traffic back to the old system.
- **The migration can stall.** Because running both systems works, the pressure to finish drops. Teams then maintain two systems for much longer than planned.
- **Routing has a cost.** The rules that decide which system handles which request need care and can take a lot of maintenance.

Related: [Facade](facade.md), [Proxy](proxy.md), [Adapter](adapter.md), [Architectural Agility](../principles/architectural-agility.md), [Delay Commitment](../principles/delay-commitment.md)

Source: <https://deviq.com/design-patterns/strangler-fig-pattern/>
