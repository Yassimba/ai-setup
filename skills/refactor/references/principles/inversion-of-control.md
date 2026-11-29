# Inversion of Control (IoC)

The framework controls the flow of the application; the application does not.

Inversion of Control describes a system that follows the [Hollywood Principle](hollywood-principle.md). In ordinary code, your program is in charge: it starts and calls library functions when it wants. With IoC the roles are swapped. A framework is in charge, and your code plugs into it in one of two ways:

- it handles events that the framework raises, or
- it fills extension points that the framework offers.

The framework then calls your code when it is time.

## IoC containers

The same inversion applies to how objects get their collaborators. A class does not build what it needs. Something outside builds it and hands it in. Handing a dependency in from outside is called dependency injection.

An IoC container, also called a dependency injection (DI) container, is a specialised factory that does this for you. You tell it which implementation belongs to which interface. When you ask it for an object, it creates that object and everything the object needs. Autofac and Unity are well-known containers for C#. See also the [Dependency Inversion Principle](dependency-inversion-principle.md).

## Example

A task processor runs a task through a task service. The processor contains no concrete service. It only knows that it needs something with a `perform_task()` method. The main program chooses the implementation and passes it in.

```python
class TaskService(Protocol):
    def perform_task(self) -> str: ...

class ReportTaskService:
    def perform_task(self) -> str:
        return "report built"

class TaskProcessor:
    def __init__(self, service: TaskService):   # constructor injection
        self._service = service

    def process(self) -> str:
        return self._service.perform_task()

def main() -> None:
    service = ReportTaskService()        # a container would do these two lines
    processor = TaskProcessor(service)
    print(processor.process())
```

The parts:

- `TaskService` is the interface: anything with `perform_task()`.
- `ReportTaskService` is one concrete implementation.
- `TaskProcessor` depends on the interface and receives an implementation through its constructor.
- `main` creates the service and gives it to the processor. In a real application a container would do this wiring.

The flow at run time:

1. The main program creates the service and the processor, and injects the service into the processor.
2. The main program asks the processor to process.
3. The processor calls `perform_task()` on the service it was given.
4. The service does the work and returns the result to the processor.
5. The processor returns the result to the main program.

```mermaid
sequenceDiagram
    participant Main as Main program
    participant Processor as TaskProcessor
    participant Service as TaskService

    Main->>Service: create
    Main->>Processor: create, passing the service
    Main->>Processor: process()
    Processor->>Service: perform_task()
    Service-->>Processor: result
    Processor-->>Main: result
```

Control is inverted because `TaskProcessor` neither creates nor manages its dependency. The decision about which service to use has moved out of the class to whoever builds it. To use another service, or a fake one in a test, you change the wiring and leave `TaskProcessor` alone.

Related: [Hollywood Principle](hollywood-principle.md), [Dependency Inversion Principle](dependency-inversion-principle.md), [Explicit Dependencies Principle](explicit-dependencies-principle.md)

Source: <https://deviq.com/principles/inversion-of-control/>
