# 4. Solution Strategy

> Source: the arc42 documentation (docs.arc42.org, section 4 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

## Contents

A short summary and explanation of the fundamental decisions and solution strategies, that shape the system’s architecture. These include

- technology decisions
- decisions about the top-level decomposition of the system, e.g. usage of an architectural pattern or design pattern
- decisions on how to achieve key quality goals
- relevant organizational decisions, e.g. selecting a development process or delegating certain tasks to third parties.

## Motivation

These decisions form the cornerstones for your architecture. They are the basis for many other detailed decisions or implementation rules.

## Form

Keep the explanation of these key decisions short.

Motivate what you have decided and why you decided that way,
based upon your problem statement, the quality goals and key constraints. Refer to details in the following sections (section 5 for structural details, section 8 for crosscutting concepts).

You might use a list of solution-approaches or a table similar to the following:

| **Quality goal** | **Scenario** | **Solution approach** | **Link to Details** |
|------------------|--------------|-----------------------|---------------------|
| *\<Q-goal 1\>*   |  *\<Text\>*  | *\<Text\>*            | *\<Link\>*          |
| *\<Q-goal 2\>*   |  *\<Text\>*  | *\<Text\>*            | *\<Link\>*          |

### *\<insert solution strategy\>*

*list or table*

## Practical tips

### Tip 4-1: Explain the solution strategy as compact as possible (e.g. as list of keywords)!

Level: lean

Explain the solution strategy as compact as possible (e.g. as list of keywords)

Explain your solution strategy in keywords, e.g. as a short list of relevant decisions or approaches.

You explain the details as a concept in arc42 section 8 (crosscutting concepts).

You should emphasize on creating an overview, less on completeness or detailed explanations.

### Tip 4-2: Describe the solution approaches as a table!

Level: lean, essential

Describe the solution approaches as a table containing the following columns:

- quality goal: What’s the top-level goal?
- scenario: What is a or the detailed scenario for this quality goal?
- solution approach: How does the system approach this scenario? What tactics, approaches or decisions have been taken in this direction?
- link to details: Where are the details of this solution described? This link will either point to a concrete building block, (implementing the approach) or a section of the crosscutting concepts.

| **Quality goal** | **Scenario** | **Solution approach** | **Link to Details** |
|------------------|--------------|-----------------------|---------------------|
| *\<Q-goal 1\>*   |  *\<Text\>*  | *\<Text\>*            | *\<Link\>*          |
| *\<Q-goal 2\>*   |  *\<Text\>*  | *\<Text\>*            | *\<Link\>*          |

### Tip 4-3: Describe solution approaches in context of quality requirements!

In systems with challenging quality requirements you should combine the documentation of quality-scenarios with the solution strategy.

Briefly describe solution approaches taken to achieve concrete quality requirements.

See the table below (already shown in tip 4-2)

| **Quality goal** | **Scenario** | **Solution approach** | **Link to Details** |
|------------------|--------------|-----------------------|---------------------|
| *\<Q-goal 1\>*   |  *\<Text\>*  | *\<Text\>*            | *\<Link\>*          |
| *\<Q-goal 2\>*   |  *\<Text\>*  | *\<Text\>*            | *\<Link\>*          |

### Tip 4-4: In the solution strategy, refer to concepts, views or code!

Avoid redundancy, don’t repeat information from views or concepts.

In the tabular version of the solution strategy (shown in tip 4-2 (solution strategy as table) and tip 4-3 (solution in context with quality requirements)) you should document only briefly - and refer (link) to detailed explanations in arc42 sections 5 (building blocks), 6 (runtime view) or 8 (crosscutting concepts).

Links to external documents or references are ok, as long as your stakeholders can easily find and access such refered-documents.

### Tip 4-5: Let the solution strategy grow iteratively / incrementally!

Level: lean

The solution strategy might evolve during development: Don’t try to decide everything up-front - but better build your system iteratively / incrementally.

Whenever you proved an idea, an approach or a concept useful, you can then add the appropriate documentation.

### Tip 4-6: Justify the solution strategy!

Explain **why** you or your team took certain decisions.

The “why” is often more important than the “what” or “how”.

## Worked examples

### Example Solution Strategy: HTML Sanity Checker

You need a brief summary and explanation of the fundamental solution ideas and strategies. These key ideas should be familiar to everyone involved in development and architecture.
Briefly explain how you achieve the most important quality requirements.

#### 4. Solution Strategy

1.  Implement HtmlSC mostly in the Groovy programming language and partially in Java with minimal external dependencies.
2.  We wrap this implementation into a Gradle plugin, so it can be used within automated builds. (The Maven plugin is still under development).
3.  Apply the *template-method-pattern* to enable:
    - multiple checking algorithms
    - both HTML (file) and text (console) output
4.  Rely on standard Gradle and Groovy conventions for configuration, having a single configuration file.
    - For the Maven plugin, this might lead to problems.
