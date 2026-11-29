# 10. Quality Requirements

> Source: the arc42 documentation (docs.arc42.org, section 10 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

## Content

This section contains all relevant quality requirements.

The most important of these requirements have already been described in section 1.2. (quality goals), therefore they should only be referenced here. In this section 10 you should also capture quality requirements with lesser importance, which will not create high risks when they are not fully achieved (but might be *nice-to-have*).

## Motivation

Since quality requirements will have a lot of influence on architectural decisions you should know what qualities are really important for your stakeholders, in a specific and measurable way.

## Further Information

See the extensive Q42 quality model on https://quality.arc42.org.

### Examples

- Example Quality Scenarios: HTML Sanity Checker (the full section is in `quality-requirements-examples.md`: HtmlSanityCheck)
- Example Quality Scenarios: TrafficPursuitUnit (the full section is in `quality-requirements-examples.md`: Traffic Pursuit Unit)

## 10.1 Quality Requirements Overview

## Content

An overview or summary of quality requirements.

## Motivation

Often we encounter dozens (or even hundreds) of detailed quality requirements. In this overview section you should try to summarize, e.g. by describing categories or topics (as suggested by ISO 25010:2023 or Q42 (quality.arc42.org)).

If these summary descriptions are already precise, specific enough and measurable, you may skip section 10.2.

## Form

Use a simple table in which each line contains a category or topic and a short description of the quality requirement. Alternatively, you may use a mindmap to structure these quality requirements.

In literature, the idea of a *quality attribute tree* has also been described, which puts the generic term “quality” as the root and uses a tree-like refinement of the term “quality”. \[Bass+21\] introduced the term “Quality Attribute Utility Tree” for this purpose.

*\<Give an overview of quality requirements here \>*

## 10.2 Quality Scenarios

## Content

Quality scenarios make quality requirements concrete and allow to decide whether they are fulfilled (in the sense of acceptance criteria). Ensure that your scenarios are specific and measurable.

Two kinds of scenarios are especially useful:

- *Usage scenarios* (also called application scenarios or use case scenarios) describe the system’s runtime reaction to a certain stimulus. This also includes scenarios that describe the system’s efficiency or performance. Example: The system reacts to a user’s request within one second.
- *Change scenarios* describe the desired effect of a modification or extension of the system or of its immediate environment. Example: Additional functionality is implemented or requirements for a quality attribute change, and the effort or duration of the change is measured.

## Form

Typical information for detailed scenarios include the following:

In short form (favoured in the Q42 model):

- **Context/Background**: What kind of system or component, what is the envirionment or situation?
- **Source/Stimulus**: Who or what initiates or triggers a behaviour, reaction or action.
- **Metric/Acceptance Criteria**: A response including a *measure* or *metric*

The long form of scenarios (favoured by the SEI and \[Bass+21\]) is more detailed and includes the following information:

- **Scenario ID**: A unique identifier for the scenario.
- **Scenario Name**: A short, descriptive name for the scenario.
- **Source**: The entity (user, system, or event) that initiates the scenario.
- **Stimulus**: The triggering event or condition the system must address.
- **Environment**: The operational context or condition under which the system experiences the stimulus.
- **Artifact**: The building-blocks or other elements of the system affected by the stimulus.
- **Response**: The outcome or behavior the system exhibits in reaction to the stimulus.
- **Response Measure**: The criteria or metric by which the system’s response is evaluated.

## Examples

See the Q42 quality model website (quality.arc42.org) for detailed examples of quality requirements.

## Further Information

- Len Bass, Paul Clements, Rick Kazman: “Software Architecture in Practice”, 4th Edition, Addison-Wesley, 2021.

*\<describe quality scenarios here \>*

## See also

Since January 2023, arc42 provides a pragmatic quality model (quality.arc42.org), that proposes to *label* quality requirements, with *hashtags* or *labels* like \#flexible, \#efficient, \#usable, \#operable, \#testable, \#secure, \#safe” and \#reliable.

![Q42, the arc42 quality model, with tags/labels for system qualities](images/quality-requirements/arc42-system-qualities-overview.svg)

## Practical tips

### Tip 10-1: Keep the quality goals in arc42-section 1.2 short!

Move details, especially of quality requirement, to *this* section 10.

Here you have the quality tree (section 10.1) as an (often graphical) overview, and the quality scenarios (section 10.2) as a collection of many (or all) additional quality requirements.

We participated in the development of several systems having more than 100 different quality scenarios. In such cases, arc42 section 10.2 is the right place to document these (if they are not contained within written and easily accessible requirements documentation).

### Tip 10-2: Document and explain the specific quality tree! (deprecated!)

> In previous versions of this tip, we proposed a graphical quality tree. Now, a few years later, we favor a simple table instead of the graphics.
>
> A discussion of our reasons lies beyond the scope of this documentation. In short: Our own pragmatical quality model Q42 (quality.arc42.org) makes use of tags/labels instead of a strict hierarchy. That proved to be a major improvement over the graphics.

We propose to keep arc42 section 1.2 (quality goals) short, there you show only the top 3-5 quality goals, with priorities.

Here, in arc42 section 10, we go into more detail:

- Show your most important quality goals and -requirements (if you’re a mindmap- or graphics fan, use a graphical version)

> In software engineering literature, e.g. from the Software Engineering Institute, such tree-structures have been named *Quality Attribute Utility Tree*. They are integral part of the ATAM architecture analysis and evaluation method, which many people consider overly formal and slow.

![graphical quality tree example](images/quality-requirements/quality-tree-example.png)

Such a tree *can* provide a good overview of required qualities, it can document focus points. If it grows larger, all overview gets lost - and a simple table will win.

###### Further references

- The pragmatic quality model, quality.arc42.org

### Tip 10-3: Use a mind-map as quality tree!

Mind-maps provide the ability to hierarchically structure (like a tree), but are sometimes more reader-friendly. Mind-mapping tools often allow references between different parts of the map.

You find an example below. Please note the little “+” sign at some entries, denoting additional information that’s currently hidden.

We like to include references to specific scenarios in the tree, in the example below the major quality goals, e.g. Performance, usability, correctness and others.

![mind map as quality tree](images/quality-requirements/quality-tree-mindmap-example.png)

### Tip 10-4: Use the quality tree as checklist!

Level: thorough

Use the clarity of a graphical quality tree (or mind-map) to identify potential gaps in the quality requirements:

Discuss quality goals and requirements with your decisive stakeholders, preferably in a joint workshop.

1.  Start with something similar to the ISO 25010:2023 quality tree.

![Quality tree of ISO/IEC 25010:2023 - the nine characteristics functional suitability, performance efficiency, compatibility, interaction capability, reliability, security, maintainability, flexibility and safety, each with its sub-characteristics](images/quality-requirements/iso-25010-2023-tree-en.svg)

1.  Let your stakeholders create quality scenarios
2.  Attach those scenarios to a specific quality tree
3.  In case some of the major branches of your tree have no scenarios, that might be an indicator for missing scenarios. In the diagram below, neither scalability, robustness nor security have scenarios.
4.  Let your stakeholders decide wether these topics are not relevant or if the corresponding scenarios are just missing or have been forgotten.

![mind map as quality tree](images/quality-requirements/quality-tree-mindmap-example.png)

### Tip 10-5: Consider usage or application (quality) scenarios!

Many quality scenarios will be related to usage of the system (application scenarios, use-case scenarios). Some authors call these \_externally visible quality”.

This is related to top-level goals like functionality, processing speed, correctness of calculations or processing, robustness concerning faulty data input, data security or confidentiality.

Application scenarios describe how the system shall behave when used by humans or via arbitrary interfaces.

Examples:

- Execution of function/use-case XYZ at the graphical UI takes less than one second.
- Less than 2 seconds after successful login users get displayed a list of all bookings from the last week.
- Administrators can modify access rights of users via GUI with a maximum of five clicks.

### Tip 10-6: Consider change (quality) scenarios!!

Apart from usage or application scenarios you should consider changes or modifications for quality requirements. This covers arbitrary change requests, like:

- additions or modifications of functional requirements (i.e. modified calculation or validation rules)
- adaption to modified quality requirements (i.e. improved performance or throughput requirements)
- reaction to changes service-level agreements

Such change scenarios cover the important quality goals of maintainability, modifiability, changeability or flexibility.

Some examples:

- Integration of a new (external) payment provider is possible within a maximum of two person-weeks.
- The data format of the yearly booking report can be adapted to the statuory (legal) requirements within 80 person hours.
- The system must be usable with the database systems DB2, Oracle and MySQL without source code modifications.

### Tip 10-7: Consider fault/error/failure (quality) scenarios!!

You surely know Murphys’ law: Things will fail and errors will occur.

Use quality scenarios to document or specify what kinds/categories of such failures or exceptions your system handles or has to handle.

Examples:

- The system recognizes within 60 seconds if an external payment provider becomes unavailable. It will then notify an administrator within 60 seconds.
- In case of non-treatable application- or runtime exceptions the system will create appropriate logging events, that allow to diagnose the error, but do not contain personal user or account data (of data security category 2 or higher).

### Tip 10-8: Use (quality) scenarios for architecture analysis or evaluation!

Use quality scenarios to systematically analyze or evaluate your architecture, ATAM method.

A table like the following can support qualitative evaluation.

| **Quality goal** | **Scenario** | **Solution approach** | **Risk**     |
|------------------|--------------|-----------------------|--------------|
| *\<Q-goal 1\>*   |  *\<Text\>*  | *\<Text\>*            | *\<risk-1\>* |
| *\<Q-goal 2\>*   |  *\<Text\>*  | *\<Text\>*            | *\<risk-2\>* |
