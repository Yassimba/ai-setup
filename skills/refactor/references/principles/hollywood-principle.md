# Hollywood Principle

Don't call us, we'll call you.

The name comes from what an actor hears after an audition. In software, your code is the actor: it does not decide when it runs. Something else, usually a framework, calls it at the right moment.

In the traditional style, your own code owns the flow of control. It starts, decides what happens next and calls everything else. Under the Hollywood Principle this is turned around. You write pieces that respond to events from outside, and the framework decides when each piece runs.

## Example: a web framework

In ASP.NET Web Forms, a page has handlers such as `Page_Load` and `Button_Click`. The developer fills in what should happen on those events. The developer does not write the code that runs the web server, accepts the request and decides which method to call. The framework does that and calls the handlers.

Python web frameworks work the same way. You register a function for a URL, and the framework calls it when a request for that URL arrives:

```python
@app.route("/orders")
def list_orders():        # you never call this yourself
    return render(orders.all())

app.run()                 # the framework takes over and calls you
```

## Example: plug-ins

Plug-in and extension systems depend on this principle. The host application offers events and hooks, which are named points where outside code can attach. The host calls into the plug-in whenever one of those points is reached. The plug-in never takes over the run of the whole application, so the host stays in charge and many plug-ins can live side by side.

## How it relates to other principles

It is closely tied to the [Dependency Inversion Principle](dependency-inversion-principle.md). A system built this way is said to use [Inversion of Control](inversion-of-control.md); Martin Fowler's article "Inversion of Control" describes the idea under that name.

Related: [Dependency Inversion Principle](dependency-inversion-principle.md), [Inversion of Control](inversion-of-control.md), [Explicit Dependencies Principle](explicit-dependencies-principle.md)

Source: <https://deviq.com/principles/hollywood-principle/>
