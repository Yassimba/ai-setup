# Automate

Implement the confirmed scenarios. The scenarios are the specification: keep their wording.

1. **Join the project's framework.** Check the declared dependencies for `behave` or `pytest-bdd`. A `features/steps/` tree with `environment.py` means behave.
   - Only a project with neither picks one, by who writes the Gherkin. Developers write it and domain experts review it: pytest-bdd, inside the pytest suite. The business writes the feature files: behave, which runs them directly.
   - On another stack, keep the scenarios and take the binding mechanics from that framework's docs.
2. **Bind the scenarios and watch the run fail**, for the reason its framework's section gives. Then write the smallest code that passes.
3. **Refactor** by **Glue**. Keep the scenario language as the user confirmed it.

A step you can only bind by changing its wording goes back to the user, and so does a new example you find on the way: ask for its outcome before you write it.

Done when every scenario has a recorded failing run before its passing one. Report that evidence and the open questions.

## Glue

- Organise step definitions by domain concept (`billing`, `authentication`), shared across features.
- Define only the steps a scenario uses.
- Reuse through plain functions and fixtures. A step never calls another step.
- Assert in every `Then`, on what a user or an outside system sees: a response, a message, a visible change of state. A `Then` that returns `False` passes.
- Keep business state inside its scenario. Hooks and wide-scoped fixtures hold technical setup only.
- Split a scenario that skips itself at run time.

## pytest-bdd

Needs version 8.0 or later for `Rule`, `datatable` and `docstring`.

- **A `.feature` file with no binding runs zero tests, silently.** Bind each file with `scenarios("<file>.feature")`. Confirm with `pytest --collect-only -q` that the test count grew. `pytest --generate-missing --feature <features> <step_defs>` lists unbound scenarios and undefined steps.
- **An empty step body passes.** Stub an unfinished step with `raise NotImplementedError`. Red is `StepDefinitionNotFoundError`, then `NotImplementedError`, then a failing assertion.
- A step is visible only from the binding test's module or a `conftest.py` at or above it.
- `@given` matches only `Given` steps, and likewise for `@when` and `@then`.
- Outline placeholders arrive as strings. Type them with `parsers.parse("{n:d}")` or `converters`.
- Tags become pytest markers. Register them in the ini file.

## behave

Needs version 1.3 or later for `Rule`.

- Red is the undefined-step snippet behave prints, then its `NotImplementedError`, then a failing assertion.
- **An import error in a steps module drops its steps, silently.** When defined steps show as undefined, run `behave --no-capture` and read the traceback.
- Steps load only from `features/steps/`, all of them globally. The same pattern registered twice raises `AmbiguousStep`.
- `use_step_matcher(...)` changes the matcher for every definition after it in the file.
- `context` is layered. Set business state in steps, where it ends with the scenario. What `before_all` or `before_feature` sets outlives it.
