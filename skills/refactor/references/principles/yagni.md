# YAGNI (You Aren't Gonna Need It)

Implement something when you actually need it, never when you only foresee needing it.

Also said as "You Ain't Gonna Need It". It became known as one of the key principles of Extreme Programming. The common wording: "Always implement things when you actually need them, never when you just foresee that you may need them."

Example: the application sends email. You expect to need SMS one day, so you are tempted to build a general notification framework now. YAGNI says to build the email sender, and to build the framework when SMS is really asked for.

## Why

- **Less work.** Work that turns out to be unnecessary is never done. That raises productivity and keeps the product simple.
- **Features cost more than their first build.** Each one must be developed, then maintained, and users must learn it and find their way around it. A feature nobody needs is a large source of waste.
- **You will know more later.** The feature you were sure about often proves unnecessary. When it is needed after all, you understand its use better than you could have guessed early in the project, and you design it better.

## Like just-in-time manufacturing

A just-in-time (JIT) factory does not stock parts based on a guess about demand. It waits for a real customer order, and its process is lean enough to pull that order through the supply chain in time.

The comparison carries a condition. JIT only works in a factory disciplined enough to stay lean. YAGNI likewise works best where the code is kept easy to change. If the code is turning into Spaghetti Code and a later addition will be hard, there is a case for adding the feature now, before it gets to that state. The better answer is to keep the code changeable, with practices such as Red, Green, Refactor.

## How it relates to other ideas

- [Keep It Simple](keep-it-simple.md): close kin. Holding back features and complexity until they are needed keeps the whole design simpler for longer.
- Pain Driven Development: change the design when it starts to hurt, not before.
- Analysis Paralysis: trying to foresee every future need is one way to get stuck analysing.
- Repository pattern: often discussed with YAGNI, as an abstraction to add when it earns its place and not by default.

## Quotes

Tim Evans-Ariyeh: "Every line of code we don't write is dollars we didn't spend, and time on the calendar we get back for free."

Gordon Bell: "The cheapest, fastest, and most reliable components of a computer system are those that aren't there."

Related: [Keep It Simple](keep-it-simple.md), [Eliminate Waste](eliminate-waste.md), [Delay Commitment](delay-commitment.md), [Fairbairn Threshold](fairbairn-threshold.md)

Source: <https://deviq.com/principles/yagni/>
