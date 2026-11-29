# Integration Operation Segregation Principle (IOSP)

A function either integrates other functions or operates with logic of its own. It never does both.

## The two kinds of function

An **integration** arranges work. It calls other functions of yours in order and hands the result of one to the next. It decides nothing and computes nothing.

An **operation** does work. It holds the conditions, loops, calculations and transformations. It may use the language, the standard library and outside resources such as a database or an HTTP service. It does not call another function you wrote.

Most code mixes the two. A typical method makes a decision, carries out some of the work itself and hands the remainder to helpers. Under IOSP you split such a method so each function has one kind of job. You can then read, test and change each one on its own.

| Aspect | Integration | Operation |
| --- | --- | --- |
| Purpose | Combine other functions into a larger behaviour | Perform a single unit of logic |
| Calls functions you wrote | Yes, and it does nothing else | No |
| Contains logic | No branches, loops or calculations of its own | Yes: conditions, loops, expressions, conversions |
| Uses the platform or a port | No, operations do that | Yes: standard library, database driver, HTTP |
| Tests | A few, to check the parts are wired correctly | Many fast ones, for behaviour and edge cases |

Three details decide the hard cases:

- A **port** is an interface behind which an external system sits, for example a mail server or a payment provider. Treat a port as something external, not as code of yours. An operation may call it.
- Building a return value is not logic. Passing data from one step to the next is not logic either. An integration may do both.
- Teams differ on how strict "no logic" is. Everyone agrees an integration holds no business logic. Some teams accept trivial sequencing constructs in it. Strict teams forbid every `if`, loop and sum. Choose one line and apply it to the whole codebase.

## Origin

IOSP comes from Ralf Westphal. It is principle number two in his Radical Object-Orientation series, and he derives it in the sixth article of that series, which appeared on 1 March 2024.

He starts from Alan Kay's picture of objects as biological cells that talk to each other through messages. The cells do not organise themselves: something must route each message to the cell that handles it. Westphal names the objects that work on messages operations. Joining them into something larger he calls integration, and he describes integration as "categorically different from operation".

He also presents IOSP as the Single Responsibility Principle applied all the way down: doing the work is one responsibility, and arranging who does the work is another.

## Example

This function books a meeting room. It calls a helper and two ports, and it also holds rules of its own.

```python
def book_room(request, calendar, messenger):
    if not request.attendees:
        return Failure("A booking needs at least one attendee.")

    hours = (request.end - request.start).total_seconds() / 3600
    cost = hours * request.room.hourly_rate
    if request.start.hour >= 18:      # evening surcharge, hidden in the plumbing
        cost *= 1.25

    if not calendar.reserve(request.room.id, request.start, request.end):
        return Failure("The room is already taken.")

    notify_attendees(request, cost, messenger)  # another function of ours
    return Success(cost)
```

It is an integration and an operation at once, so it breaks IOSP. Two problems follow. To test the evening surcharge you need a calendar and a messenger, or a fake of each. To see the order of the steps you must read past the arithmetic.

Split it. The rules go into operations. Each step returns a `Result`, and `Result.then` runs the next step only when the previous one succeeded.

```python
@dataclass(frozen=True)
class Result:
    value: object = None
    error: str | None = None

    def then(self, step):
        return self if self.error else step(self.value)


def check_attendees(request):         # operation: the attendee rule
    if request.attendees:
        return Result(value=request)
    return Result(error="A booking needs at least one attendee.")


def quote(request):                   # operation: the pricing rule
    hours = (request.end - request.start).total_seconds() / 3600
    surcharge = 1.25 if request.start.hour >= 18 else 1
    return Result(value=Quoted(request, hours * request.room.hourly_rate * surcharge))


class Reservation:                    # operation: talks to the calendar port
    def __init__(self, calendar):
        self.calendar = calendar

    def reserve(self, quoted):
        r = quoted.request
        if self.calendar.reserve(r.room.id, r.start, r.end):
            return Result(value=quoted)
        return Result(error="The room is already taken.")


class Notification:                   # operation: talks to the messenger port
    def __init__(self, messenger):
        self.messenger = messenger

    def send(self, quoted):
        self.messenger.send(quoted.request.attendees, f"Room booked, cost {quoted.cost}")
        return Result(value=quoted)
```

The integration is now a list of the steps and nothing else.

```python
class BookRoom:
    def __init__(self, reservation, notification):
        self.reservation = reservation
        self.notification = notification

    def __call__(self, request):
        result = (
            check_attendees(request)
            .then(quote)
            .then(self.reservation.reserve)
            .then(self.notification.send)
        )
        return Failure(result.error) if result.error else Success(result.value.cost)
```

The behaviour is the same as before. A request without attendees fails and reserves nothing. A taken room returns the calendar failure and sends no message. Only a successful reservation leads to a message and a `Success`.

What changed:

