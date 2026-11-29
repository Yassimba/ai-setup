# Fairbairn Threshold

A name is not worth having when looking it up or keeping track of it costs more than rederiving or inlining its definition.

It is a rule of thumb for one question: does this small piece of behaviour deserve its own name?

Every named function, method or helper has a price. Someone has to find out that it exists, remember it, recall exactly what it does, and trust that the name tells the truth. Sometimes the code behind the name is so short and plain that typing it out is quicker than finding and checking the helper. Such a name is below the threshold. It makes the codebase's vocabulary bigger without making the codebase able to do anything new.

## Origin

Haskell programmers coined the term. It honours Jón Fairbairn, who sat on the early Haskell committee. In October 2006 the Haskell libraries mailing list argued about the name for a proposed `Data.List` function, one that glues several lists together and puts a separator between each pair. Fairbairn answered under the subject "Names for small functions: just say no...". His point: the definition is as short as `(concat.).intersperse`, a Haskell programmer has to learn every part of it anyway, and if people use it often it will become a known idiom by itself. So maybe it needs no name. The HaskellWiki suggests this reply is where the term started.

The definition most people quote is from Edward Kmett, on the same list in 2012. He calls the threshold "a litmus test to avoid giving names to trivial compositions" and gives a practical test: if the definition is hardly longer than the name, as in `fooBar = foo . bar`, the function is below the threshold.

## Why it matters

The idea was meant to keep Haskell's standard libraries small. It fits any codebase that collects helpers, utilities and extension methods.

**Every name has a cost.** A name promises that you can read the call without reading the implementation. That only works if you already know what the name means. The first time you meet a trivial helper you take a detour: jump to the definition, read it, check for surprises, jump back. That takes longer than reading the one-line expression the helper replaced. Naming well is hard, so do not spend the effort on names that give nothing back.

**Combinations explode.** Kmett notes that n building blocks can be combined two at a time in roughly n² ways. If every handy pair gets a name, the library becomes far bigger and no more useful, and there is far more to keep in your head. This is the Combinatorial Explosion code smell, here in an API instead of a class hierarchy.

**Composition over memorisation.** Kmett also notes that once a few ready-made combinations exist, developers go looking for ever bigger ones and stop learning to combine the simple parts themselves. A few general building blocks that everyone knows well are easier to work with than a large catalogue of narrow helpers that must each be looked up. A small vocabulary lowers cognitive complexity (how much a reader must hold in mind) and supports [Keep It Simple](keep-it-simple.md).

## Example

Long-lived codebases tend to have a utilities module that grew one tiny function at a time:

```python
def clean(text): return text.strip().lower()
def shout(text): return text.strip().upper()
def is_empty(items): return len(items) == 0
def first(items): return items[0]
```

A reader of the call site has to stop and check:

```python
key = clean(raw)          # only whitespace? lower() or casefold()?
if is_empty(lines): ...   # does it accept None?
head = first(lines)       # error or None on an empty list?
```

None of these helpers is wrong. All are below the threshold. Written inline they are just as short, use things every Python developer knows, and leave no questions:

```python
key = raw.strip().lower()
if not lines: ...
head = lines[0]
```

Now a helper that names a decision instead of a mechanism:

```python
def can_cancel_for_free(booking, now):
    return booking.start - now >= timedelta(hours=24) and not booking.is_group and booking.paid_by != "voucher"
```

It is hardly longer than the helpers above, yet it is clearly above the threshold. Nobody could work out the cancellation policy from first principles. The name tells the reader what the rule is for, and the rule has one place where it can change.

The test is not "how many characters does the name save?". It is "would a reader prefer to look this up, or to just read the code?".

## When a one-liner still earns a name

Kmett says plainly that common idioms are a fair exception. Treat the threshold as a heuristic and expect exceptions. Give something a name when:

- **The idiom is everywhere.** If the team already knows the combination by name, tracking it costs little. The function from Fairbairn's own thread did get a name in the end: `intercalate`.
- **The name carries domain knowledge**, like `can_cancel_for_free`.
- **The inline form is easy to get slightly wrong.** Examples are string comparisons that depend on locale, and boundary checks prone to off-by-one mistakes. A name that holds the correct version prevents a whole class of bugs.
- **The name is an extension point.** If the behaviour is expected to vary, a named seam can be justified. Be honest about "expected": a seam for a variation nobody has asked for is the Speculative Generality code smell and goes against [YAGNI](yagni.md).

## Tension with Don't Repeat Yourself

It looks like a conflict with [Don't Repeat Yourself](dont-repeat-yourself.md). If `raw.strip().lower()` appears in twenty places, is that not duplicate code?

Mostly not in the way that matters. What DRY and [Once and Only Once](once-and-only-once.md) forbid is knowledge stored twice: a rule, a decision or a behaviour whose copies all have to be edited at the same moment. Repeating a short combination of well-known primitives is more like using a common phrase twice than like copying a policy.

- If the twenty places all apply one rule ("this is how we compare email addresses"), give the rule a name that says so, such as `email_key`. DRY wins.
- If the twenty call sites have nothing in common except needing lowercase text without surrounding spaces, one helper couples them and buys nothing. The threshold wins.

Pushing DRY onto trivial expressions produces thin wrappers that only pass a call along. That is a small version of the Middle Man and Class Doesn't Do Much code smells.

## Micro-dependencies

The threshold applies to packages as much as to helpers. The well-known warning is the `left-pad` incident of 2016. Its author removed it from npm. The package was eleven lines long and did one thing: pad a string on the left. Thousands of projects depended on it, directly or through other packages, among them Babel and React. They could not be built or installed until npm put the package back.

A dependency is a name you must keep track of, and it brings a lot along: a version, a maintainer, a licence, a supply chain, and a build that breaks when the package disappears. For something as small as padding a string, write the logic inline or use what the language already has, such as `padStart` in JavaScript, `PadLeft` in .NET or `rjust` in Python.

This is not a licence to rebuild large, proven functionality yourself (the Reinventing the Wheel antipattern). The threshold is about the tiny parts, not the big ones.

One irony: the definition of the Fairbairn Threshold fits in one sentence that is hardly longer than its name. By its own rule it may not be worth remembering, since you could work it out again.

Related: [Don't Repeat Yourself](dont-repeat-yourself.md), [Once and Only Once](once-and-only-once.md), [Keep It Simple](keep-it-simple.md), [YAGNI](yagni.md)

Source: <https://deviq.com/principles/fairbairn-threshold/>
