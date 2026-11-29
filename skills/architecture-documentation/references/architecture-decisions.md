# 9. Architecture Decisions

> Source: the arc42 documentation (docs.arc42.org, section 9 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

## Content

Important, expensive, large scale or risky architecture decisions including rationales. With “decisions” we mean selecting one alternative based on given criteria.

Please use your judgement to decide whether an architectural decision should be documented here in this central section or whether you better document it locally (e.g. within the white box template of one building block). Avoid redundant texts. Refer to section 4, where you captured the most important decisions of your architecture already.

## Motivation

Stakeholders of your system should be able to comprehend and retrace your decisions.

## Form

- ADR (architecture decision record) for every important decision
- list or table, ordered by importance and consequences or
- more detailed in form of separate sections per decision

## Background (on ADRs)

Smaller pieces of documentation are easier to read, create and maintain. When it comes to architecture decisions, development teams will often:

- *know* about the decision, as it visible e.g. in source code, but
- *miss* the motivation behind that decision (see Nygard 2011)

Therefore you should document a few important decisions together with their motivation, reasoning

### Our proposal concerning decisions

Keep a collection of *architecturally significant* decisions, those decisions that affect the structure, quality characteristics, important (especially external) dependencies and interfaces, or construction techniques (thanx to Michael Nygard for this proposal)

You might follow the Nygard-structure, which works as follows:

| Section | Description |
|----|----|
| Title | Decisions should have a proper name. For example, “ADR 42: Strategy-Pattern for multiple checking algorithms” or “ADR 9: Keycloak for secrets management” |
| Context | Describe the situation, including technical, political, social, and project aspects. These forces might be in tension. |
| Decision | What is our decision (*reply* to the forces described in the context) |
| Status | A decision may be “proposed” if the important stakeholders haven’t agreed with it yet, or “accepted” once it is agreed. It could also be “deprecated” or “superseded”, hopefully with a reference to its replacement. |
| Consequences | What will or can happen as consequences of this decision. All consequences should be listed here, not just the “positive” ones. A particular decision may have positive, negative, and neutral consequences, but all of them affect the team and project in the future. |

### Examples

- Example Decision: Use ADRs in Nygard format (under Worked examples below)
- Example Decision: HTML Sanity Checker (under Worked examples below)
- Example Decision: TrafficPursuitUnit (the full section is in `architecture-decisions-examples.md`: Traffic Pursuit Unit)

*\<describe important architecture decisions here \>*

## Practical tips

### Tip 9-1: Document only architecturally relevant decisions!

Level: lean

> (document) “architecturally significant” decisions: those that affect the structure, non-functional characteristics, dependencies, interfaces, or construction techniques.
>
> Quoted from Michael Nygard

Don’t document every tiny development decision - but concentrate on the following:

- critical or important for the system
- influencing important quality attributes
- unconventional (“off the beaten track”)
- risky
- with expensive consequences
- with long-lasting effects
- affecting either
  - a large number of stakeholders
  - very special or important stakeholders
- that took a long time or much effort to decide
- astonishing

### Tip 9-2: Document decision criteria!

Level: essential

Developers, architects and other stakeholders will take architecturally relevant decisions, based upon various decision criteria.

Criteria on the other hand may have different priorities for different stakeholders.

Ask your stakeholder for their specific criteria concerning important decisions: Besides purely technical criteria there might be organizational, formal, business-related or juristic (legal) criteria.

You can document importance/priorities either as numerical weight or in categories (i.a. A, B, C).

Below you find to hypothetical sets of decision criteria.

###### Example: Criteria for selection of web framework

| **ID** | **Criterion** | **Importance** |
|----|----|----|
| C1 | Functionality: AJAX support, validation rules, i18n | must |
| C2 | High development velocity (compared to existing approach) | ? |
| C3 | Open source license, either Apache 2.0, MIT or CreativeCommons Sharelike 4.0 | must |
| C4 | Active developer community - alternatively: affordable professional support. |  nice-to-have |

###### Example: Criteria how to implement complex business rules

|   |   |   |
|  |  |  |
|----|----|----|
| **ID** | **Criterion** | **Weight** (higher = more important) |
| C1 | integratable into Java applications, without Java-native or similar approaches | 100 |
| C2 | high rule-evaluation performance, at least 150 rule executions/second on 4 core I5/32GByte RAM | 100 |
| C3 | license fee below €10.000 and yearly maintenance cost below €1000 | 80 |
| C4 | modularization concept for rules (as we will have \>1000 rules) |  90 |

##### When taking decisions… try the Pugh matrix

You might try the Pugh matrix for the actual decision-making process. No guarantee from our side…

### Tip 9-3: Provide reasons for important decisions!

Level: essential

The “why” of any decision is often more important for understanding than the pure “what”. Therefore, provide reasons for important decisions. Document the chain of reasoning behind decisions.

Such reasoning might be easier if you have explicit decision criteria (see tip 9-2 (decision criteria)).

### Tip 9-4: Document decisions as mind-map or as table!

To document (important) decisions, we like mind-maps or tables.

**Mind maps**:

- (+) are visually appealing
- (+) can show relationships between different parts of decisions
- (=) are well suited for smaller decisions, where some keywords provide enough information
- (-) require special tools to create or maintain (we count paper and pen as special tool, though)
- (-) are somewhat informal, sometimes not suited in more formal settings

**Tables**:

- (+) are well suited even for large decisions
- (+) are very easy to create and maintain in many different tools
- (-) lack the visual attractiveness you find in mind-maps.

(+) positive, (-) negative, (=) neutral argument

### Tip 9-5: Document decisions as \`Architecture Decision Record\` (ADR)!

Michael Nygard has written a blogpost about documenting important architecture decisions in a *pattern* form:

> We will use a format with just a few parts, so each document is easy to digest. The format has just a few parts.
>
> **Title** These documents have names that are short noun phrases. For example, “ADR 1: Deployment on Ruby on Rails 3.0.10” or “ADR 9: LDAP for Multitenant Integration”
> **Context** This section describes the forces at play, including technological, political, social, and project local. These forces are probably in tension, and should be called out as such. The language in this section is value-neutral. It is simply describing facts.
> **Decision** This section describes our response to these forces. It is stated in full sentences, with active voice. “We will …“
> **Status** A decision may be “proposed” if the project stakeholders haven’t agreed with it yet, or “accepted” once it is agreed. If a later ADR changes or reverses a decision, it may be marked as “deprecated” or “superseded” with a reference to its replacement.
> **Consequences** This section describes the resulting context, after applying the decision. All consequences should be listed here, not just the “positive” ones. A particular decision may have positive, negative, and neutral consequences, but all of them affect the team and project in the future.
> quoted from Michael Nygard

You could describe this ADR format as tables.

#### (These) ADR are missing *criteria*

I (Gernot) am missing the decision criteria (see tip 9-2 (document decision criteria)) - but maybe I’m overly peculiar in that aspect…

### Tip 9-6: Document rejected alternatives!

Level: thorough

When documenting architecture decisions, you should include *rejected* alternatives together with the reasons *why* these were rejected.

### Tip 9-7: Document decisions informally as a blog (RSS-feed)!

Level: lean

During software development a multitude of decisions have to be taken, that you don’t want to keep in the (formal or official) architecture documentation - but which *could* somehow be relevant for the development team.

You could document and publish those decisions as a blog (RSS-feed), so that the development team can easily search and retrieve them.

### Tip 9-8: Decisions should have a timestamp!

Might be obvious, but decisions (e.g. ADRs) should contain a timestamp attribute. In the future it might be important to know at what time a certain decision was taken.

### Tip 9-9: Follow the \_suggestions for good ADRs\_

One of the proponents of *Architecture Decision Records*, Joel Parker Henderson, has collected suggestions for *good* architecture decision records.

We recommend to follow his suggestions:

We quote only the first part of his collection:

> Characteristics of a good ADR:
>
> - Rational: Explain the reasons for doing the particular AD. This can include the context, pros and cons of various potential choices, feature comparions, cost/benefit discussions, and more.
> - Specific: Each ADR should be about one AD, not multiple ADs.
> - Timestamps: Identify when each item in the ADR is written. This is especially important for aspects that may change over time, such as costs, schedules, scaling, and the like.
> - Immutable: Don’t alter existing information in an ADR. Instead, amend the ADR by adding new information, or supersede the ADR by creating a new ADR.

### Tip 9-10: Use lightweight tooling to support creation of ADRs

We propose to write ADRs in any lightweight tool, preferably any textual format like Markdown or AsciiDoc. That will bring such decisions close to the development teams, where they ultimately belong!

Nat Pryce has created a (bash-based) open-source toolkit for handling ADRs. Ports exist to numerous other technologies (Ansible, C#, Go, Java, Node etc)

For example, you can create a new ADR by simply typing

```
adr new Implement PDF creation in Go
```

Using the adr-tools, this command will create a new Markdown file and open it in your editor of choice.

## Worked examples

### Example Decision: Use ADRs in Nygard format

### 9. Architecture Decisions

> This example has been taken from Nat Pryces’ adr-tools site

#### 001. Record architecture decisions

Date: 2022-01-30 (we propose to always use such a timestamp!)

##### Status

Accepted

##### Context

We need to record the architectural decisions made on this project.

##### Decision

We will use Architecture Decision Records, as described by Michael Nygard.

##### Consequences

See Michael Nygard’s article, linked above. For a lightweight ADR toolset, see Nat Pryce’s adr-tools.

### Example Decision: HTML Sanity Checker

#### 9. Architecture Decisions

##### 9.1 Checking of external links postponed

In the current version of HtmlSC we won’t check external links. These checks have been postponed to later versions.

##### 9.2 HTML Parsing with jsoup

To check HTML we parse it into an internal (DOM-like) representation. For this task we use Jsoup, an open-source parser without external dependencies.

To quote from their website:

> jsoup is a Java library for working with real-world HTML. It provides a very convenient API for extracting and manipulating data, using the best of DOM, CSS, and jQuery-like methods.

**Goals of this decision:** Check HTML programmatically by using an existing API that provides access and finder methods to the DOM-tree of the file(s) to be checked.

**Decision Criteria:**

- Few dependencies, so the HtmlSC binary stays as small as possible.
- Accessor and finder methods to easily locate images, links and link-targets within the DOM tree.

**Alternatives:**

- HTTPUnit: a testing framework for web applications and -sites. Its main focus is web testing and it suffers from a large number of dependencies.
- jsoup: a plain HTML parser without any dependencies (!) and a rich API to access all HTML elements in DOM-like syntax.

##### 9.3 String Similarity Checking using Jaro-Winkler-Distance

The small java string similarity library (by Ralph Allen Rice) contains implementations of several similarity-calculation algorithms. As it is not available as public binary, we use the sources instead, primarily the classes in

`net.ricecode.similarity.JaroWinklerStrategy`.
