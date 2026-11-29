# Dependency Inversion Principle (DIP)

High-level modules must not depend on low-level modules; both depend on abstractions. Abstractions must not depend on details; details depend on abstractions.

A high-level module holds the rules of the application, for example "an order above its credit limit is rejected". A low-level module does technical work, for example running a SQL query or sending an email. An abstraction is usually an interface: a description of what a collaborator can do, without saying how.

## The problem

The most common way to write code is for each module to name the concrete modules it uses, and for those to do the same. Such code has too few layers of abstraction. Every module refers directly to the modules below it, so the whole system is tightly coupled: no part can be changed, replaced or tested without the parts underneath.

## Without the principle

Take a form with a button. Clicking it runs an event handler. The handler creates an object from the business logic layer and calls a method on it. That method creates an object from the data access layer and calls a method on it. That method runs a database query.

```csharp
public class OrderForm
{
    void OnSubmitClicked()
    {
        var service = new OrderService();   // UI creates business logic
        service.Place(_order);
    }
}

public class OrderService
{
    public void Place(Order order)
    {
        var store = new SqlOrderStore();    // business logic creates data access
        store.Insert(order);                // which talks to the database
    }
}
```

The dependencies run UI → business logic → data access → database. They are transitive: the form depends on the database because everything between them does. So everything in the system is tied to the database.

The cause is that each class creates its collaborators itself. Steve Smith's phrase for this is "new is glue": every `new` glues the calling code to one concrete class. Calls to static methods have the same effect.

## With the principle

The fix usually starts with new interfaces.

The form now has a private field whose type is an interface. The click handler calls a method on that field and contains no `new`. The object behind the interface is handed to the form when the form is created. Handing a class its collaborators from outside is called dependency injection.

The business logic class is treated the same way. If it needs to store data, it lists the interfaces it depends on as constructor parameters, where they are visible to every caller. One of them can be a repository, an interface that hides how objects are stored and loaded. Its methods contain no `new` and no static calls either.

```csharp
public interface IOrderStore
{
    void Insert(Order order);
}

public class OrderService : IOrderService
{
    private readonly IOrderStore _store;

    public OrderService(IOrderStore store) => _store = store;

    public void Place(Order order) => _store.Insert(order);
}

public class OrderForm
{
    private readonly IOrderService _service;

    public OrderForm(IOrderService service) => _service = service;

    void OnSubmitClicked() => _service.Place(_order);
}
```

`OrderService` no longer knows that SQL exists. `SqlOrderStore` implements `IOrderStore`, so the detail now depends on the abstraction. That reversal of direction is the inversion in the name.

## What it gives you

The system becomes loosely coupled, modular and easy to test. A test can pass a fake `IOrderStore` and check the business rule without a database.

At a larger scale, the principle moves a design away from the traditional layered architecture that is centred on the data and where everything points at the database. It moves towards an architecture centred on the domain, the business rules, and it prepares the ground for Domain-Driven Design. Projects that make this shift become much easier to maintain.

Related: [Explicit Dependencies Principle](explicit-dependencies-principle.md), [Hollywood Principle](hollywood-principle.md), [Inversion of Control](inversion-of-control.md), [SOLID](solid.md)

Source: <https://deviq.com/principles/dependency-inversion-principle/>
