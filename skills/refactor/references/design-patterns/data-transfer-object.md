# Data Transfer Object (DTO)

A Data Transfer Object carries a set of values from one part of a system to another and does nothing else.

A DTO has data and no behaviour. It holds no business rules, checks nothing and has no instance methods. Think of it as a message: one side fills it in, it travels across a boundary, and the other side reads it.

## Origin

Martin Fowler named the pattern in *Patterns of Enterprise Application Architecture*. His concern was the cost of remote calls. Asking a remote object for ten values with ten calls is slow, so you bundle the ten values into one object, serialize it, send it once and rebuild it on the far side. A side effect is that the remote interface no longer exposes how the objects behind it are built.

Fewer round trips was the original reason. Today most teams use DTOs for the side effect: decoupling.

## Where DTOs appear

| Use | What the DTO is |
| --- | --- |
| API request and response | What a web API promises its callers. They code against this shape and never see your internal types. |
| View model in [MVC](mvc.md) | The data one view needs, under a name that says which view. |
| Binding model | Exactly the inputs that a given form or call may supply, and no others. |
| Query result | The columns a query projects, when that is not a whole entity. |
| Message | A command, event or query that is serialized between components or services. |

The common gain in all of these: the domain model and the wire format can change separately. You can rename a field on an entity, restructure it or give it behaviour, and clients notice nothing provided someone updates the code that fills the DTO.

One name is misleading. A view model in [MVVM](mvvm.md), as used in desktop UI frameworks such as WPF, usually holds a lot of behaviour. It is not a DTO.

A single "create user" flow can pass through many DTOs, each named for its job:

```mermaid
flowchart LR
    Req[SignUpRequest] --> EP((endpoint))
    EP --> Cmd[RegisterUserCommand]
    Cmd --> H((handler))
    H --> Q[EmailTakenQuery]
    H --> Ev[UserRegisteredEvent]
    H --> Res[SignUpResponse]
    VM[ProfileViewModel] --> V((view))
```

The rectangles are DTOs. The circles are code that acts: the endpoint, the handler and the view are not DTOs.

## Why no behaviour

The definition settles it: a type with logic is something else, and the logic belongs in the domain model or in a service.

There is also a mechanical reason. Between sender and receiver a DTO usually exists only as text, such as JSON or XML. Text carries values. It cannot carry methods. The receiver may rebuild the values into any type it likes, even an untyped dictionary. So behaviour on the DTO type is never guaranteed to be there, and it can get in the way: a setter that rejects "invalid" values makes deserialization fail when an outside sender does not follow your rules, and so does a type the serializer cannot construct.

A DTO should also be a plain object: no framework base class, no dependencies, no static calls that tie it to behaviour. In .NET such a type is called a POCO (plain old CLR object), in Java a POJO. Every DTO is a plain object. Not every plain object is a DTO: an entity with private state and methods is plain, but it has behaviour.

## Design rules

- **Data only.** No instance methods and no input checks inside the DTO.
- **Nothing hidden.** [Encapsulation](../principles/encapsulation.md) protects the rules of an entity. A DTO has no rules to protect, so make every member public and make the type trivial to create, read and write.
- **Use what your serializer sees.** Expose data in the form your language's tooling handles by default. In C# that means properties, not public fields: `System.Text.Json` skips fields unless told otherwise, so a DTO built from fields serializes as `{}`.
- **Name it for its use.** Prefer `Request`, `Response`, `Command`, `Event`, `QueryResult` or `ViewModel` as the suffix. Keep `Dto` (or `DTO`) for a general-purpose shape such as `CustomerDto`, and never stack suffixes (`RequestDto`).
- **One DTO per purpose.** An endpoint that creates a person should accept `CreatePersonRequest` with a first and last name, not a shared `PersonDto`. The shared type will sooner or later gain a field such as `created_date` that only the server may set, and then clients can send it. This is also what [REPR](repr.md) asks for: each endpoint owns its request and response types.
- **Only primitives and other DTOs inside.** A DTO that holds an entity drags the entity's dependencies along and is hard to secure. See over-posting below.
- **Map in one place.** See mapping below.

### Over-posting

Over-posting is an attack on endpoints that fill an entity straight from request data. The attacker guesses field names the form never showed, such as `is_admin`, or fields of linked objects, and the binder writes them. The defence is to accept a DTO that lists only the fields a client may change, and to copy exactly those fields onto the entity. Never bind an entity from outside input and save it.

