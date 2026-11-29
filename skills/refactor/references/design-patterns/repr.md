# REPR (Request-Endpoint-Response)

Build a web API from single-purpose endpoints, each defined by three things: a request type, the endpoint itself and a response type.

The name is pronounced "reaper". The pattern comes from Steve Smith (Ardalis), who presented it as a simpler alternative to [MVC](mvc.md) for APIs.

## The three parts

| Part | What it owns |
| --- | --- |
| Request | The data one endpoint accepts. Optional: some endpoints take no input. |
| Endpoint | One class with a single handle method. It serves one route and one HTTP verb. |
| Response | The data that endpoint returns. Optional: some endpoints return nothing. |

There is no view and no controller. The only models an endpoint deals with are its own request and response.

```mermaid
flowchart LR
    Client -->|Request| E["Endpoint<br/>one handle method"]
    E -->|Response| Client
    E -.->|may call| S["Services<br/>(outside the pattern)"]
```

## Why not MVC for APIs

Model-View-Controller has served user interface applications well for decades. Even there the fit is loose. Server-rendered web applications regularly add view models, which MVC does not mention, so what gets built is some mix of MVC and [MVVM](mvvm.md) that neither name describes.

For an API the mismatch is larger, in two ways.

**The model types have the wrong names.** An API has no view, so a view model makes no sense. What it does have is objects that carry data in and out, in other words some kind of [Data Transfer Object](data-transfer-object.md) (DTO). "DTO" is very generic. "API model" is a little more specific. Neither says the important thing, which is that the shape going in usually differs from the shape coming out. A name like `FooDto` or `FooApiModel` hides its purpose. A separate request type and response type put the intent in the name.

**Controllers bloat.** A controller groups many actions. Over time it collects a long list of methods and a constructor that takes many dependencies, most of them unrelated to each other and each used by only a few actions. In practice the controller provides just two things: routing and a convenient place to attach filters to a group of actions. Yet a change to an API almost always concerns one action, not a whole class of them.

A mediator library such as MediatR moves the work of each action into its own handler. That helps, but the controller is still there as an empty shell with little purpose. REPR takes the next step. It drops multi-action controllers and makes the endpoint the unit of design.

## How an endpoint works

Each endpoint is its own class with one handle method. That method behaves like a single controller action, and in the ASP.NET implementations it is one underneath. The endpoint declares its request type and its response type, when it has them.

A sketch of the idea:

```python
@dataclass
class GetCustomerRequest:
    customer_id: int


@dataclass
class GetCustomerResponse:
    id: int
    name: str


class GetCustomer:                     # the endpoint: one route, one job
    route = "GET /customers/{customer_id}"

    def __init__(self, customers):     # only what this endpoint needs
        self.customers = customers

    def handle(self, request: GetCustomerRequest) -> GetCustomerResponse:
        customer = self.customers.find(request.customer_id)
        return GetCustomerResponse(customer.id, customer.name)
```

The three types usually sit side by side, so everything about one endpoint is in one place.

## Where the business logic goes

REPR does not say. MVC has the model, which holds the business rules. REPR has no such part and does not prescribe one.

You could write all the logic inside the handle method. For anything beyond a trivial application it is better to inject one or more services into the endpoint and keep the endpoint thin, so that it does little apart from translating between HTTP and those services. That choice is yours and sits outside the pattern.

## REPR and REST

REPR is not a REST pattern. It is not built around resources and does not define them. It only describes how an endpoint is structured. You can use it for REST-style resources and equally for RPC-style endpoints, where a route names an action instead of a resource.

To use it with REST, put the resource's schema inside the request and response types. For a `Customer` resource you might have a `GetCustomerRequest` holding the customer's id and a `GetCustomerResponse` holding the customer, or a link to the route where the customer can be fetched. A mapping tool such as AutoMapper can copy data between your resource types and the request and response types.

## Costs and when to skip it

- There are more files and types: up to three per endpoint.
- Behaviour that a controller used to apply to a group of actions, such as a shared filter, needs another home.
- For an application that renders views, MVC or a related pattern remains the natural fit. REPR is for APIs.
- A tiny API with a handful of routes can be plain route functions. Introduce endpoint classes when controllers start to bloat.

## Implementations

In .NET, the Ardalis.ApiEndpoints and FastEndpoints libraries both implement the pattern. Smith's article "MVC Controllers are Dinosaurs - Embrace API Endpoints" makes the full case for it.

Related: [MVC](mvc.md), [MVVM](mvvm.md), [MVP](mvp.md), [Data Transfer Object](data-transfer-object.md), [Mediator](mediator.md), [Command](command.md), [Single Responsibility Principle](../principles/single-responsibility-principle.md), [Explicit Dependencies Principle](../principles/explicit-dependencies-principle.md)

Source: <https://deviq.com/design-patterns/repr-design-pattern/>
