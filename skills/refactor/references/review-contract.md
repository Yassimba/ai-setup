# Review contract

Review the code you were given and leave it unedited. Read the implementations, their callers and their tests, and answer your topic's question for that scope. A problem that belongs to another topic gets one line that names the topic.

Judge the code against a **greenfield** design: what you would write today, from scratch, knowing every requirement the current code meets. The current structure is evidence of requirements, never a constraint. Weigh every finding by the **cognitive load** it removes: the concepts, files, call hops and special cases a maintainer must hold in mind. The performance topic also weighs **resource cost**: the compute, memory and I/O the code spends as its input grows.

## Findings

Number the findings. Each starts with its **behaviour line**: one line on what a user or caller will see.

| Label | Content |
| --- | --- |
| **Behaviour: unchanged** | What callers observe stays the same |
| **Behaviour: changed** | The affected case, as `current outcome → proposed outcome` |
| **Behaviour: uncertain** | What is still unverified |

Example: **Behaviour: changed:** Invalid config uses defaults → startup fails with an error.

A bug fix is a behaviour change.

Then give:

- **Evidence:** the `file:line` ranges, the problem, and the callers it affects.
- **Change:** the remedy, why this design, and anything that has to happen first.
- **Payoff:** the cognitive load or resource cost removed, against the full cost of the change: callers, tests, dependencies, files and new concepts. Line counts only support the case.
- **Preservation:** why the behaviour line is true, covering errors, ordering, serialization and side effects.
- **Check:** the test or command that fails if the behaviour line is false. Say whether you ran it or only propose it.
- **Risk:** what you assumed and could not confirm.

Close each finding with **Before**, the source as it is, and **After**, the replacement, in fenced blocks tagged with the language. Include the call sites that change. Mark anything left out or only sketched.

## Coverage

End with a table that accounts for every area you were given against your topic's completion criterion: proposed, kept with its reason, or unresolved. List any area you did not read as a gap.

A review with no findings is a valid result. Its table still accounts for the whole scope.
