# Model-View-ViewModel (MVVM)

Put the state and behaviour of a screen in a view model that the screen binds to, so the screen updates itself and the UI logic can be tested without a UI.

## The three parts

- **Model.** The data, business rules and behaviour of the application: entities, services, repositories. It knows nothing about the view model or the view.
- **View.** The user interface. It does not contain code that says "now update this label". It declares **data bindings** instead: statements such as "this list shows `products`" or "this button runs `load_products`". When the bound value changes, the screen changes.
- **View model.** The model, adapted for one screen. It exposes values the screen can observe and commands the screen can run. It holds no reference to the view and has no idea how it is drawn.

## Data binding is the point

In [MVC](mvc.md) the controller renders a view. In [MVP](mvp.md) the presenter sets values on the view. Both push updates by hand. In MVVM a **binding engine**, supplied by the UI platform, keeps view and view model in step. The view model changes a value, and the engine updates the screen. The user types in a field, and the engine writes the value back. The view model never issues an update to the view.

```mermaid
flowchart LR
    M[Model] <-->|reads and updates| VM[View model]
    VM <-.->|binding engine keeps both in sync| V[View]
    U([User]) -->|gesture| V
    V -->|runs a command| VM
```

This only works on a platform that has a binding engine. Without one you would write the synchronisation yourself, and MVP is then the more honest choice.

## What a view model provides

1. **Observable values.** Each value announces when it changes, so the engine knows what to refresh. In .NET this is the `INotifyPropertyChanged` interface: every setter compares the new value with the old one and raises a "property changed" event carrying the property's name. Written by hand, that is repetitive code for every property.
2. **Commands.** A command is an object that wraps an action the user can trigger, such as a button click or a menu choice. It has two parts: the action to run, and an optional check that says whether the action is allowed right now, which lets the platform grey out a button. The well-known hand-written form in .NET is `RelayCommand`, an implementation of `ICommand`. Commands let the view bind a gesture straight to view model logic.
3. **Testability.** The view model depends on no view type, so ordinary unit tests can exercise all of it.

Toolkits remove most of the repetition. `CommunityToolkit.Mvvm` for .NET generates the change notification and the command objects from annotations on fields and methods. For a new project, a toolkit is strongly preferred over hand-written notification code.

## A product list, part by part

- **Model.** A product with an id, a name and a price, plus a product service that returns all products.
- **View model.** It holds three observable values: the list of products, the selected product, and a flag "is loading". It exposes one command, "load products". The command sets the flag, asks the service for the products, replaces the list and clears the flag.
- **View.** A button bound to the command, a progress bar whose visibility is bound to the flag, and a list bound to the products and to the selected product.

Ideally the view has no code of its own beyond creating itself and naming its view model (in XAML platforms, setting the `DataContext`).

A test builds the view model with a fake product service that returns one product, runs the load command, and checks that the list holds exactly that product. No UI framework is involved.

## Not only desktop platforms

John Gossman of Microsoft introduced MVVM in 2005 for WPF. It became the standard pattern wherever data binding is strong: WPF, WinUI 3, .NET MAUI, Xamarin and Knockout, and also these web frameworks:

- **Blazor.** The `@code` block of a `.razor` component plays the view model. Changing a property re-renders the component.
- **Angular.** The component class is the view model. The template binds to it with `{{ }}` and `[(ngModel)]`.
- **Vue.** The Options API object, or the `reactive` and `ref` values of the Composition API, are the view model. The template binds to them declaratively.

## MVVM, MVC and MVP

| | [MVC](mvc.md) | [MVP](mvp.md) | MVVM |
| --- | --- | --- | --- |
| Go-between | Controller | Presenter | View model |
| How the view is updated | The controller renders it by hand | The presenter sets values through the view interface | The binding engine does it |
| Link from go-between to view | None: a controller can render any view | Strong: the presenter keeps a reference to the view interface | None: the view model is unaware of the view |
| How testable the UI logic is | Medium | High, with a fake view | High, no UI dependency in the view model |
| Fits best | Server-rendered web pages, REST APIs | WinForms, WebForms, Razor Pages | WPF, WinUI, MAUI, Blazor, Angular, Vue |

## Costs

- It needs a binding engine. Do not build one to use the pattern.
- Bindings are declared in markup, so a misspelt binding often fails at run time and is harder to trace than a method call.
- A screen that only shows fixed data gains nothing from observable values and commands. Bind it to plain data, or render it directly.

Related: [MVC](mvc.md), [MVP](mvp.md), [Observer](observer.md), [Command](command.md), [Separation of Concerns](../principles/separation-of-concerns.md)

Source: <https://deviq.com/design-patterns/mvvm-pattern/>
