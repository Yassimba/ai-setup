# Boy Scout Rule

Leave the code better than you found it.

The name comes from a camping rule of the Boy Scouts: leave the campground cleaner than it was when you arrived. The rule is modest on purpose. Scouts are not asked to clean the entire campground. They are also not allowed to make a mess all year and come back for one big cleanup week. Because each visit ends with the site a little cleaner than before, a visit can never make it worse.

## The problem it solves

The quality of a codebase tends to go down over time. Shortcuts and half-finished ideas pile up as technical debt: design problems that make every later change slower. That debt has to be paid down by refactoring, which is improving the structure of code without changing what it does. Otherwise the code becomes too expensive to extend and maintain.

Every team has to decide if, when and how it does that work. One answer is the cleanup freeze: stop all feature work for a week, a month or longer and only clean. During that time the team delivers nothing to its users.

The Boy Scout Rule is the other answer. Every commit leaves the code it touched in a better state than before, even if the gain is tiny. For example, while fixing a bug in a function, also rename its one confusing variable or delete the dead branch next to it. Small improvements add up, so quality rises steadily and the team never stops delivering to customers and stakeholders.

## The standard it sets

Robert C. Martin ("Uncle Bob") puts it as a social norm: a team should frown on messy code the way people frown on dropping litter.

The rule was featured in the 2011 and 2016 Software Craftsmanship Calendars.

Related: [Build in Quality](build-in-quality.md), [Tolerance for Imperfection](tolerance-for-imperfection.md)

Source: <https://deviq.com/principles/boy-scout-rule/>
