# Proxy

Put a stand-in with the same interface in front of an object, so the stand-in decides how and when the real object is reached.

The caller talks to the proxy exactly as it would talk to the real object. The proxy can then add something around the call: create the object late, reach it over a network, cache its answers, guard it with a lock or check permissions.

## Participants

| Role | What it owns |
| --- | --- |
| Interface | The operations the client relies on. |
| Real object | The implementation that does the actual work. |
| Proxy | Implements the same interface, holds or creates the real object, and forwards calls to it with extra behaviour before or after. |
| Client | Uses the interface. It does not know, or care, that it holds a proxy. |

```mermaid
flowchart LR
    Client -->|same interface| Proxy
    Proxy -->|forwards when appropriate| Real["Real object"]
```

Because both sides share one interface, a proxy can be added or removed without changing the client.

## Kinds of proxy

Proxy is a family. The five common members differ in what the stand-in adds.

| Kind | What it adds | Main cost |
| --- | --- | --- |
| Virtual | Creates the real object only when first needed | Extra code to manage the late creation |
| Remote | Hides a network call behind a local object | Latency and network failures are easy to forget |
| Cache | Remembers results for a while | Stale data and invalidation |
| Synchronization | Serialises access from several threads | Locking overhead, risk of deadlock |
| Smart | Access checks, logging, auditing | More code and slower calls |

### Virtual proxy

It postpones creating and initialising an expensive object until someone actually uses it. The program avoids work and memory it may never need, and the client stays unaware of when the real object comes into being.

Costs: the lazy creation logic makes the code harder to follow, and if it is done carelessly the bookkeeping can cost more than it saves.

Use it when building the real object takes a lot of time or resources. Loading large images is the classic case.

### Remote proxy

It is a local object that represents one living somewhere else. The network details stay inside the proxy, so the client makes what looks like an ordinary call. A remote proxy can also cache answers or send several requests in one batch to cut the number of round trips.

Costs: every call still crosses the network. It is slower than a local call, and it fails when the connection does. These are two of the fallacies of distributed computing: "latency is zero" and "the network is reliable". A remote call dressed up as a local one makes both costs easy to overlook.

Use it in distributed systems where the object sits on another server, and when calling web APIs or microservices.

### Cache proxy

It stores the results of expensive calls for a set period and returns the stored value on later requests. Servers and databases get fewer queries.

Costs: keeping the cache in line with the real data is hard, more so with several threads or several machines. Deciding when an entry is no longer valid, and refreshing it, takes care.

Use it when data is read much more often than it is written, or when a result is costly to compute and always the same for the same input.

### Synchronization proxy

When several threads share one object, this proxy makes sure they take turns. The locking lives in the proxy, so the real object and the callers stay free of it, and shared data is not corrupted.

Costs: locks and the switching between threads slow the program down. Locks used wrongly can cause a deadlock, where threads wait on each other and none can continue.

Use it when threads read and change a shared resource at the same time, and when a group of operations has to run as one indivisible step to keep the data consistent.

### Smart proxy

It applies rules or records facts around each call. Typical uses are checking that the caller is allowed to perform the operation, and logging calls for audit so that usage can be traced and odd behaviour noticed.

Costs: more logic in the proxy means more code to maintain, and every call does extra work. That is noticeable on operations that run very often.

Use it when access must be enforced per object and you cannot or do not want to change the object's own code, and when user actions must be logged for compliance or debugging.

## Choosing

Start from the requirement, not from the pattern. Is the concern performance, concurrency or security? Each kind answers one of those, and each brings its own cost.

If the extra behaviour is needed in one place only, a direct call with the check or the cache next to it is simpler than a new type. A proxy pays off when many callers must get the same treatment without knowing about it.

Related: [Lazy Load](lazy-load.md), [Decorator](decorator.md), [Adapter](adapter.md), [Facade](facade.md)

Example: [Python](../python-patterns/patterns/structural/proxy.py), a smart proxy that logs each request and lets only an admin user through to the real object.

Source: <https://deviq.com/design-patterns/proxy-pattern/>
