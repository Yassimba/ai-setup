# Tell, Don't Ask

Tell an object to do something; do not query its state and then act on the answer.

Tell, Don't Ask (TDA) is about where a decision lives. Reading an object's state through its accessors is allowed. Using what you read to make a decision outside the object is the problem. If a decision depends only on the state of one object, that object should make it.

## How to spot a violation

Look for code that reads one or more properties of an object and then calculates or decides something from them.

- It is worst when the same calculation appears in many places, because that also breaks [Don't Repeat Yourself](dont-repeat-yourself.md).
- It can still be a design flaw when it appears only once in the codebase today.
- Magic numbers and business rules end up spread through the code that reads the state. They belong inside the object, or should be passed into it as a named value, such as an alert threshold.

Two antipatterns are close relatives. Flags Over Objects is code that branches on flags where an object with its own behaviour would do. An Anemic Domain Model is made of objects that hold data but have no behaviour, so all their logic sits in the code around them.

## Example

A service watches CPU monitors and raises an alert when one runs hot.

Asking. The caller reads the value and applies the rule itself. The number 90 is a magic number that lives in the caller:

```python
class CpuMonitor:
    def __init__(self):
        self.value = 0


def check(monitors):
    for monitor in monitors:
        if monitor.value > 90:
            send_alert(monitor)
```

First step. The threshold moves into the monitor. If this were the only place that compared the value, the step might not be worth it. Once the comparison is repeated, gather it into the class. The caller still asks a question and acts on the answer, so this is still asking:

```python
class CpuMonitor:
    def __init__(self, alert_threshold):
        self._alert_threshold = alert_threshold
        self.value = 0

    @property
    def exceeds_threshold(self):
        return self.value >= self._alert_threshold


def check(monitors):
    for monitor in monitors:
        if monitor.exceeds_threshold:
            send_alert(monitor)
```

Telling. The monitor now owns the decision and the reaction. The caller only tells it to take a sample:

```python
class CpuMonitor:
    def __init__(self, alert_threshold, on_alert):
        self._alert_threshold = alert_threshold
        self._on_alert = on_alert
        self.value = 0

    @property
    def exceeds_threshold(self):
        return self.value >= self._alert_threshold

    def sample(self):
        if self.exceeds_threshold:
            self._on_alert(self)


def check(monitors):
    for monitor in monitors:
        monitor.sample()
```

The alert is passed in as a function (`on_alert`). The monitor is responsible for raising the alert but knows nothing about how alerts are sent, so it stays loosely coupled to whatever alert mechanism the system uses.

## Do not overdo it

"Don't ask" does not mean removing every way to read an object's state. Asking is fine when the answer is not used to decide something about that object, for example to display a value. When the answer does drive such a decision, the decision and the behaviour that follows most likely belong inside the object.

Related: [Encapsulation](encapsulation.md), [Don't Repeat Yourself](dont-repeat-yourself.md), [Parse, Don't Validate](parse-dont-validate.md), [Make Illegal States Unrepresentable](make-illegal-states-unrepresentable.md)

Source: <https://deviq.com/principles/tell-dont-ask/>
