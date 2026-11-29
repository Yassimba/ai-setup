# Model-View-Presenter (MVP)

Move all presentation logic out of the screen and into a presenter that drives the screen through an interface, so that logic can be unit tested without any UI.

MVP is a descendant of [MVC](mvc.md). It keeps the model and the view and swaps the controller for a presenter.

## The three parts

- **Model.** Data, business rules and behaviour: entities, services, repositories. It is the same as in MVC and knows nothing about the view or the presenter.
- **View.** Shows data and reports what the user did. It is passive on purpose: it renders what it is told to render and forwards every user action. It decides nothing.
- **Presenter.** Stands between the two. It asks the model for data, prepares that data for display, and sets it on the view. It also handles every user action the view forwards.

What sets MVP apart from MVC is the link between presenter and view. The presenter holds a reference to the view, typed as an interface. In MVC, presentation logic tends to be spread over controllers and views. In MVP it all sits in the presenter, and since the presenter only sees an interface, a test can hand it a fake view.

```mermaid
flowchart LR
    U([User]) -->|acts| V[View]
    V -->|forwards the action| P[Presenter]
    P -->|reads and updates| M[Model]
    P -->|sets values through the view interface| V
```

## The view interface

The view interface is the contract between screen and presenter. It contains only two kinds of member:

- a setter for each piece of data the screen shows, which the presenter calls,
- an event or callback for each user action, which the presenter listens to.

For an order list, the interface could be: set the list of orders, set a status message, and an event "refresh requested".

The concrete view is whatever the UI technology provides: a WinForms form, the code-behind of a web page, a Razor Page. It implements the interface, creates its presenter, turns a button click into the "refresh requested" event, and copies each value the presenter sets into the right control. It holds no other code.

## The presenter

The presenter receives the view interface and the model's services when it is constructed. It subscribes to the view's events. On start, and on each refresh request, it loads orders from the order service, sets them on the view, and sets a status message such as "12 orders loaded".

A sketch, with the test that the design makes possible:

```python
class OrderListPresenter:
    def __init__(self, view, orders):
        self.view = view
        self.orders = orders
        view.on_refresh = self.load          # the view calls this on a click

    def load(self):
        found = self.orders.recent()
        self.view.show_orders(found)
        self.view.show_status(f"{len(found)} orders loaded")


def test_load_puts_orders_on_the_view():
    view, orders = FakeView(), FakeOrders([order(1)])
    OrderListPresenter(view, orders).load()
    assert view.shown == [order(1)]
    assert view.status == "1 orders loaded"
```

The test needs no window, no browser and no UI framework. It runs in process and covers the presentation logic completely, because both collaborators of the presenter are interfaces that a test can replace.

## Two variants

Martin Fowler split MVP into two forms.

| | Passive View | Supervising Controller |
| --- | --- | --- |
| Logic in the view | None. The view has only simple setters and events | Simple data binding from view to model for plain display |
| What the presenter does | Reads the model and writes every single value on the view | Only the cases that binding cannot express |
| Testability | Highest: all presentation behaviour is reachable through the presenter | Lower: what the binding does is harder to test on its own |
| Cost | More repetitive code | Less code |

Current advice mostly prefers Passive View. The line is easy to hold: the presenter is fully tested, and the view is a thin shell that only renders.

## Where it comes from

MVP was first described at Taligent in the 1990s. Fowler's later split into Supervising Controller and Passive View is what made it widely known.

## MVP, MVC and MVVM

| | [MVC](mvc.md) | MVP | [MVVM](mvvm.md) |
| --- | --- | --- | --- |
| Go-between | Controller | Presenter | View model |
| How the view is updated | The controller chooses a view and renders it | The presenter sets values through the view interface | The view binds to the view model and refreshes itself |
| Link from go-between to view | The controller has no reference to the view | The presenter keeps a reference to the view interface | The view model has no reference to a view |
| How testable the UI logic is | Medium | High, with a fake view | High, the view model has no UI dependency |
| Fits best | Server-rendered web pages, REST APIs | WinForms, WebForms, Razor Pages, classic Android | WPF, WinUI, MAUI, Blazor, Angular, Vue |

Razor Pages in ASP.NET Core has nearly the MVP shape. Each page is a fixed pair: a `.cshtml` file as the view and a page model (its code file) in the presenter's role. In MVC, by contrast, any controller may render any view.

## Costs

Every screen needs an interface, a presenter and a view, and the Passive View form adds a setter for each value shown. On a platform with good data binding, [MVVM](mvvm.md) reaches the same testability with less hand-written wiring. For a screen with almost no logic, a view that talks to the model directly is simpler and good enough.

Related: [MVC](mvc.md), [MVVM](mvvm.md), [Observer](observer.md), [Dependency Inversion Principle](../principles/dependency-inversion-principle.md), [Separation of Concerns](../principles/separation-of-concerns.md), [Explicit Dependencies Principle](../principles/explicit-dependencies-principle.md)

Source: <https://deviq.com/design-patterns/mvp-pattern/>