- The surcharge rule and the attendee rule are small functions. You test them by passing a value in and checking the value that comes out.
- The whole workflow fits in a few lines.
- The early returns still exist. They moved. Under a strict reading, "stop after a failure" is a decision, so it may not sit in the integration. Here it sits in `Result.then`. Two other options are to let operations raise exceptions that a caller higher up handles, or to make the branching an operation of its own. That choice is yours. The principle fixes where a decision lives, not which decision you make.
- The last line of `BookRoom` only wraps the outcome in the type the caller expects. It makes no decision about the domain. A strict team would move it into a method on `Result`.

## The shape of the code

Integrations only call. Operations never call your code. The call graph is therefore a tree with integrations as branches and operations as leaves.

```mermaid
flowchart TD
    A["BookRoom<br/>(integration)"] --> B["check_attendees<br/>(operation)"]
    A --> C["quote<br/>(operation)"]
    A --> D["Reservation.reserve<br/>(operation)"]
    A --> E["Notification.send<br/>(operation)"]
```

An integration may call other integrations as well as operations, so a large behaviour can be built from smaller ones and the rule still holds. An operation never sits above an integration. Westphal compares an integration to a cell and the objects it combines to the organelles inside it. He gives this nesting as the reason the approach scales.

## Benefits

- **Readability.** An integration shows what happens and in what order, with no detail on how. An operation shows the inside of a single step, with no surrounding workflow.
- **Testability.** An operation depends on none of your other functions. You can test it alone, often with no test doubles. An integration is thin, so it needs only a handful of tests, or just a careful read of how the parts are connected. The result is a large base of fast unit tests.
- **Changeability.** A new step, a new order or a swapped implementation changes an integration. A corrected business rule changes an operation. The two kinds of change land in different functions and rarely collide.
- **Fewer hidden dependencies.** Operations do not call your code, so what a function depends on is visible in the integration that combines it, not several calls down.
- **Smaller functions.** Mixed functions are the ones that keep growing. The principle works against the Long Method code smell.

## How to apply it

You do not need a rewrite. A few habits get you there step by step:

1. For each method you read, ask whether it decides or delegates. If it does both, it is a candidate to split.
2. Extract each piece of logic that belongs together into its own function, one that makes no calls to your other code. Its name should say what it computes or decides.
3. Keep extracting until the method you started with does nothing except call those functions and hand each result to the next.
4. Push I/O and other side effects to the outside. A function that touches a database, the file system, the network or a port is still an operation. Keeping it apart leaves the logic-only operations pure, which makes them trivial to test.
5. Treat the framework the same way everywhere. An operation may call platform functions such as `max` or `str.join`, and outside resources such as a payment gateway, because those are not your functions. An integration calls neither directly. It only combines. The forbidden thing is an operation that calls a helper you wrote.

Refactor towards IOSP when tests already cover the behaviour. Extract one operation at a time and run the tests after each step.

## Limits

Treat IOSP as guidance. It is not a rule to enforce everywhere.

- **More functions, more indirection.** One modest workflow turns into a handful of very small functions. Splitting a method that was short and readable to begin with can hurt readability. A name must earn its place: see [Fairbairn Threshold](fairbairn-threshold.md).
- **Strictness is a judgement call.** Teams decide for themselves if an integration may contain a guard clause or a check for null. The value comes from applying the convention consistently.
- **Control flow must live somewhere.** Actual business processes have branches and repetition, and IOSP cannot make them disappear. It makes you put the branch in a named operation or in the data that flows between operations. That is intended, and it takes practice.
- **It fits some styles better than others.** It suits designs built from functions and data flow. In an object model with a lot of mutable state, the line between integration and operation is harder to draw.

## Overlap with other ideas

These help when you explain IOSP to a team:

- **[Single Responsibility Principle](single-responsibility-principle.md).** A function that both coordinates and computes has two causes for change.
- **[Separation of Concerns](separation-of-concerns.md).** Here the two concerns kept apart are composing and computing.
- **Single Level of Abstraction Principle (SLAP).** SLAP says every statement in a function should sit at the same level of detail. Workflow steps are the level of an integration, and a single computation is the level of an operation. Mix the two and you usually break SLAP too, which shows up as the code smell called Inconsistent Abstraction Levels.
- **Functional core, imperative shell.** Like IOSP, this style gathers the logic in small testable units and leaves only a thin layer to coordinate them.
- **Mediator and Facade patterns.** Each of these patterns commonly plays the integrating role between components, although neither one forbids logic in that layer.

Unit tests, refactoring and dependency injection are the practices that support it.

Related: [Single Responsibility Principle](single-responsibility-principle.md), [Separation of Concerns](separation-of-concerns.md), [Parse, Don't Validate](parse-dont-validate.md), [Fairbairn Threshold](fairbairn-threshold.md)

Source: <https://deviq.com/principles/integration-operation-segregation-principle/>
