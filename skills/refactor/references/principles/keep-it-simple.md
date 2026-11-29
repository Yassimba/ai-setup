# Keep It Simple (KISS)

Keep things as simple as possible for as long as possible.

KISS stands for "Keep It Simple, Stupid". It is not specific to software. Many trades and professions use it, for the same two reasons:

- The more complex a thing is, the more ways it can fail.
- The more complex a thing is, the harder it is to explain to the next person who must understand it.

## In software

Build in small steps, and at each step choose the simplest design that works. Extreme Programming puts it as "do the simplest thing that could possibly work". Teams that work this way tend to get working software sooner and with fewer defects.

Code that was never written has no bugs. So one way to reduce bugs is to write less code, and leaving out complexity nobody needs is a reliable way to write less.

## When complexity looks worth it

You will often wonder whether to add something now because it may be needed later: an extra layer, a setting, a more general design. Remember [YAGNI](yagni.md): most of the time you will not need it.

Waiting costs little, because simple software is easier to reshape than complex software. If the need turns out to be real, you add the feature then, to code that is still easy to change.

Simple does not mean crude. If the problem really is complex, the solution must still handle all of it. The aim is to add no complexity beyond what the problem demands.

## Quotes

- "Everything should be made as simple as possible, but no simpler." (Albert Einstein)
- "Simplicity is the ultimate sophistication." (Leonardo da Vinci)
- Isaac Newton: nature is pleased with simplicity.
- Richard C. Haven, on avoiding "clever" code: everyone who later reads or changes it has to be just as clever, every single time.

Related: [YAGNI](yagni.md), [Fairbairn Threshold](fairbairn-threshold.md), [Progressive Disclosure](progressive-disclosure.md)

Source: <https://deviq.com/principles/keep-it-simple/>
