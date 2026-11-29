# Interface Segregation Principle (ISP)

Clients must not be forced to depend on methods they do not use.

A client is any code that uses an interface. If the interface offers ten methods and the client calls two, the client still depends on all ten: a change to any of them can force it to be rebuilt, retested or adapted.

So an interface should be shaped by what its clients need. It belongs to the clients, not to the library that implements it or to a class hierarchy. Prefer thin, focused interfaces over "fat" ones that offer more than a given class or method uses.

## Splitting a fat interface

Take one interface for everything about user accounts: signing in, signing out, signing up and resetting a password.

```python
class Accounts(Protocol):
    def sign_in(self, username: str, password: str) -> bool: ...
    def sign_out(self, username: str) -> None: ...
    def sign_up(self, username: str, password: str, email: str) -> UUID: ...
    def request_password_reset(self, username: str) -> None: ...
```

An interface like this tends to keep growing until it has more than any single class would ever need. The old ASP.NET `MembershipProvider` is a real case.

A sign-in form only needs the first two methods. In most languages an interface can extend several others, so you can carve out a small one and let the big one extend it. Existing code that uses `Accounts` keeps working.

```python
class Authenticator(Protocol):
    def sign_in(self, username: str, password: str) -> bool: ...
    def sign_out(self, username: str) -> None: ...

class Accounts(Authenticator, Protocol):
    def sign_up(self, username: str, password: str, email: str) -> UUID: ...
    def request_password_reset(self, username: str) -> None: ...
```

You can continue until the fat interface has no methods of its own and is only the sum of the small ones.

```python
class Registrar(Protocol):
    def sign_up(self, username: str, password: str, email: str) -> UUID: ...

class PasswordReset(Protocol):
    def request_password_reset(self, username: str) -> None: ...

class Accounts(Authenticator, Registrar, PasswordReset, Protocol): ...
```

This is a good route in a legacy codebase where a large interface cannot be broken. The old name stays for old callers. New code depends only on the small interface it needs.

## Do not split too far

A thin interface should be cohesive: its operations belong together. `sign_in` and `sign_out` form such a group. The example above is tiny, so some interfaces end up with one method. In a real system, grouping by what belongs together stops the design from dissolving into a separate interface for every single method.

## Other benefits

- **Small interfaces are easier to implement in full.** A class that implements a fat interface often leaves some methods empty or makes them raise an error. Callers that expect a working object are then let down, which breaks the [Liskov Substitution Principle](liskov-substitution-principle.md).
- **Parts can be implemented in different ways.** The Repository pattern hides data storage behind an interface that usually has methods to read and to write. Caching is a common way to speed up reads, but it makes no sense for writes. Putting commands such as writes on a queue, instead of running them at once, often helps a system scale, but you would not queue a query. If the repository interface is composed of a read-only interface and a write interface, you can have a plain implementation that talks to the data store, a caching one for the read side and a queueing one for the write side.

Related: [Liskov Substitution Principle](liskov-substitution-principle.md), [Single Responsibility Principle](single-responsibility-principle.md), [SOLID](solid.md)

Source: <https://deviq.com/principles/interface-segregation/>
