# Interpreter

Model each rule of a small language as an object, so that a sentence in the language becomes a tree of objects that can evaluate itself.

The Gang of Four state the intent as: "Given a language, define a representation for its grammar along with an interpreter that uses the representation to interpret sentences in the language."

## The idea

A grammar is the set of rules that says which sentences a language allows. `AND`, `OR`, `NOT` and "a named flag" are the rules of a tiny language for access conditions. `(Admin OR VIP) AND Active` is a sentence in it.

Interpreter gives every rule its own type. A sentence is then built as a tree of instances of those types. This tree is called an abstract syntax tree (AST). To evaluate the sentence you ask the root node for its value. The root asks its children, they ask theirs, and the answers flow back up.

Interpreter is a behavioural pattern: it is about how the nodes work together to produce a result.

## Participants

| Role | What it owns |
| --- | --- |
| Abstract expression | The one operation every node offers, usually called `interpret`. It takes the context and returns a value. |
| Terminal expression | A rule with no children: a literal or a variable. It answers directly, often by looking something up in the context. This is the base case of the recursion. |
| Nonterminal expression | A rule made of other rules, such as `AND`, `OR` or `NOT`. It keeps references to its child expressions, asks each for its value and combines the answers. |
| Context | The outside information an evaluation needs, for example the current value of each variable. |

## A concrete case

A system decides who may open an admin screen. The rule is `(Admin OR VIP) AND Active`. Each user has a set of named true/false flags.

```mermaid
flowchart TD
    A["AND"] --> B["OR"]
    A --> C["flag: Active"]
    B --> D["flag: Admin"]
    B --> E["flag: VIP"]
```

The tree is built once. It is then evaluated against a different context for each user:

| User | Admin | VIP | Active | Result |
| --- | --- | --- | --- | --- |
| Active administrator | yes | no | yes | allowed |
| Inactive VIP | no | yes | no | refused |
| Active regular user | no | no | yes | refused |

Nothing is rebuilt or recompiled between the three evaluations. Only the context differs.

A minimal sketch of the nodes:

```python
class Flag:                                   # terminal
    def __init__(self, name):
        self.name = name

    def interpret(self, flags):
        return flags[self.name]               # an unknown flag raises KeyError


class And:                                    # nonterminal
    def __init__(self, left, right):
        self.left, self.right = left, right

    def interpret(self, flags):
        return self.left.interpret(flags) and self.right.interpret(flags)


class Or:                                     # nonterminal
    def __init__(self, left, right):
        self.left, self.right = left, right

    def interpret(self, flags):
        return self.left.interpret(flags) or self.right.interpret(flags)


rule = And(Or(Flag("Admin"), Flag("VIP")), Flag("Active"))
rule.interpret({"Admin": True, "VIP": False, "Active": True})   # True
```

A terminal should fail loudly when the context lacks the variable it needs. A silent default would turn a typo in a rule into a wrong answer.

To grow the language you add a node type. An exclusive-or node or a node for a constant value is one new type with one `interpret` method. No existing node changes.

The pattern covers evaluating the tree. Turning text such as `"Admin AND Active"` into the tree is parsing, which is a separate job.

## Where it is used

- **Rule and permission engines.** Conditions such as `Admin AND Active` are checked against data that is only known at run time.
- **Small configuration languages.** A domain-specific language (DSL) for filters or queries, meaning a narrow language made for one problem area.
- **Formula evaluators.** Arithmetic expressions that are read and computed while the program runs.
- **Template engines.** The placeholder expressions inside a text template.

## When it fits

- The grammar is small and clearly defined.
- The grammar is stable. You do not expect it to keep growing.
- The same expression is evaluated many times with different inputs.
- You want expressions to be ordinary values that code can build, combine and reuse, for example access rules assembled from configuration.
- Raw speed is not the main goal.

## When it does not

- **The grammar is large.** One type per rule means a big grammar becomes a big pile of types that is hard to keep in order.
- **Performance matters.** Walking a tree recursively is convenient and unoptimised. For parsing that must be fast, use a dedicated parser library or generate code.
- **The grammar is complex.** A parser generator such as ANTLR, or parser combinators (small parsing functions that are composed into bigger ones), is usually a better choice than hand-written node types.
- **The rules never vary.** If the conditions are fixed in code, a plain boolean expression or a function is shorter and clearer than a tree of objects.

## How it relates to other patterns and principles

- **[Composite](composite.md).** The tree has the Composite shape. Its leaves are the terminal expressions, and its containers are the nonterminal ones.
- **[Visitor](visitor.md).** Use it to add further operations over an existing tree, such as printing it readably, optimising it or type-checking it, without editing the node types.
- **[Iterator](iterator.md).** Commonly used to walk the nodes in a chosen order, or to step through the stream of tokens while parsing.
- **[Single Responsibility Principle](../principles/single-responsibility-principle.md).** Each node type knows one grammar rule and nothing else.
- **[Open-Closed Principle](../principles/open-closed-principle.md).** A new rule arrives as a new type, so existing types stay untouched.

Related: [Composite](composite.md), [Visitor](visitor.md), [Iterator](iterator.md), [Specification](specification.md), [Rules Engine](rules-engine.md), [Single Responsibility Principle](../principles/single-responsibility-principle.md), [Open-Closed Principle](../principles/open-closed-principle.md)

Source: <https://deviq.com/design-patterns/interpreter-pattern/>
