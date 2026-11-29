# everystate: run the check and conform the code

`everystate` is a TLA+ model checker with TLC's command line, output, and exit codes, as one npm binary. It needs no Java, so a verify skill can run it with one pinned command. It also checks a recorded run of the real code against the spec, which is **trace conformance**.

Pin the version in every command that a verify skill keeps. The commands and tables here match `0.4.2`. The chart command runs the same version.

## Run the check

```sh
npx everystate@0.4.2 Spec.tla                    # reads Spec.cfg next to it
npx everystate@0.4.2 -config Broken.cfg Spec.tla # another configuration of the same spec
npx everystate@0.4.2 -json Spec.tla              # one JSON object on the last line of stdout
```

| Exit | Meaning |
|---|---|
| 0 | every reachable state checked, nothing found |
| 10 | an `ASSUME` is false |
| 11 | deadlock: a state with no next step |
| 12 | an invariant is violated |
| 13 | a liveness property is violated |
| 150 / 151 | the spec / the `.cfg` does not parse |

The JSON object has `status` (`ok`, `invariant`, `liveness`, `deadlock`), the state counts, and on a failure `name` and `trace`: the shortest list of `{action, state}` steps that reaches it.

- `-workers auto` searches on every core, with the same results.
- `-simulate num=10000` checks random behaviours when the model is too large to enumerate. A pass then covers only the behaviours generated, so report it as a sample.
- `everystate pcal Spec.tla` translates a PlusCal algorithm in the module.
- TLAPS proofs are out of its reach. A promise that must hold at every size takes a proof.

Keep the broken variant that shows the property failing as a second `.cfg` when a constant can switch the guard off, such as `Idempotent = FALSE`. The verify skill then runs both: the real config exits 0, the broken one exits 12.

## Conform the code to the model

A pass says the model keeps the promise. Trace conformance says the running code took only steps that the model allows, on the runs recorded. It turns "true to the code" from a review into a check.

```sh
npx everystate@0.4.2 conform -trace run.jsonl Spec.tla   # reads Spec.cfg
```

### Record

Log one JSON line for each step of the model, at the place in the code where the step takes effect, with the model's action and variable names. Write the lines in the order the steps happened. With several processes, write through one ordered log, or log per process and check each process alone with `-hidden`.

```ts
export function observe(action: string | null, state: Record<string, unknown>) {
  if (TRACE) appendFileSync(TRACE, JSON.stringify({ action, state }) + "\n");
}
// In the server:  observe("Handle", { charges: await countCharges(key) });
```

The recorder is test tooling. It enters product code only when the user agrees, as any product change does. Where they decline, record from an integration test that wraps the calls.

Feed the recording from an integration test that exercises the failures the model includes: retries, timeouts, lost replies.

### The trace

JSON Lines, or one JSON array of the same objects. The first observation is the initial state. Each observation may have:

| Key | Meaning |
|---|---|
| `action` | the spec action that happened. Left out: any action. |
| `params` | the action's arguments, `["w1"]` in order or `{"w": "w1"}` by name, for `Lease(w)` under `\E w \in Workers` |
| `state` | values of some or all variables after the step. A variable left out is unconstrained. |

Other keys, such as `ts`, are ignored, so observations can sit in an ordinary structured log.

Log the variables the promise is about, and name the action. The fewer variables logged, the more runs conform.

The spec's own type decides how a JSON value is read:

| JSON | matches the TLA+ value |
|---|---|
| `true`, `3`, `"abc"` | the boolean, the integer, the string |
| `"w1"` | also the model value `w1` |
| `[1, 2]` | the sequence `<<1, 2>>` in order, or the set `{1, 2}` in any order |
| `{"a": 1}` | the record `[a |-> 1]`, or a function with string, model-value, or integer keys |
| `{"a": 1, "...": 0}` | a record or function with at least `a |-> 1`: one process logging its own entry |
| `null`, `1.5` | nothing |

### Options

| Option | |
|---|---|
| `-hidden N` | up to N unlogged steps may happen before each observation. Default 0: every step is logged. |
| `-stutter` | an observation without `action` may be a snapshot of an unchanged state. Use it for logs that sample state. |
| `-behavior` | also print one full behaviour of the spec that matches |
| `-json` | the result as one JSON object: `status`, `failed`, `lastMatched`, `nearest`, `enabled`, `hints` |
| `-limit N` | cap on the spec states tracked at once. Default 100000. |

### Read the result

| Exit | Meaning | Outcome |
|---|---|---|
| 0 | the trace is a behaviour of the spec | the code matched the model on this run |
| 20 | the report names the first line that the spec cannot match | the code took a step the model forbids: decide against the code which side is wrong |
| 12 | the spec allows the run, and the run breaks an `INVARIANT` | the model describes the code, and the code breaks the promise: a bug, with the recording as the repro |
| 21 / 22 | the trace is malformed / too many candidate states | no verdict: fix the recording, or log more variables |

On exit 20 the report gives the line, the values before the step, and each step the spec allows there. Retell it in the code's words: "the model says the second `Handle` leaves `charges` at 1, the code made it 2."

When the report hints that `-hidden` or `-stutter` would match, the log misses steps or repeats them. Fix the logging, and keep the check strict.

A conforming trace covers the runs recorded, on the variables logged. Report it as a test that sits next to the model check, and name the runs.
