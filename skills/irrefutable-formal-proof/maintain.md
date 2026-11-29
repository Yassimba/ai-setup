# Maintain a verify skill

When the code changes and the verification does not, a check can keep passing while it describes code that no longer exists. That stale pass is the dangerous case, because it looks like a proof. This branch covers the changes that skipped the project's verify skill: merges, edits made without it, and drift across many commits.

Each check ends in one outcome, and you say which:

- **in sync**: no change since the sync commit alters what the check describes, and the check passes.
- **updated**: the code changed, the verification now describes the new code, and the check passes.
- **bug**: the verification describes the current code, and the code breaks the property. This is a finding about the code.
- **blocked**: the check could not be brought back in line or could not run. Say exactly why.

A check can be both updated and bug.

## Pass

1. **Find the checks.** A verify skill has no fixed name, so find it by what it does: a project skill that runs a model checker, a prover, or another verifier against named code. For each check, collect the property, the code it covers, the bounds and assumptions, the command, and the sync commit. If the skill records no sync commit, use the last commit that changed the verification files, and say that you did. If no verify skill exists, follow [`create.md`](create.md) instead.

2. **Run it as it is**, before you change anything. A pass tells you only that the old description still holds. A failure can be drift or a bug, and you decide which in step 5.

3. **Read every change to covered code** from the sync commit to now. Covered code that was renamed, split, or moved is still covered. New code that touches the state a check guards, such as a new function that writes the same fields, is covered too. Sort each change:
   - **No effect.** It alters nothing that the verification describes. Judge this against the model or harness, not the commit message.
   - **The verification no longer describes the code.** One indivisible step is now two, a branch was added or removed, a check moved, a new path reaches the guarded state, or a value has a different range. The model or harness must change.
   - **The promise changed on purpose.** Evidence in the change says so: the doc comment, the tests, the changelog, or the commit message. The property must change, and you cite that evidence.
   - **The promise may be broken.** The code changed and no evidence says the promise did. Treat a failure that follows as a bug candidate.

4. **Update from the code, not from the result.** Write the update before you rerun, so that what makes the check pass cannot shape it. Each changed part points again to code that a reviewer can open. Change a property only for a promise that changed on purpose, and record the old wording, the new wording, and the evidence. Keep the bounds unless the change makes them wrong, and report any bound you reduce.

5. **Rerun and judge each result.**
   - **Pass:** the description may have lost the ability to fail. Break the new code the way the property guards against, and confirm that the check catches it. When the verify skill has a conformance check, record a fresh run of the new code and check it too, as [`references/everystate.md`](references/everystate.md) shows. A trace recorded before the change says nothing about the code after it.
   - **Fail:** read a TLA+ result with [`chart.md`](chart.md). Replay the counterexample against the real code, step by step. If a step cannot happen in the code, the verification is wrong: fix it and say what was wrong. If every step can happen, it is a bug. Name the commit that introduced it, tell the counterexample as steps in the code's own words, and state the harm in one sentence. A cheap test or reproduction against the real code goes in the report as evidence, not into the product code. A recorded run that the conformance check rejects is such evidence.

6. **Update the verify skill:** the covered code, the commands, the bounds, the assumptions, and the sync commit, set to the commit you checked. A blocked check keeps its old sync commit. Then follow the verify skill once as the next agent would.

## Report

For each check, give the outcome, the commits you read, what changed in the verification and why, the break that showed the updated check can still fail, and what the verification still does not cover.

Say outright which failures were drift in the verification and which were bugs in the code. For a check that passed before you updated it and fails after, say that the old pass was on a stale description.

Put the verification updates in a change of their own, separate from any product fix.
