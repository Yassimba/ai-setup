# Mutation testing

A mutation tool runs **Proof** by machine: it makes one small change to the code, a **mutant**, and reports whether a test went red. A mutant that every test passes on is a **survivor**. A mutant no test reaches (`no tests` in mutmut, `NoCoverage` in Stryker) counts as a survivor too.

## Run

- **Tool.** Use the mutation tool the project already has. Without one, take mutmut for Python, Stryker for JavaScript and TypeScript, cargo-mutants for Rust, PIT for Java. Run it without adding it to the project where the tool allows that; otherwise ask once before you add the dependency.
- **Commands.** Take every command and config key from the installed version's `--help` and its current documentation. What you remember is an older major version: mutmut 3 replaced the config keys of mutmut 2. Use the commands that print and exit. A browser such as `mutmut browse` is a terminal UI for a person.
- **Scope.** Mutate the application code in scope, and select only its unit tests to run against the mutants. A mutant that only a higher test kills is a gap at the base of the pyramid.
- **Blind spots.** Find out what the tool leaves unmutated before you trust a clean result. mutmut 3 mutates only code inside functions, so module-level and class-level code has no result either way. List the unmutated code in scope in the report.
- **Record** the mutants made, killed and surviving before you change a test.

## Survivors

Read each survivor's diff and sort it. Then rerun the tool on that file: the survivor is gone, or it is in the report.

| The survivor shows | Do this |
| --- | --- |
| A case no test has: a branch, a boundary, an error | Add it to the method's case list and write its test, at the lowest type that can prove it |
| A weak assertion: a test runs the line and never checks what it produced | Tighten the test, as **Assertions** says |
| Code no caller needs | Remove it, as a round under **Refactoring** |
| An equivalent mutant: every caller sees the same answers as before | Leave it, and put it in the report with the reason |

**Kill a mutant through the public interface**, with an input a caller could send and the assertion a reader would ask for. A mutant that only an assertion on an internal detail could kill is equivalent for callers: it goes in the report.

**A survivor leaves by a test or by the report.** A mutant you exclude with a pragma or an ignore rule is listed in the report with its reason.

## Tests that kill nothing

Find the unit tests in scope that kill no mutant of their own:

- **Where the tool reports which tests killed each mutant,** list every test that kills no mutant, or kills only mutants another test of the same or a lower type also kills.
- **Where it reports only killed or survived,** as mutmut does, **leave one out**: deselect the test, rerun the mutants of the code it reaches, and compare the survivors. A test whose absence adds no survivor kills nothing of its own. Do this for each test you suspect: one whose assertions you had to tighten above, or one that looked like a duplicate in **Push down**.

Give each a **verdict**:

- **Removed**, when each of its assertions has a named test that proves it. It goes through **Proof** like any other removed test.
- **Stays**, when it asserts something the tool leaves unmutated, such as configuration, wiring or module-level code. Name what.
