# Once and Only Once

Each behaviour in an application is defined once and only once.

A behaviour is something the application does or decides: how a price is rounded, when a password counts as strong, what happens when an order is cancelled. The principle says the code for each one lives in a single place, and every part of the application that needs it uses that place.

It is one of the most basic principles of software development. It can be seen as a subset of [Don't Repeat Yourself](dont-repeat-yourself.md): DRY covers every kind of repetition, and this principle covers repeated behaviour. The name comes from the C2 wiki.

## Why duplication hurts

Few things cause as many bugs as behaviour that exists in more than one copy. When the same behaviour is written in several places, a change has to reach all of them. The more copies there are, the more likely it is that one is missed. From then on the application behaves in two different ways, depending on which copy runs.

Example: the rule "an order over 50 euros ships for free" is coded in the cart page, in the checkout service and in the confirmation email. The limit is raised to 75 in the checkout service only. The cart now promises free shipping that the checkout then charges for.

## What to do about it

Removing this kind of duplication is one of the main reasons to refactor: put the behaviour in one function, class or module and call it from every place that had a copy. Many design patterns are, at their core, ways to give a behaviour a single home.

Related: [Don't Repeat Yourself](dont-repeat-yourself.md), [Fairbairn Threshold](fairbairn-threshold.md)

Source: <https://deviq.com/principles/once-and-only-once/>
