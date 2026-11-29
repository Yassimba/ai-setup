# Landmines

[landmines](https://github.com/interfere-inc/landmines) is a set of Oxlint rules that find the
**shortcuts** that turn a test green without proving anything: module mocks, fixed sleeps,
retries, raised timeouts, assertions behind a branch, swallowed failures. Each message says what
to do instead. It reads `.js`, `.ts`, `.jsx`, `.tsx` and the script of `.vue` files.

Its rules agree with the test types here: a fake class at the edge, an observation-only spy and
`expect.poll` on a fake all pass.

## Tools to install

Two npm packages, on Node 22.18 or later. Name both to the user before you install them.

| Package                | What it is                                    |
| ---------------------- | --------------------------------------------- |
| `oxlint`               | The linter that runs the rules, 1.81 or later |
| `@interfere/landmines` | The rules                                     |

A repo whose `.oxlintrc.json` already extends a landmines configuration needs nothing installed:
`pnpm lint` reports the shortcuts.

## Running

The run leaves the repo unchanged: the tools live in a scratch directory.

1. In an empty scratch directory, write `{"private":true}` to `package.json` and install both
   packages (`npm install -D oxlint @interfere/landmines`).
2. Write `audit.json` beside it. Oxlint resolves the plugin from the config's directory, and
   `plugins` and `categories` switch Oxlint's own rules off, so every finding is a shortcut.

   ```json
   {
     "extends": ["./node_modules/@interfere/landmines/configs/recommended.json"],
     "plugins": [],
     "categories": { "correctness": "off" }
   }
   ```

3. From the repo root, run it over the files in scope. Give generated directories as
   `--ignore-pattern`; ignore patterns in a config outside the repo do not apply.

   ```sh
   <scratch>/node_modules/.bin/oxlint -c <scratch>/audit.json -f json <scope> > <scratch>/out.json
   ```

4. Read each finding from `diagnostics[]`: the rule in `code`, the fix in `message`, the place in
   `filename` and `labels[0].span.line`.

## Fixing

Each shortcut is fixed in step 3, as the rule of the test's type says: a `vi.mock` or a `vi.fn`
with an implementation becomes a fake, a sleep becomes a wait on the thing waited for. A shortcut
in application code (`no-silent-catch`) is a change of behaviour: it goes in the report.

## Adding it to the repo's lint

Only when the user asks.

1. Install both packages as dev dependencies with the repo's package manager.
2. Add `./node_modules/@interfere/landmines/configs/recommended.json` to the `extends` of the
   repo's `.oxlintrc.json`.
3. Freeze the shortcuts outside the scope with the **ratchet**: a rule's `allow` option maps a
   file to its exact count of findings. More findings fail, and fewer fail too, with a message to
   lower the entry, so the list only shrinks.

   ```json
   {
     "rules": {
       "landmines/no-fixed-sleep": ["error", { "allow": { "src/legacy/slow.test.ts": 2 } }]
     }
   }
   ```

   The README's Allowlists section names the rules that take `allow`. `no-test-doubles` is not
   among them: turn it off for those files with an Oxlint `overrides` entry.

The `pedantic`, `style` and `restriction` configurations are house style (file sizes, blank
lines, comments) and report thousands of findings on a repo written another way.