## Mutable or immutable

The older advice was a no-argument constructor plus a public getter and setter per value. That is simple and every serializer handles it. Immutability is optional, and modern languages make it cheap: C# has records and init-only properties, Python has frozen dataclasses.

- For a message you **receive**, immutable is better. Nothing can change it while you handle it.
- For a message you **build**, you may not have every value at once, and setters save you from holding values in local variables first.

Both are fine. Pick one style, use it everywhere, and confirm that your serializer reads and writes it without custom code.

## Validation

Declaring constraints on a DTO is acceptable. An annotation such as "required", "is an email address" or "at least 8 characters" describes the data and adds no behaviour to the type. The framework enforces it. If the rules grow complex or depend on context, move them out. That is Pain Driven Development: change the approach when it starts to hurt, not before.

Two notes for C#:

- On a positional record, an attribute lands on the constructor parameter, not on the generated property, unless you write the `property:` target. `Validator.TryValidateObject` looks at properties only. In a .NET 8 test it skipped a positional record whose attributes had no target, while the equivalent class was validated. Use the target and test on your own framework version.
- A library such as FluentValidation keeps the rules in a separate validator class, and it behaves the same for records and classes.

## Mapping

Something must convert entities to DTOs and back. Keep that code in one place, not spread over controllers and services.

- **A static factory next to the DTO**, by convention named `From...`, for example `CustomerDto.FromCustomer(customer)`. A static function adds no behaviour to DTO instances, so the type is still only data.
- **A separate mapping module**, when you want the DTO to have no reference to the entity at all.
- **A mapping library** such as AutoMapper, once hand-written factories become repetitive. Hand-written mapping is easy to read and debug. A library saves typing when there are many mappings. Choose by cost.

## Example

A product entity guards its own price. The client sends and receives separate shapes.

```python
class Product:                      # entity: owns a rule, hides a field
    def __init__(self, name, price):
        self.id = new_id()
        self.name = name
        self.supplier_margin = None  # internal, must never leave the service
        self.reprice(price)

    def reprice(self, price):
        if price < 0:
            raise ValueError("price cannot be negative")
        self.price = price


@dataclass(frozen=True)
class AddProductRequest:            # inbound: only what a client may send
    name: str
    price: Decimal


@dataclass(frozen=True)
class ProductResponse:              # outbound: only what a client may see
    id: str
    name: str
    price: Decimal

    @staticmethod
    def from_product(p):
        return ProductResponse(p.id, p.name, p.price)


def add_product(request: AddProductRequest, products):
    product = Product(request.name, request.price)
    products.add(product)
    return ProductResponse.from_product(product)
```

`supplier_margin` cannot leak, because no outbound DTO has it. `Product` can be reshaped without touching the API contract.

## Should you test a DTO?

No. A type without logic has nothing to assert, and tests of getters and setters are noise. Test what surrounds it: the mapping code, and, for a wire format that outsiders rely on, a serialize-then-deserialize round trip. If you feel the need to unit test a DTO, it holds logic that should live elsewhere.

## Pitfalls

- **Exposing entities directly.** Returning entities from an API ties clients to your internal model and can leak fields. Accepting them invites over-posting. Serializing linked objects can loop forever when two objects point at each other.
- **Logic in the DTO.** The type stops being a DTO and becomes a second home for business rules. If so much logic moves out of the domain model that the entities are left with none, you have an anemic model: domain objects that are only data bags.
- **Mapping cost.** Every DTO needs mapping code that must stay in sync. In a small create-read-update-delete app with trivial models this can cost more than it gives. Apply [YAGNI](../principles/yagni.md): add a DTO where the decoupling pays for itself.
- **One DTO for everything.** A single type for create, update and read ends up with fields that are mandatory in one case and meaningless in another. Separate types are cheap and clearer.

Related: [REPR](repr.md), [MVC](mvc.md), [MVVM](mvvm.md), [Encapsulation](../principles/encapsulation.md), [Separation of Concerns](../principles/separation-of-concerns.md), [Persistence Ignorance](../principles/persistence-ignorance.md), [YAGNI](../principles/yagni.md)

Source: <https://deviq.com/design-patterns/data-transfer-object-pattern/>
