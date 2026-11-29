# Property tests

An example test proves one case. A **property test** states a rule that holds for every input, and the tool hunts for the input that breaks it. There are three kinds, each with its layer of the pyramid:

| Layer       | Kind     | Use it for                                                    | In Python                                   |
| ----------- | -------- | ------------------------------------------------------------- | ------------------------------------------- |
| Unit        | Property | A pure function with a rule that holds for every input        | Hypothesis `@given`                         |
| Unit        | Stateful | An object or service whose answer depends on the calls before | Hypothesis stateful `RuleBasedStateMachine` |
| Integration | Schema   | An HTTP API that has an OpenAPI schema                        | Schemathesis                                |

End-to-end tests stay example journeys.

**Tools.** Use the property-testing library the project already has. When it has none, add the standard one for its language: Hypothesis and Schemathesis in Python, fast-check in TypeScript (its model-based commands are the stateful kind), jqwik in Java, proptest in Rust, rapid in Go. Schemathesis also runs from the command line against any running API, whatever language it is written in. The code below is Python; the rules and the three kinds hold in every language.

Every seam whose row applies gets its property test, beside its example tests. The example names the capability in the domain's words; the property covers the inputs nobody listed.

## In the loop

- **Red first.** Write the property before the code and watch it fail. A property that is green before the behaviour exists proves nothing: tighten it until it goes red.
- **Independent truth.** A property that recomputes the answer the way the code does is tautological. Take the rule from one of these instead:
  - **Round trip**: `parse(format(x)) == x`.
  - **Invariant**: something true of every output (sorted, never negative, same length as the input).
  - **Idempotence**: doing it twice equals doing it once.
  - **Model**: the code agrees with a much simpler stand-in, such as a `dict` for a cache.
- **Pin what it finds.** When a tool finds a failing input, add it as an explicit example (`@example(...)` in Hypothesis) or as a plain example test named for the bug, then fix the code. The failing input then runs on every machine, not only where it was found.
- **Narrow in the generator.** Shape the inputs where they are generated (`st.integers(min_value=0)` in Hypothesis) so every generated input is a valid one.

## Property: a rule for every input

```python
from hypothesis import example, given, strategies as st


@given(st.integers(min_value=0, max_value=10**9))
@example(5)  # once failed: "£0.5" parsed back as 50 pence
def test_a_formatted_price_parses_back_to_the_same_pence(pence):
    assert parse_price(format_price(pence)) == pence
```

## Stateful: state transitions

Use it when a bug needs a sequence of calls to show itself. Each rule is one call on the public interface, applied to the real object and to a simple **model** of it. An invariant runs after every step and compares the two. The tool picks the order of calls and shrinks a failure to the shortest sequence. In Hypothesis these are `@rule` and `@invariant`:

```python
from hypothesis import strategies as st
from hypothesis.stateful import RuleBasedStateMachine, invariant, precondition, rule


class CartMachine(RuleBasedStateMachine):
    def __init__(self):
        super().__init__()
        self.cart = Cart()
        self.model: dict[str, int] = {}

    @rule(sku=st.sampled_from(["tea", "mug", "pot"]), quantity=st.integers(1, 5))
    def add(self, sku, quantity):
        self.cart.add(sku, quantity)
        self.model[sku] = self.model.get(sku, 0) + quantity

    @precondition(lambda self: self.model)
    @rule(data=st.data())
    def remove(self, data):
        sku = data.draw(st.sampled_from(sorted(self.model)))
        self.cart.remove(sku)
        del self.model[sku]

    @invariant()
    def count_matches_the_model(self):
        assert self.cart.count() == sum(self.model.values())


TestCart = CartMachine.TestCase
```

A `@precondition` keeps a rule out of states where the call makes no sense. Give the machine fakes at the system boundary, as any unit test has.

## Schema: the API against its schema

Schemathesis generates requests from the OpenAPI schema and checks each response against it: an undocumented status code, a body that breaks its response schema, a 5xx. In a Python app, load the schema in-process, so the test needs no running server:

```python
import schemathesis

schema = schemathesis.openapi.from_asgi("/openapi.json", app)  # from_wsgi for Flask


@schema.parametrize()
def test_api_follows_its_schema(case):
    case.call_and_validate()


TestOrderWorkflows = schema.as_state_machine().TestCase
```

The first test calls each operation on its own. The last line is the stateful one: it chains operations into workflows (create an order, then fetch it), which reaches the bugs that need earlier calls. An API with a login subclasses the state machine and adds the token in `before_call(self, case)`.

A failure prints a `curl` command that reproduces it. Pin it as a route-handler example test before you fix it.

These two tests replace hand-written tests of malformed input and schema drift. Business outcomes (what an order's total is, who may cancel it) still get example tests, at the lowest layer that can prove them.
