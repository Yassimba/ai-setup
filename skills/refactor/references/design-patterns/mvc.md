# Model-View-Controller (MVC)

Split a user-facing application into a model that holds data and rules, a view that shows them, and a controller that turns user input into work, so each part can change and be tested without the others.

## The three parts

| Part | Owns | Must not do |
| --- | --- | --- |
| **Model** | The data, the business rules and the behaviour of the application | Know how, or if, it is shown on screen |
| **View** | Turning the data it is given into something the user sees: an HTML template on the web, a window or form on the desktop | Hold logic beyond what display needs, or change the model itself |
| **Controller** | Receiving input, asking the model to act, and choosing the view that shows the outcome | Contain business rules |

The gain is [Separation of Concerns](../principles/separation-of-concerns.md). Rendering, business logic and input handling sit in three places. A new page layout does not touch a pricing rule, and a changed rule does not touch a template.

## How a request flows

```mermaid
sequenceDiagram
    actor User
    User->>Controller: input (click, HTTP request)
    Controller->>Model: do the work, fetch the data
    Model-->>Controller: result
    Controller->>View: render this data
    View-->>User: output
```

In a web framework the controller is the piece that maps an HTTP request to an action. Two typical actions for an order screen:

- **Show the list.** The controller asks an order service for recent orders, converts each into the shape the page wants, and hands that to the list view.
- **Place an order.** The controller passes the submitted form to the order service, then redirects the browser to the list.

In both cases the controller only coordinates. A healthy controller is thin. When a controller starts to calculate totals or check stock, that logic belongs in the model.

## What goes in the model

"Model" means more than data classes. In a well-structured application it covers the domain entities (objects with an identity and rules of their own), the services that carry out use cases, and the [repository](repository.md) abstractions that hide storage. None of it depends on a view or a controller.

The word "model" is also used for several different things in an MVC codebase: the domain model, the view model, the binding model (the shape of incoming input), the API model and the persistence model. Say which one you mean.

## View models inside MVC

Classic MVC hands domain objects straight to the view. That stops working as the application grows, because a screen often needs:

- data combined from several domain objects,
- values computed only for display,
- formatting, such as a currency string, that has no place on a domain entity.

The usual fix is a **view model**: a small object shaped for exactly one view. The controller maps the domain objects into it and passes it on. An order summary view model might carry the order number, the customer's name, a status label and the total as both a number and a formatted string.

This keeps the domain model free of display concerns, stops views from depending on how data is stored, and gives each view precisely the data it needs. The combination is sometimes called MVC + ViewModel. It is so widespread, above all in ASP.NET MVC and ASP.NET Core, that a production MVC web application without view models is rare.

For an application that only serves an API and renders no views, even this adapted form fits badly. [REPR](repr.md) is the alternative for that case.

## Where it comes from

MVC was created for Smalltalk-80 at the end of the 1970s. Web frameworks made it mainstream: Ruby on Rails, Django and ASP.NET MVC.

## MVC, MVP and MVVM

The three patterns are siblings. Each keeps the model apart from presentation. They differ in who sits between model and view, and in how the view gets updated.

| | MVC | [MVP](mvp.md) | [MVVM](mvvm.md) |
| --- | --- | --- | --- |
| Go-between | Controller | Presenter | View model |
| How the view is updated | The controller picks a view and renders it | The presenter sets values on the view through a view interface | The view binds to the view model and refreshes itself |
| Link from go-between to view | The controller holds no reference to a particular view instance | The presenter holds a reference to the view interface | The view model does not know a view exists |
| Role of a view model | Optional object that shapes data for one page | Not part of the pattern | Central: holds observable state and commands |
| How testable the UI logic is | Medium: the controller is easy to test, the view is not | High: test the presenter against a fake view | High: the view model has no UI dependency |
| Fits best | Server-rendered web pages, REST APIs | Traditional desktop and mobile UIs such as WinForms and older Android, in which the presenter can drive a concrete view object directly | Platforms with data binding: WPF, WinUI, MAUI, Blazor, Angular, Vue |

MVP also comes in two variants, Passive View and Supervising Controller. See [MVP](mvp.md). Commands and binding are covered in [MVVM](mvvm.md).

Real applications mix them. Many ASP.NET Core applications have an MVC structure on the server and something close to MVVM in the browser. Razor Pages in ASP.NET Core pairs one page with one code file, which is nearer to MVP than to MVC.

## When it is not worth it

MVC pays off when there is real input handling, real rules and more than one way to present them. A script that prints one report, or an endpoint that returns a single stored record, gains nothing from three layers. Start with a plain function and split it when the three concerns appear.

Related: [MVP](mvp.md), [MVVM](mvvm.md), [REPR](repr.md), [Repository](repository.md), [Data Transfer Object](data-transfer-object.md), [Separation of Concerns](../principles/separation-of-concerns.md), [Single Responsibility Principle](../principles/single-responsibility-principle.md)

Example: [Python](../python-patterns/patterns/structural/mvc.py), a product catalogue with a model, a console view, a controller and a small router that picks the controller for a path.

Source: <https://deviq.com/design-patterns/mvc-pattern/>
