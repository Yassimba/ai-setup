# Explicit Dependencies Principle

Methods and classes explicitly require every collaborator they need to work, usually as constructor or method parameters.

Think of a recipe whose shopping list misses an ingredient. You only find out halfway through cooking. Code has the same problem. Before you use a class, package, library or framework, you need to know what it needs. When some of those needs are hidden, or only arrive indirectly through something else it uses (a transitive dependency), the code is harder to work with.

## Implicit and explicit

A dependency is any other class or service your code needs to do its job.

- It is **implicit** when it only shows up inside the body: the code creates the object itself, calls a static method, or reads a global. Nothing in the public interface tells the caller.
- It is **explicit** when the caller must hand it over. Put it in the constructor when the whole class needs it. Put it in a method's parameter list when only that method needs it.

## What implicit dependencies cost

- **Testing is harder.** The class is welded to its collaborators, so a test cannot replace them.
- **Side effects are harder to find.** To learn what the class touches, you have to read all of its code and look for every object it creates and every static call it makes. Creating a concrete object inside a class ties the class to that exact type. "New is glue" is the short way to remember it.
- **The design is rigid and brittle.** Tight coupling means a change in a collaborator breaks the class, and the class cannot be reused with a different collaborator.

## What explicit dependencies give

The class is honest. Its signature says what it needs. It does not reach into parts of the application it never asked for, which follows the [Principle of Least Astonishment](principle-of-least-astonishment.md). Any collaborator can be replaced by another implementation, in production, in a test or while debugging. That makes the code cheaper to maintain and easier to change.

The principle is close to the [Dependency Inversion Principle](dependency-inversion-principle.md) and the [Hollywood Principle](hollywood-principle.md).

## Example

A class builds a personalised greeting for a customer, with a different wording for morning, afternoon and evening.

Implicit version. It can be created with no arguments, so it looks as if it needs nothing. In fact it needs three things: the file system (through a static log function), the system clock, and a customer that some other code must have stored in a global first.

```python
class Session:
    current_customer = None

def audit(message: str) -> None:
    with open("audit.log", "a") as log:
        log.write(message + "\n")

class Greeter:
    def greet(self) -> str:
        audit("building greeting")
        hour = datetime.now().hour
        part = "morning" if hour < 12 else "evening" if hour > 17 else "afternoon"
        customer = Session.current_customer
        return f"Good {part}, {customer.title} {customer.name}!"

Session.current_customer = customer   # forget this line and greet() crashes
print(Greeter().greet())
```

A test of `Greeter` writes to a real file, gives a different answer depending on when it runs, and fails unless the global was set.

Explicit version. The log and the clock go into the constructor. The customer goes into the method.

```python
class AuditLog(Protocol):
    def write(self, message: str) -> None: ...

class Clock(Protocol):
    def now(self) -> datetime: ...

class Greeter:
    def __init__(self, log: AuditLog, clock: Clock):
        self._log = log
        self._clock = clock

    def greet(self, customer: Customer) -> str:
        self._log.write("building greeting")
        hour = self._clock.now().hour
        part = "morning" if hour < 12 else "evening" if hour > 17 else "afternoon"
        return f"Good {part}, {customer.title} {customer.name}!"

greeter = Greeter(FileAuditLog("audit.log"), SystemClock())
print(greeter.greet(customer))
```

The class can now only be used once it has been given what it needs. A test passes a clock fixed at 09:00 and a log that keeps messages in memory.

## Constructor or method parameter

Both are explicit. Choose by how the dependency is used:

- Many methods use it, or it stays the same for the object's lifetime: constructor.
- One method uses it, or it differs per call: method parameter.

In the example all three could have been method parameters. It uses both forms only to show them.

Related: [Dependency Inversion Principle](dependency-inversion-principle.md), [Hollywood Principle](hollywood-principle.md), [Inversion of Control](inversion-of-control.md), [Principle of Least Astonishment](principle-of-least-astonishment.md)

Source: <https://deviq.com/principles/explicit-dependencies-principle/>
