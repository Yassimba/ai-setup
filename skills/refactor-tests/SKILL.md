---
name: refactor-tests
description: Bring a file, class or branch's tests up to the rules for each test type, and cover every case. Run it with what to refactor, such as a file or a PR.
disable-model-invocation: true
---

# Refactor tests

The **scope** is what you were asked to write or refactor tests for: a file, a class, or a branch's changes. Commands here are written for pnpm, Vitest and Playwright; use the project's own where they differ.

The tests form a [**test pyramid**](https://deviq.com/testing/testing-pyramid/): many fast unit tests at the base, fewer integration tests above them, and the fewest end-to-end tests at the top. Every step below serves it. Each **test type** has a place in the pyramid and a file in `references/`, listed here from the base up:

| Layer       | Test type                                     | File                           |
| ----------- | --------------------------------------------- | ------------------------------ |
| Unit        | Pure functions                                | `references/pure-functions.md` |
| Unit        | Services (fakes at the edge)                  | `references/services.md`       |
| Integration | Database round trips (a repository's tests)   | `references/round-trips.md`    |
| Integration | Route handlers                                | `references/route-handlers.md` |
| End-to-end  | Browser tests (a real browser, the whole app) | `references/browser.md`        |

Web component tests sit beside route handlers and have no file here. **Push down** and the speed table apply to them, and those that stay are left as written.

**Browser tests are refactored only where they already exist.** In a project with no Playwright and no browser test files, write no browser test, add no Playwright dependency or config, and leave `references/browser.md` unread. A case only a browser could prove goes in the report as untested.

## Steps

Each test is polished once, at its final place in the pyramid, so work in this order. Steps 2 to 5 change code in **rounds** (**Refactoring**).

1. **Baseline.** Measure the base commit as **Measuring** in `references/speed.md` says. Done when the suite's CPU time, its test count and one category table per package in scope are recorded, with the **shortcuts** in scope that `references/landmines.md` finds.
2. **Push down.** Done when every test in scope outside `references/pure-functions.md` has a **verdict**, and the **pyramid check** holds.
3. **Rules and cases.** Read the file of each test type in scope. List the cases for each public method before you write or move a test, then tick each one off against a named `it`. Done when both hold:
   - Every test in scope whose type has a file follows every rule of that file, **Examples** and **Assertions**, with the file's naming and shape.
   - Every public method of the code in scope has tests, and every case its type's **Cases** list names has a test of its own, at the lowest type that can prove it. A case with no test is a gap, whatever else passes.
4. **Mutate.** Run a mutation tool over the unit tests in scope, as `references/mutation.md` says. Done when every **survivor** in scope is killed by a test or is in the report with its reason, and every unit test in scope that kills no mutant has a **verdict**.
5. **Speed.** Measure again, and fix as **Fixing** in `references/speed.md` says. Done when every test, file and the suite is within its budget, or is in the report with its cause.
6. **Check.** Done when `pnpm format`, `pnpm lint` and `pnpm test` pass, and the tests also pass shuffled (`pnpm vitest run --sequence.shuffle <file>` in the test's package) and one at a time. Browser tests run as **Running** in `references/browser.md` says. Run `references/landmines.md` again: the scope's tests hold no shortcut.
7. **Report.** Done when every item of **Report** is written, or marked as none.

## Push down

Push every test as far down the pyramid as it can go. Be aggressive: a test stays high only for what the table below says only its type can prove. A test moves down in this order: browser, route handler or web component, service, pure function. A round trip moves only what its row says, to a pure function. For each test in scope that isn't a pure-function test, try the lowest type first and stop at the first that can prove what the test checks. Write a one-line **verdict** for it in your working notes: _stays_ (what only this type proves), _moves_ (to which type) or _removed_ (the lower test that covers it).

| Type          | Stays here                                                                  | Moves down                                        |
| ------------- | --------------------------------------------------------------------------- | ------------------------------------------------- |
| Browser       | One journey per critical flow, and what needs a real browser                | Edge cases and logic, to route or component tests |
| Route handler | Each status code once, each outside service's wiring, each follow-up effect | Every further reason for a status                 |
| Service       | Each outcome once, and what lands in the fakes                              | Decisions, to pure functions                      |
| Round trip    | SQL behaviour, filter edges and locks                                       | Row mapping written in TypeScript                 |
| Web component | Rendering and interaction                                                   | Formatting and state logic                        |

**Extract to test.** Pull out a small pure function when the code holds a real decision (a branch, a calculation, a parse) and the function gets a name from the domain. Move the code unchanged, under **Refactoring**, and keep it reachable through its module's real interface: a pass-through or a private helper made public only for a test stays where it is. When a test can only move by changing logic, its verdict is _stays_.

**Remove duplicates.** A test whose every assertion a test of the same type or a lower one already proves is removed, highest first. Search every test that exercises the code in scope. Change and delete only tests in scope, and report an out-of-scope duplicate with the lower test that covers it.

**Proof.** A test moves or goes only after the proof, one check per thing it asserted:

1. Name the lower test that covers it, writing that test first if it doesn't exist yet.
2. Temporarily break that behaviour in the code, and confirm a remaining test goes red.
3. Revert the break.

With no red test, the verdict is _stays_ until a lower test goes red on that break.

**Pyramid check.** Add up the **Tests** column of each package's category table by layer: the package has more unit tests than integration tests, and more integration tests than end-to-end tests. A layer that outnumbers the one below it is an inverted pyramid: push more of its in-scope tests down, and put what remains in the report with the cases that keep it there.

## Examples

Each test holds one **example**, which differs from its neighbours in one visible way, and that difference is what the test is about. A test that checks several examples is split, one `it` each.

## Assertions

Write one `expect` per thing a test checks, in the order a reader asks about them: what came back, then each effect. Each failure then names the one thing that broke. Compare each thing whole (`toEqual` on the whole value), and keep unrelated values out of a shared array:

```ts
expect(response.status).toBe(201);
expect(await response.json()).toEqual({
  id: expect.stringMatching(UUID),
  total: 1200,
});
expect(payments.charges).toEqual([{ amount: 1200, currency: "gbp" }]);
```

Write out every value the test can know: an error message, a URL built from an ID it has, a time it set. Match a value it can't know (a generated ID, a token, a session URL) by its **pattern**: `expect.stringMatching(/^[0-9a-f]{64}$/)` for a 32-byte hex token, a UUID pattern for an ID. A pattern fails on an empty string, a wrong format or a value in the wrong field, where `expect.any(String)` passes them all.

On a page, a browser test uses Playwright's auto-retrying assertions instead of `toEqual` on a value it has read (**Auto-retrying assertions** in `references/browser.md`).

## Refactoring

A refactor keeps the code's **semantics**: every caller sees the same answers, errors, writes and calls as before. Within that, change anything: tests and application code alike, interfaces as well as implementations (rename, move, split, merge, extract a pure function, change a signature and every caller with it).

**Split** big files as part of the refactor: above all, move helper functions out of the class or file that uses them into modules grouped by what they are about (an order's state changes in one, the text of its emails in another), each module with its own test file. Each module then has one subject, and its tests read as its list of cases. A split is a round like any other, priced first (**Fixing** in `references/speed.md`).

Work in **rounds**: one change at a time, then `pnpm lint` and `pnpm test`, green before the next round. A test that goes red after a round means the round changed behaviour: undo it and take a smaller step.

A change of behaviour (a bug found, a case handled differently) is outside the refactor: report it, and leave the code as it behaves today, with a test that pins today's behaviour. Next to it, write the test for the right behaviour, red, and skip it (`it.skip`, Vitest's `xit`), named for the bug, so the fix only has to unskip it and delete the pin:

```ts
it("a negative amount (today: £-5)", () => {
  expect(formatPounds(-500)).toEqual("£-5");
});

it.skip("a negative amount (bug: should read -£5)", () => {
  expect(formatPounds(-500)).toEqual("-£5");
});
```

## Report

The first two items go in your final summary and in the PR description, the rest in your final summary. On the PR, add them as a `## Test speed` section, or replace that section when it exists: `gh pr edit` on an open PR, and the description itself when you open one.

- The category table of each package, before and after.
- Each test moved or removed, and the test that now covers it.
- Suite CPU time and test count, before and after.
- The slowest ten tests and files, before and after.
- Each test or file still over budget, with its time, its cause and the change that would fix it.
- Each change of behaviour left unmade: a bug with its pin and its skipped test, a speed fix that would change behaviour.
- Each case left untested, and why.
- Mutants made, killed and surviving, before and after, and each survivor left with its reason.
- Each shortcut found, and the ones left: in application code, or outside the scope.
- Each inverted layer of the pyramid, with its test counts and what keeps it there.
- Duplicates outside the scope, each with the lower test that covers it.
- Slow tests outside the scope or owned by another runner, left as they are.
- Each file whose tests share a fixture.
- Whatever a type's file sends to the report.
