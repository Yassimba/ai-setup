# 1. Introduction and Goals

> Source: the arc42 documentation (docs.arc42.org, section 1 with its tips) and the documentation of twelve real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed, and the real examples trimmed of text that only pointed elsewhere.

Describes the relevant requirements and the driving forces that software architects and development team must consider. These include

- underlying business goals, essential features and functional requirements for the system,
- quality goals for the architecture,
- relevant stakeholders and their expectations

## 1.1 Requirements Overview

### Contents

Short description of the functional requirements, driving forces, extract (or abstract) of requirements. Links to the (hopefully existing) requirements documents, with information where to find it.

### Motivation

From the point of view of the end users a system is created or modified to improve support of a business activity and/or improve the quality.

### Form

Short textual description, probably in tabular use-case format. If requirements documents exist this overview should refer to these documents.

Keep these excerpts as short as possible. Balance readability of this document with potential redundancy w.r.t. requirements documents.

### Examples

Twelve real systems under Real examples below. Start with Traffic Pursuit Unit and HtmlSanityCheck.

### *\<insert requirements overview\>*

## 1.2 Quality Goals

### Content

The top three (max five) quality goals for the architecture whose fulfillment is of highest importance to the major stakeholders. We really mean quality goals for the architecture. Don’t confuse them with project goals. They are not necessarily identical.

For example the ISO 25010:2023 standard provides an overview of potential topics:

![The nine quality characteristics of ISO/IEC 25010:2023](images/introduction-and-goals/iso-25010-quality-characteristics.svg)

The nine quality characteristics of ISO/IEC 25010:2023. Each is the capability of a product to ...

- **Functional suitability:** provide functions that meet stated and implied needs of intended users when it is used under specified conditions.
- **Performance efficiency:** perform its functions within specified time and throughput parameters and be efficient in the use of resources under specified conditions.
- **Compatibility:** exchange information with other products, and/or perform its required functions while sharing the same common environment and resources.
- **Interaction capability:** be interacted with by specified users to exchange information between a user and a system via the user interface to complete the intended task.
- **Reliability:** perform specified functions under specified conditions for a specified period of time without interruptions and failures.
- **Security:** protect information and data so that persons or other products have the degree of data access appropriate to their types and levels of authorization, and defend against attack patterns by malicious actors.
- **Maintainability:** be modified by the intended maintainers with effectiveness and efficiency.
- **Flexibility:** be adapted to changes in its requirements, contexts of use, or system environment.
- **Safety:** under defined conditions, avoid a state in which human life, health, property, or the environment is endangered.

(From ISO/IEC 25010:2023(en), (c) ISO.org)

### Motivation

You should know the quality goals of your most important stakeholders, since they will influence fundamental architectural decisions. Make sure to be very concrete about these qualities, avoid buzzwords. If you as an architect do not know how the quality of your work will be judged …

### Form

A table with the most important quality goals and concrete scenarios, ordered by priorities.

See section 10 (Quality Requirements) for a complete overview of quality requirements.

### Examples

See the quality goals of each system under Real examples below. Start with HtmlSanityCheck and Traffic Pursuit Unit.

### *\< insert table of quality goals here\>*

## 1.3 Stakeholder

### Content

Explicit overview of stakeholders of the system, i.e. all person, roles or organizations that

- should know the architecture
- have to be convinced of the architecture
- have to work with the architecture or with code
- need the documentation of the architecture for their work
- have to come up with decisions about the system or its development

### Motivation

You should know all parties involved in development of the system or affected by the system. Otherwise, you may get nasty surprises later in the development process. These stakeholders determine the extent and the level of detail of your work and its results.

### Form

Table with role names, person names, and their expectations with respect to the architecture and its documentation.

### *\<complete the stakeholder table:\>*

| Role/Name  | Contact | Expectations |
|------------|---------|--------------|
| …          | …       | …            |

## Practical tips

### Tip 1-1: Give a compact summary of requirements and driving forces!

For several readers, arc42-section 1.1 will be the first thing they learn about the system.

Here you should express the business or project goals clearly and concisely. Give a brief overview of what problem the systems solves.

Note: Sometimes a requirements document relates to more than the single system that we describe in the architecture documentation.

If project scope and system scope are different, you should focus only the parts of the requirements that apply to this system.

Limit yourself to what is really important, the essence of the system.

Our rule of thumb:Less than one page, if possible. This page may contain a diagram if it supports the content. You should reference requirement documents if present.

Note: in some cases you probably need to write more:

- For systems with complex or extensive business requirements
- For systems without an existing (and reasonable) requirements documentation

### Tip 1-2: Limit yourself to the essential tasks and use cases!

In arc42 section 1.1, document a few fundamental use cases, features, procedures, processes or user stories (however you call those in your organization).

Limit yourself to a level of abstraction so that also outsiders are able to get an overview of the major tasks in a short period of time.

### Tip 1-3: Highlight the business goals of the system!

You should ensure that the business goals (objectives) are explicitly known. Actually, this should already be in the project contract, or in the requirements specifications…

Business objectives are often more global and on a higher level compared to the more detailed system requirements.

### Tip 1-4: Create an overview by grouping or clustering requirements!

Group or cluster similar use cases, user stories, procedures, functions, processes, tasks, or other functional requirements.

In order to provide an overview of the functions of your system, describe in your architecture documentation only the importance of these groups without going into detailed individual requirements.

The figure below shows an example: some ellipses group (cluster) multiple requirements, features or use cases. Some of them can be found in the table.

![Requirements cluster](images/introduction-and-goals/requirements-cluster.png)

| Requirements cluster | Description |
|----|----|
| Import Handling | Import-from-Mandator, Import-von-PrintShop, Import-from-Scanner, Import-from-CallCenter, Import-from-CAMS, … |
| Configuration | Configure-Person, Configure-PrintJob, Configure-ScanOCR, Configure-Reports, … |

### Tip 1-5: Make sure you can reference (existing) requirements!

Level: thorough

In case you are referencing existing requirements in the architecture documentation, e.g. to justify a design decision, you need to make sure that these requirements can be identified uniquely, by a short key or something similar.

- Sometimes you can take those IDs from the requirements documentation.
- If your requirements are managed by a tool (e.g. an issue tracker), you can use those ID’s - with some tools you even have stable URLs.

### Tip 1-6: Use activity diagrams to describe functional requirements!

Activity diagrams can do two things for you: give a good visual overview of activities and also explain the handling of special cases, alternatives, parallelisms or sequences. Potential drawback is the relatively high cost of creation and maintenance.

```mermaid
flowchart TD
    start(( )) --> auth[authenticate]
    auth --> select[select product]
    select --> private{private customer?}
    private -- yes --> vat[add VAT]
    private -- no --> vatid[request VAT_ID]
    vat --> invoice[create invoice]
    vatid --> invoice
    invoice --> stop((( )))
```

### Tip 1-7: Use BPMN diagrams to describe functional requirements!

In case your stakeholders perceive activity diagrams as too technical, you may use BPMN diagrams. The Business Process Model Notation explicitly addresses business stakeholders and can therefore be seen as an alternative to activity diagrams for describing business or technical processes.

### Tip 1-8: Use a numbered list to describe functional requirements!

In this context you could also use a numbered lists as simple and pragmatic way to describe activities, procedures or processes. The activity
diagram from tip-1-6 could then be documented as follows:

1.  Authentication
2.  Select a product
3.  Check customer type
    1.  Private customer, add the VAT (value-added tax)
    2.  Business customer, ask for the VAT-ID
4.  Create Invoice

In case you have to describe concurrent processes, activity diagrams see tip 1-6 are the better choice

### Tip 1-9: Use (semi) formal text to describe functional requirements!

It might be useful to document some important functions, processes or features in a semi-formal notation.

Consider the open-source PlantUML as an example. Given the following activity description, it can create a graphical version:

```
@startuml
start
  :authenticate;

  :select product;

  if (private customer?) then (yes)
    :add\nVAT;
  else (no)
    :request\nVAT_ID;
  endif

  :create invoice;
stop

@enduml
```

Activities are described between: and;, branches can be read as pseudo code and that way you combine the benefits of plain text with graphical representation.

PlantUML renders the code above to the following diagram:

```mermaid
flowchart TD
    start(( )) --> auth[authenticate]
    auth --> select[select product]
    select --> private{private customer?}
    private -- yes --> vat[add VAT]
    private -- no --> vatid[request VAT_ID]
    vat --> invoice[create invoice]
    vatid --> invoice
    invoice --> stop((( )))
```

### Tip 1-10: Use 'exemplary business process models' to describe functional requirements!

You can describe functional requiremens as “exemplary business process model”. They describe processes from the viewpoint of stakeholder and the tools and materials used.

Please consider the following example:

![Exemplary business process model](images/introduction-and-goals/business-process-model.png)

### Tip 1-11: Always work with explicit quality requirements!

Level: essential

Requirement documents often focus on functional requirements.

Quality goals (and quality-requirements) remain implicit (and therefore unclear, uncertain, interpretable …). However, you can captures the desired quality attributes relatively easy, by using scenarios, see tip-1-12.

### Tip 1-12: Explain quality requirements through scenarios!

Level: essential

Quality scenarios explain in short sentences how the system should react in certain situations at certain events. There are several categories of these scenarios:

- Usage scenarios: how does the system react in certain types of use? In the example below: The execution time of an HTML-validation must not exceed 5 seconds.
- Change scenarios: how does the system behave when you change it or extend it? This allows you to identify how fast certain kinds of changes or extensions can be done or how much effort is probably needed.
- Failure or downtime scenarios: how does the system behave when a serious problem occurs, such as the failure of central hardware or software components.

![Quality requirements scenarios](images/introduction-and-goals/quality-scenario-schematic.png)

Scenarios may relate to a variety of possible quality attributes, which are structured hierarchically by current quality models (e.g. ISO-25010).

##### Example scenarios:

**Change scenarios:**

- A new algorithm for the routing of robots in a high-bay warehouse needs to be integrated. One developer can make this change within 4 hours including the modifications of the build and the unit and integration tests
- At the end of the year, the output format of the (annual) reports must be adjusted to fit new legal requirements. All required data are already in the database and the changes affect layout, formatting and aggregations. These changes can be fully implemented within at most 60 person-hours.

**Usage scenarios**

- The system selects the necessary data for the XY-process within 1 second (up to 100 concurrent users) or within 3 seconds (up to 1,000 concurrent users).
- After switching on, it takes at most 4 seconds until the navigation system accepts input from the GUI.

### Tip 1-13: If you do not get quality requirements, make your assumptions \*explicit\*!

Level: essential

We experience again and again that development teams lack explicit quality requirements from customers or key stakeholders.

That leaves the quality goals implicit leading to a high risk of misunderstanding and dissatisfaction of all the people involved.

Our advice: Make explicit *assumptions* about appropriate quality goals, based on your knowledge and experience - take an *educated guess*.

Together with 2-3 team members, you could write down those assumptions as scenarios and discuss these *educated guesses* with your stakeholders. Such assumptions are always better than having no explicit quality requirements!

### Tip 1-14: Use checklists for quality requirements!

Level: thorough

With its hierarchical representation (see the diagram below), the ISO standard 25010:2023 provides a good checklist for top-level quality “topics”.

As a more practical alternative, consider the arc42 subproject “quality requirements examples” (see tip 1-15) for around 150 real-world examples of quality requirements.

```mermaid
flowchart LR
    iso([ISO/IEC 25010:2023])
    iso --- c1([Functional suitability])
    c1 --- s1[Functional completeness]
    c1 --- s2[Functional appropriateness]
    c1 --- s3[Functional correctness]
    iso --- c2([Performance efficiency])
    c2 --- s4[Time behaviour]
    c2 --- s5[Resource utilization]
    c2 --- s6[Capacity]
    iso --- c3([Compatibility])
    c3 --- s7[Co-existence]
    c3 --- s8[Interoperability]
    iso --- c4([Interaction capability])
    c4 --- s9[Appropriateness recognizability]
    c4 --- s10[Learnability]
    c4 --- s11[Operability]
    c4 --- s12[User error protection]
    c4 --- s13[User engagement]
    c4 --- s14[Inclusivity]
    c4 --- s15[User assistance]
    c4 --- s16[Self-descriptiveness]
    iso --- c5([Reliability])
    c5 --- s17[Faultlessness]
    c5 --- s18[Availability]
    c5 --- s19[Fault tolerance]
    c5 --- s20[Recoverability]
    iso --- c6([Security])
    c6 --- s21[Confidentiality]
    c6 --- s22[Integrity]
    c6 --- s23[Non-repudiation]
    c6 --- s24[Accountability]
    c6 --- s25[Authenticity]
    c6 --- s26[Resistance]
    iso --- c7([Maintainability])
    c7 --- s27[Modularity]
    c7 --- s28[Reusability]
    c7 --- s29[Analysability]
    c7 --- s30[Modifiability]
    c7 --- s31[Testability]
    iso --- c8([Flexibility])
    c8 --- s32[Adaptability]
    c8 --- s33[Scalability]
    c8 --- s34[Installability]
    c8 --- s35[Replaceability]
    iso --- c9([Safety])
    c9 --- s36[Operational constraint]
    c9 --- s37[Risk identification]
    c9 --- s38[Fail safe]
    c9 --- s39[Hazard warning]
    c9 --- s40[Safe integration]
```

Some common “quality topics” are:

- availability
- modifiability
- maintainability
- reliability / robustness
- performance (runtime efficiency)
- security
- safety
- usability
- testability

### Tip 1-15: Use examples to work out quality goals together with your stakeholders!

Asking stakeholders “what are your quality requirements?” usually produces silence, or buzzwords. Hardly anybody can write a measurable quality requirement from a blank page.

Reacting to one, though, is easy. Put a concrete example in front of people and they will tell you immediately that the number is far too high, that this particular quality does not matter for their system at all, or that you have just hit the one thing they really care about. That reaction is the requirement - you only have to write it down.

```mermaid
flowchart LR
    show["<b>1. Show a real example</b><br/>Put a ready-made scenario from the<br/>arc42 quality model in front of them"]
    react["<b>2. Let them react</b><br/>'far too slow' · 'that one is critical' ·<br/>'we don't care about this'"]
    rewrite["<b>3. Rewrite it as your own</b><br/>Keep the structure, change the<br/>context and the numbers"]
    show --> react --> rewrite
    rewrite -. "repeat for the next quality goal" .-> show
```

The arc42 quality model (quality.arc42.org) gives you the raw material for this: around 150 example requirements, plus some 190 quality characteristics to help you find the right term in the first place.

Take one that is roughly in the area you want to discuss, for example:

**Requirement.** All automated unit tests for a subsystem must execute quickly enough to give developers rapid feedback.

**Acceptance criteria**

- All unit tests for a subsystem complete in less than 180 seconds
- Test execution time is measured on standard CI/CD infrastructure

from Q42, “Quick unit tests” (quality.arc42.org)

Then let your stakeholders argue with the numbers. Keep the structure, replace the context and the thresholds with theirs, and you have a quality requirement that is specific, measurable, and actually agreed on.

See tip 1-12 for the anatomy of such scenarios, and tip 1-24 for more on the quality model itself.

### Tip 1-16: Describe only the top 3-5 quality goals in the introduction!

Level: lean

Although you must meet all quality goals that are required by the stakeholders, you should keep this section of the documentation short. Here, in section 1.2, you describe only a handful (top 3-5) of these requirements.

Use brief explanations with scenarios (see tip IV-12), not only keywords.

All the other qualities goals and requirements can either be found in the requirements specification or in the quality tree in arc42 section 10.

### Tip 1-17: Combine quality goals with the action points of the 'solutions strategy' section!

Sometimes you take decisions based on concrete and specific quality requirements. In such cases, it helps to document these quality goals and the resulting decisions in a consolidated table. We propose that you put such a table into the arc42 section 4 (solution strategy) (see especially tip 4-2 (solution strategy as table)).

Here, in arc42-section 1.2 (quality goals), you then only add a reference.

### Tip 1-18: Defer detailed and complete quality requirements to arc42 section 10!

Level: thorough

Describe the complete detailed quality requirements in arc42 section 10. Section 1 (here) shall only contain a *handful* of the most important or critical of such requirements.

Collect the rest in arc42 section 10 (quality requirements), with detailed and specific scenarios.

### Tip 1-19: Search broadly for stakeholders!

Level: essential

You should know **all parties** involved in development of the system or affected by the system.

In order to give you some ideas, we came up with a frightening long list of possible stakeholders. All these people or roles may have an interest in the architecture or its documentation …

Analyst, Business Analyst, (other) architects, auditor, supervisory board, project sponsor, public authority, council, build manager, business manager, database administrator, end users, enterprise architect, developer, external service providers, external partners, department, technical administrator, hardware engineer, hotline / support, infrastructure planners, integrator, IT strategy, lawyer, configuration manager, control panel, customer, steering committee, management, neighboring systems, network administrator, operator, product managers, product owners, project managers, QA department, release manager, rollout manager, Scrum Master, security officers, system integrator, tester, UX designers, related projects, maintenance team, designers, suppliers

### Tip 1-20: Describe the expectations of stakeholders!

Level: essential

Clarify the expectations of the stakeholders regarding the architecture and its documentation. Ask for expected content, form and eventually required details.

Asking the stakeholders for their expectations will result in numerous benefits, even if it does not necessarily sound like architectural work:

- You respond to the specific needs of the stakeholders and thus achieve greater satisfaction among your target audience
- You avoid unnessessary work, because you focus on the content / topics that really matter to your stakeholders.
- You avoid documenting things which might not be relevant.

### Tip 1-21: Maintain a stakeholder table!

Level: essential, thorough

You should explicitly represent the expectations of these stakeholders (see above) with respect to the architecture and its documentation in the form of a table.

###### Minimal stakeholder table

You can find a minimal version in the table below, which only outlines the expectations or required artifacts.

| Role | Expectation |
|----|----|
| Administrator | Deployment-overview, installation and operations details, firewalls |
| QA department | Description of the interfaces for load testing, possible measuring points for performance testing, technical concept for security and reliability |

**Table: Stakeholder table with roles and expectation**

###### Detailed stakeholder table

The table below shows a more detailed version including the relevance for approval and contact information. Please pay attention to any changes in the project teams and add next to the concrete persons, if necessary, also their replacement and work areas / departments / organization respectively.

| Role | Contact | Relevance for approval | Expectation |
|----|----|----|----|
| Project leader | Ms. Foobar, Ph.D. | High | Overview technical risk, external interfaces |
| Project sponsor | Mrs. Lovelace, Ph.D. | High | Proof that the top-3 quality goals can be achieved |
| Backend Developer | Bruno Batch | None | Persistenz and reporting concept, Details DWH interface |

**More detailed stakeholder table**

### Tip 1-22: Skip the stakeholder table if your management already maintains it!

Level: lean

Do not document the stakeholder table if your management already maintains a consistent stakeholder overview (including their respective expectations regarding architecture work).

In case your management (e.g. project management or product owner) takes the overview of stakeholders seriously and therefore maintains a stakeholder table, you should only cross-reference it in the architecture documentation.

But be careful: in our experience, project managers focus rather on organizational information about stakeholders (e.g., contact details and contact persons). In arc42 we need information about the specific expectations of the stakeholders with regards to the architecture and its documentation. We therefore propose that architect usually maintain the stakeholder table themselves …

### Tip 1-23: Classify your stakeholders by interest and influence!

Level: lean

Especially while working under time pressure, you can only take care of a few stakeholders. In such cases, you could use a visual classification by interest and influence instead of a stakeholder table. Such a classification can be done very informally by gathering the team around a flipchart and put the outcome into the documentation as needed.

```mermaid
quadrantChart
    x-axis Low interest --> High interest
    y-axis "Low influence / power" --> "High influence / power"
    quadrant-1 intensively care for
    quadrant-2 satisfy
    quadrant-3 "observe (minimal effort)"
    quadrant-4 "inform & involve"
```

- High impact, great interest: you should involve these people intensively and/or take care of them. Do everything to satisfy this category of stakeholders in all respects. Communication pro-actively with them.
- High impact, low interest: invest just as much effort as needed to satisfy these stakeholders
- Low impact, high interest: these stakeholders can be very helpful for the work on the system: involve them actively and keep them appropriately informed. They can particularly provide feedback on all types of technical or domain details.
- Little effect, low interest: here you could minimize your effort and only provide the information these stakeholders would consume when necessary

Ideally, you have a stakeholder table plus such a classification.

> Note: some stakeholders might assess their own influence / power higher than you reflect it in your classification. Publishing this matrix could therefore lead to some frustration among your stakeholders. In case of doubt, keep it private.

### Tip 1-24: Make use of the (open-source) arc42 Quality Model and its many examples!

Sometimes you or your stakeholders might have no idea how to express certain quality requirements. That’s why we started collecting examples, freely available as Q42, the arc42 quality model (quality.arc42.org).

Please note: That collections is neither complete nor perfect - use it as a starting point!

### Tip 1-25: Let an AI agent review your documentation against the arc42 requirements!

A newer class of tools uses LLM-based agents to check arc42 documentation section by section against what arc42 expects. This complements, rather than replaces, a human review.

One example is arc42agentic, an open-source agent system you can use with agentic coding assistants (e.g. VS Code with GitHub Copilot, or via APM). It reviews each section against the arc42 requirements, and additionally runs cross-section consistency checks: do your quality goals (section 1) match your solution strategy (section 4)? Does your context (section 3) match your building blocks (section 5)?

This isn’t specific to section 1: the same approach applies across all twelve sections.

> Note: treat the output as a structured first review, not a replacement for your own judgement. Apply the same scrutiny you’d give any LLM output.

## Real examples

Section 1 of twelve real systems, as their teams wrote it. They are whole sections, not model answers: an "arc42 review note" inside one says what it does well and what it misses. The diagrams are part of the examples, so open them.

### biking2

biking.michael-simons.eu is a project for

- tracking my bike activities
- evaluating technology
- learn stuff
- showcasing my skills

#### Requirements Overview

**What is biking2?**

The main purpose of _biking2_ is keeping track of bicycles and their milages as well as converting _Garmin_ Training Center XML (tcx) files to standard GPS Exchange Format (GPX) files and storing them in an accessible way.

In addition _biking2_ is used to study and evaluate technology, patterns and frameworks. The functional requirements are simple enough to leave enough room for concentration on quality goals.

**Main features**

- Store bikes and their milages
- Convert tcx files to GPX files and provide them in a library of tracks
- Visualize those tracks on a map and provide a way to embed them in other webpages
- Visualize biking activities with images
- Optional, near real time, tracking of a biker

The application must only handle exactly one user with write permissions.

Most bike aficionados have problems understanding the question “why more than one bike?”, the system should be able to keep track of everything between 2 and 10 bikes for one user, storing 1 total milage per bike and month. All milages per month, year and other metrics should be derived from this running total, so that the user only needs to look at his odometer and enter the value.

The application should store an “unlimited” number of tracks.

The images should be collected from Daily Fratze, the source are all images that are tagged with “Radtour”. In addition the user should be able to provide an “unlimited” number of “gallery pictures” together with a date and a short description.

#### Quality Goals

| Nr. | Quality           | Motivation                                                                                                                                                                   |
| --- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Understandability | The functional requirements are simple enough to allow a simple, understandable solution that allows focus on learning about new Java 8 features, Spring Boot and AngularJS. |
| 2   | Efficiency        | Collecting milage data should be a no brainer: reading the milage from an odometer and entering it.                                                                          |
| 3   | Interoperability  | The application should provide a simple API that allows access to new clients.                                                                                               |
| 4   | Attractiveness    | Collected milages should be presented in easy to grasp charts.                                                                                                               |
| 5   | Testability       | The architecture should allow easy testing of all main building blocks.                                                                                                      |

#### Stakeholders

| Role / Name         | Goal / Boundaries                                                                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Developers          | Developers who want to learn about developing modern applications with Spring Boot and various frontends, preferably using _Java 8_ in the backend.                |
| Bikers              | Bike aficionados that are looking for a non-Excel, self-hosted solution to keep track of their bikes and milages.                                                  |
| Software Architects | Looking for an _arc42_ example; want to get ideas for their daily work.                                                                                            |
| Michael Simons      | Improving his skills; wants to blog about Spring Boot; looking for a topic he can eventually hold a talk about; needed a project to try out new _Java 8_ features. |

### docToolchain v4

docToolchain is an open-source implementation of the _docs-as-code_ approach for software architecture documentation. It processes AsciiDoc source files and generates documentation in multiple output formats (HTML, PDF, DocBook, Reveal.js slides, microsites). Beyond format conversion, docToolchain integrates with external systems — Atlassian Confluence and Jira, Enterprise Architect, Structurizr, Excel, PowerPoint, and Visio — to import data into documentation or publish documentation to collaboration platforms.

v4 represents a fundamental shift: from a Gradle-based build tool to a lightweight, LLM-native docs-as-code platform. Gradle is removed entirely (ADR-3), the `core/` compilation module is dissolved back into scripts, jBake is replaced by a custom Groovy-based site generator (ADR-4), and the strategic focus shifts to LLM integration via MCP, Skills, Prompts, and Semantic Anchors (ADR-5).

#### Requirements Overview

The core functional requirements are:

- **Document generation**: Convert AsciiDoc sources with embedded PlantUML diagrams to HTML, PDF, DocBook, and Reveal.js slides
- **Microsite generation**: Build complete static documentation websites with a modern UI, using a custom Groovy-based generator (replacing jBake)
- **Confluence publishing**: Publish generated HTML pages to Atlassian Confluence, maintaining page hierarchies, attachments, and labels
- **Jira integration**: Export Jira issues and sprint changelogs to AsciiDoc or Excel format for inclusion in documentation
- **External tool import**: Extract diagrams from Enterprise Architect, Structurizr, Visio, and PowerPoint; import tables from Excel; convert Markdown to AsciiDoc
- **Git metadata extraction**: Generate changelogs and contributor lists from Git history
- **Cross-platform CLI**: Provide a single command-line interface (`dtcw`) that works on Linux, macOS (including Apple Silicon), and Windows. _v4 scope:_ Linux and macOS run natively; **Windows is supported via WSL2** in v4 — the native `dtcw.ps1`/`dtcw.bat` v4 execution path is not yet implemented (Chapter 11 debt).
- **Multiple execution environments**: Support local installation, Docker containers, and SDKMAN-based installation
- **Zero-configuration start**: Enable first-time users to generate documentation with minimal setup
- **LLM-native document access**: Provide structured document navigation and modification via MCP server (daCLI), supporting Skills, Prompts, and Semantic Anchors
- **Fast execution**: Minimal startup overhead — no build framework initialization, no daemon, no dependency resolution at runtime

#### Quality Goals

These are the top five quality goals that **drive** the architecture decisions in this document. Further quality characteristics (LLM friendliness, LLM-managed configuration, modern UI, v3 backward compatibility, script-first maintainability, minimal repository footprint, clean uninstallation) are elaborated as derived requirements in the Chapter 10 quality tree, each cross-linked to its quality scenario.

| Priority | Quality Goal                       | Scenario                                                                                                                                                                                                                             |
| -------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1        | No implicit cloud processing       | No data leaves the user’s machine unless explicitly configured. External services (kroki.io, Confluence, Jira) trigger a warning. Default diagram rendering is local via Docker. (QS-16)                                             |
| 2        | Performance (Startup + Throughput) | Startup under 3 seconds, 50-page HTML generation under 10 seconds. No Gradle daemon, no dependency resolution overhead. (QS-9)                                                                                                       |
| 3        | Cross-platform portability         | Identical output on Linux, macOS (including Apple Silicon), and Windows across local, Docker, and SDKMAN environments. In v4, Windows is covered via WSL2; a native Windows wrapper path is planned (Chapter 11 debt). (QS-2, QS-10) |
| 4        | Actionable error guidance          | When something fails, docToolchain tells the user what to do — not what went wrong. Every error message is a concrete action: which file to close, which config to set, which command to run. (QS-17)                                |
| 5        | Ease of adoption                   | A developer generates HTML documentation in under 5 minutes using only `dtcw`, including automatic Java and docToolchain installation. (QS-3, QS-6)                                                                                  |

#### Stakeholders

| Role/Name               | Contact                                                    | Expectations                                                                                                                                 |
| ----------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Documentation Author    | Technical writers and developers writing docs              | Simple CLI to generate and preview documentation. Seamless integration with editors, version control, and LLM assistants.                    |
| LLM Agent               | AI assistants (Claude, ChatGPT, etc.) via daCLI MCP server | Structured document access, section-level read/write, search, validation. Machine-readable Semantic Anchors for reliable navigation.         |
| Contributor / Developer | Open-source contributors extending docToolchain            | Script-first architecture — no compilation step, no build system knowledge required. Fast feedback loop. Clear, simple codebase.             |
| DevOps Engineer         | CI/CD pipeline maintainers                                 | Headless execution mode, Docker support, predictable exit codes. Fast builds without Gradle overhead.                                        |
| Project Maintainer      | Ralf D. Mueller and core team                              | Sustainable, lightweight architecture. No dependency on unmaintained upstream projects (Gradle plugins, jBake). Full control over the stack. |
| End User                | Readers of generated documentation                         | Modern, accessible UI in HTML and PDF. Responsive microsites with dark mode, search, and clear navigation.                                   |

### M&M Data Migration

#### Purpose of the System

This document describes the software architecture of **M&M** \[1\], a system for migrating roughly 20 million person and account records belonging to _Fies und Teuer AG_, a financial-services organization. \[2\]

The client behind M&M has been running a number of mainframe applications (COBOL, VSAM) since about 1970 to maintain person, account and bank data. Those systems are currently being replaced by a homogeneous Java application, built by a separate project running in parallel with M&M.

Fies und Teuer AG has around 20 million customers in Germany and maintains more than 50 million accounts for them. Customers can be natural persons or legal entities, in some cases also other kinds of organizations (federations, clubs and associations).

Besides pure posting information, accounts also hold statistical and other finance-related information about the customers, about persons associated with them (a spouse, for example) or about organizations associated with them (a company they run, for example).

The meaning of this account and posting information, and of the attributes it contains, has changed considerably over the operational lifetime of the existing application. To move to the new, consolidated object model, a team of about 20 domain experts drew up a body of several hundred business rules that the migration has to follow.

All existing data has to be migrated out of its present format (VSAM files, EBCDIC encoding) into that Java object model. Performing this migration is the job of the system described here.

```mermaid
flowchart LR
    old["existing<br/>mainframe system<br/><br/>basis: VSAM"]
    data["account data<br/>bank data<br/>person data<br/>address data"]
    new["future<br/>client/server system<br/><br/>basis: Java and OO"]
    old -- holds --> data -- migrate --> new
```

_Purpose of the system: migrating existing data_

#### Starting Situation of the Existing Data

Previously the data was organized around **accounts**.

For any operation, clerks first had to identify the accounts concerned; only then could business operations (postings, enquiries) be carried out for the persons involved.

As Fies und Teuer AG becomes more customer-oriented, the data is in future to be organized around **persons**.

The source data arrives as a set of files on tape whose entries have to be matched up with one another according to business criteria.

Key and code systems that used to apply have to be carried over into new keys. Example: the old tariff class “T13” becomes the new tariff class “annual payment without early-payment discount”.

#### Intended Audience

- All stakeholders of M&M named in section 1.3 of this documentation.
- Software developers, architects and technical project managers looking for examples of an architecture documentation based on the arc42 template.
- People working in IT projects who want to make their life in software architecture easier by falling back on a proven documentation template.
- Those who still believe that templates are the devil’s work and that architectures belong on the back of a used envelope. They can read here how it can be done differently.

#### 1.1 Requirements Overview

The most important functional requirements:

- Existing customer, account and address data is to be migrated out of the present VSAM \[4\]-based mainframe programs, from EBCDIC format into the object model of a Java application currently under development (Unicode/ASCII).
- The source data arrives as a set of files, or “tapes”, whose entries have to be matched up with one another according to business criteria.
- The data used to be organized by accounts; in the new system, persons are the point of reference.
- Parts of the former key and code systems are to be carried over into new keys.

#### 1.2 Quality Goals

The primary quality goals of M&M are:

| Priority | Quality goal                 | Scenario                                                                                                                 |
| -------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 1        | **Efficiency (performance)** | Migrate roughly 20 million person and account records within at most 24 hours.                                           |
| 2        | **Correctness**              | The migration has to be audit-proof and legally sound. This calls for suitable measures to prevent and to detect errors. |

##### Non-Goals

What M&M is explicitly _not_ meant to achieve:

- Modifiability or flexibility of the business transformation rules — the migration happens exactly once.
- There are no special security requirements. M&M runs in production only a single time, and it does so inside a secured data centre.

#### 1.3 Stakeholders

| Role                                          | Description, goal and intention                                                                                                                                            |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Management of Fies und Teuer AG               | Wants a smooth and error-free migration.                                                                                                                                   |
| The 20 million customers of Fies und Teuer AG | Care that their finance-related information is migrated correctly. These stakeholders never appear in the course of the project at all; they are involved only indirectly. |
| Formal audit / accounting review              | Watches over the legal and bookkeeping correctness of the migration.                                                                                                       |
| The tabloid press                             | Keeps a particularly close eye on Fies und Teuer AG. Any misconduct by the company is published without mercy. :-)                                                         |

\[1\] M&M stands for **M**igration von **M**assendaten — migration of mass data.

\[2\] As you can easily guess, I deliberately changed the name of this organization. In German, _fies und teuer_ means roughly _nasty and expensive_.

\[4\] VSAM = Virtual Storage Access Method, an access method for files used by IBM mainframes. A VSAM file consists of a metadata catalogue plus at least one physical file. Incidentally, there is a German saying about it: _“VSAM ist grausam”_ — VSAM is gruesome.

### FotoMaX

#### Introduction and Goals

This chapter describes the key requirements and driving forces that must be considered when implementing the software architecture and developing the system.

##### About FotoMaX

FotoMaX is a white label solution for ordering photo products. It enables retailers of various types to offer their own customers additional services related to the processing and ordering of photographic content. This solution consists of two parts, the device hardware and software, which in their combination are set up at various partners as “Sales Units” or just “Units”. This document primarily describes the software and only discusses the hardware when it influences the software design significantly.

FotoMaX does not take care of the actual printing of the orders. It provides the link between the companies that set up a sales unit in their stores and those that do the actual printing of the photo products. Based on the chosen version of FotoMaX, these could even be the same companies. The products are paid directly in the respective store or via mobile payment solutions.

In the simplest case, printing takes place directly in the store (“FotoMaX Standalone”) or can be forwarded to a print shop (“FotoMaX Connect”) to allow a larger variety of products like clothes, coffee cups or posters.

Typical points of sale:

- Supermarkets
- Drugstores
- Hotels
- …

##### Quality Goals

_The original places its quality requirements directly after this chapter, as a section of their own._

##### Stakeholders

The following people represent a particular view of the system and should therefore be consulted in fundamental decisions.

> Please note that these persons and their contact details are purely fictional. Similarities to existing companies or persons are therefore purely coincidental.

| Name             | Contact                      | Role                     |
| ---------------- | ---------------------------- | ------------------------ |
| Hannelore Meier  | Hannelore.Meier@fotomax.net  | Partner Manager Europe   |
| Marcus Heinemann | Marcus.Heinemann@fotomax.net | End-User Representative  |
| Mareike Edelman  | Mareike.Edelman@fotomax.net  | Operation Manager Europe |
| Peter Laudner    | Peter.Laudner@fotomax.net    | Enterprise Architect     |

### Heldenhelfer

#### Requirements Overview

A detailed description about the Goals and Requirements of the HELD-Application can be found in the technical modelling file, which is internally available.

The epics and user stories are maintained in JIRA

#### Quality Goals

The main quality goals of the project are the following:

1.  A member is not able to see the email addresses of other members that are not in the same club.
2.  A member of a club tries to access private information of another club of which he is not a member and fails to do so.
3.  Users with disabilities can use all the functions of the HELD portal.
4.  The HELD applications gives clear feedback within error messages and helps the user to solve them.
5.  A member wants use the Hero portal and is able to do so with an ordinary device.

#### Stakeholders

| Role/Name       | Contact                                                                          | Expectations                                                                               |
| --------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Product Manager | Smarte Region Würzburg | Reliable and efficient in terms of providing the necessary requirements                    |
| Product Owner   | Smart and Public Team                             | Flexible with regard to new functions                                                      |
| Developer       | Smart and Public Team                             | Flexible and reliable in terms of code maintenance and testability.                        |
| Tester          | Smart and Public Team                             | Reliable in terms of testing the functional requirements as well as the quality scenarios. |

### HtmlSanityCheck

_arc42 on this example: the HTML Sanity Checker is an extremely simple and small system. The overview is an informal diagram with a brief textual explanation. The quality goals are simple scenarios, organized by priority in a table._

HtmlSC supports authors creating digital formats by checking hyperlinks, images and similar resources.

#### 1.1 Requirements Overview

The overall goal of HtmlSC is to create neat and clear reports, showing errors within HTML files. Below you find a sample report.

![Sample report](images/introduction-and-goals/htmlsc-sample-report.jpg)

HtmlSanityCheck (HtmlSC) checks HTML for semantic errors, like broken links and missing images. It has been created to support authors who create HTML as output format.

1.  Authors write in formats like AsciiDoc, Markdown or other formats, which are transformed to HTML by the corresponding generators.
2.  HtmlSC checks the generated HTML for broken links, missing images and other semantic issues.
3.  HtmlSC creates a test report, similar to the well-known unit test report.

![HtmlSC goal: Semantic checking of HTML pages](images/introduction-and-goals/htmlsc-overview.png)

##### Basic Usage

1.  A user configures the location (directory and filename) of one or several HTML file(s), and the corresponding images directory.
2.  HtmlSC performs various checks on the HTML and
3.  reports its results either on the console or as HTML report.

HtmlSC can run from the command line or as Gradle plugin.

##### Basic Requirements

| ID  | Requirement                    | Explanation                                                                                                                                                             |
| :-- | :----------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G-1 | Check HTML for semantic errors | HtmlSC checks HTML files for semantic errors, like broken links.                                                                                                        |
| G-2 | Gradle and Maven Plugin        | HtmlSC can be run/used as Gradle and Maven plugin.                                                                                                                      |
| G-3 | Multiple input files           | Configurable for a set of files, processed in a single _run_, HtmlSC produces a joint report.                                                                           |
| G-4 | Suggestions                    | When HtmlSC detects errors, it shall identify suggestions or alternatives that might _repair_ the error.                                                                |
| G-5 | Configurable                   | Several features of checks shall be configurable, especially input files/location, output directory, timeouts and status-code behavior for checking external links etc. |

##### Required Checks

HtmlSC shall provide the following checks in HTML files:

| Check                   | Explanation                                                                                                      |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Missing images          | Check all image tags if the referenced image files exist.                                                        |
| Broken internal links   | Check all internal links from anchor-tags (\`href=”#XYZ”) if the link targets “XYZ” are defined.                 |
| Missing local resources | Check if referenced files (e.g. css, js, pdf) are missing.                                                       |
| Duplicate link targets  | Check all link targets (… id=”XYZ”) if the id’s (“XYZ”)are unique.                                               |
| Malformed links         | Check all links for syntactical correctness.                                                                     |
| Illegal link targets    | Check for malformed or illegal anchors (link targets).                                                           |
| Broken external links   | Check external links for both syntax and availability.                                                           |
| Broken ImageMaps        | Though ImageMaps are a rarely used HTML construct, HtmlSC shall identify the most common errors in their usage.  |

#### 1.2 Quality Goals

| Priority                          | Quality Goal | Scenario                                                                                                         |
| --------------------------------- | :----------- | :--------------------------------------------------------------------------------------------------------------- |
| 1                                 | Correctness  | Every broken internal link (cross reference) is found.                                                           |
| 1                                 | Correctness  | Every potential semantic error is found and reported. In case of doubt \[1\], report and let the user decide.    |
| 1                                 | Safety       | Content of the files to be checked is _never_ altered.                                                           |
| 2                                 | Flexibility  | Multiple checking algorithms, report formats and clients. At least Gradle and command-line have to be supported. |
| 2                                 | Correctness  | Correctness of every checker is automatically tested for positive AND negative cases.                            |
| 3                                 | Performance  | Check of 100kB html file performed under 10 secs (excluding Gradle startup)                                      |

**arc42 review note (Gernot Starke): priority inflation in the quality goals.** Prioritised quality goals, each with a concrete scenario, is exactly what section 1.2 asks for — many real-world documentations stop at a bare list of quality words. Two remarks: three of the six rows share priority 1, which blunts the prioritisation (if everything is top priority, nothing is), and the goal named _Safety_ is really a statement about not altering the checked files — naming it per a quality model such as ISO 25010 (_integrity_) would make the table comparable across systems.

#### 1.3 Stakeholders

Remark: For our simple HtmlSC example we have an extremely limited number of stakeholders, in real-life you will most likely have many more stakeholders!

| Role                 | Description                               | Goal, Intention                                                                   |
| -------------------- | :---------------------------------------- | :-------------------------------------------------------------------------------- |
| Documentation author | writes documentation with HTML output     | wants to check that the resulting document contains good links, image references. |
| arc42 user           | uses arc42 for architecture documentation | wants a small but practical example of _how to apply arc42_.                      |
| software developer   |                                           | wants an example of pragmatic architecture documentation                          |

\[1\] Especially when checking external links, the correctness of links depends on external factors, like network availability, latency or server configuration, where HtmlSC cannot always identify the root cause of potential problems.

### MaMa-CRM

This document describes the MaMa-CRM platform, a software product family to coordinate processes between mass-market-service-providers and their clients. MaMa-CRM provides the foundation for individual systems, which have to be customized or configured for specific CRM domains.

MaMa-CRM has been built and is being operated by an innovative datacenter (let’s call it InDAC \[1\]) – a company providing a variety of hosted software services to its clients. Within business process outsourcing initiatives, InDAC is operating specific instances of MaMa-CRM for its customers.

Let’s clarify MaMa-CRM’s scope with a few brief examples (you’ll find more details in the requirements overview):

- Telecommunication providers offer new or updated tariffs to their customers. These have several possibilities, like email, phone, letter or fax, to respond or issue support queries regarding such offers.
- Retail organizations send specific advertising or marketing material to certain parts of their customers. Again, these can react on several different communication channels. These kinds of advertisements are called _target group marketing_.
- Insurance companies propose modifications or enhancements of existing contracts to specific customer groups. Insured persons or organizations can react over different communication channels, like phone, mail, email or even in person. In case they accept this proposal, they have to submit a legally binding signature.

The following figure shows a generalized overview:

![MaMa - Generalized Overview](images/introduction-and-goals/mama-generalized-overview.png)

In that figure, the mandator represents an arbitrary company or organization serving mass market customers. MaMa, our system, can host CRM campaigns for many different mandators from different industries.

#### 1.1 Requirements Overview

MaMa-CRM controls customer relationship CRM campaigns, which InDAC (the contractor of MaMa) conducts for his mandators. InDACs’ mandators are companies like insurance or telco enterprises – which themselves offer services or products to mass market customers. These mandators outsource their CRM related business processes to InDAC.

MaMa-CRM shall support the following campaign types:

- Changes to tariffs or contracts for insurance companies, telecom and internet service providers and energy suppliers. You’ll find a detailed example for this process below.
- Processing of billing information for call-by-call telephone service providers: Mandator submits billing data to MaMa, which coordinates printing, submission and support for the resulting invoices. Management or handling of payments is out-of-scope for MaMa-CRM.
- Management of binary images for credit card and insurance companies, which print cardholders’ images onto the cards to prevent misuse. The German e-Health card belongs to this type.
- Meter reading for either energy or water providing companies or large-scale real-estate enterprises.

As MaMa is the foundation for a whole family of CRM systems, it shall be adaptable to a variety of different input and output interfaces and channels without any source code modification! This interface flexibility is detailed in section 1.1.2.

##### 1.1.1 Campaign Example: Mobile Phone Contract Modification

An example shall clarify the complex business and technical requirements to MaMa.

MoPho is a (hypothetical) mobile phone provider with a large customer base and a variety of different tariff options (flat fee, time-based, volume-based etc.). Some of these tariffs or tariff combinations are not marketable any longer (a shorthand for “MoPho does not earn its’ desired profit from them… - but that’s another story). Others are technically outdated.

In their ongoing effort to optimize their business, MoPho management decided to streamline their tariff landscape. Within a large campaign they contact every customer with outdated tariffs and offer upgrades to new and mostly more beneficial tariff options. Some customers get to pay less, but have to accept a longer contract duration. Others will have to pay a little more, but receive additional services, increased capacity, bandwidth or other benefits. In all cases where customers accept the new tariff offer, the formal contract between MoPho and the customer has to be updated, which requires a valid signature to be legally binding \[2\].

MoPho intends to inform certain customers via printed letters of the new tariff offerings. Customers can react via letter, fax, phone or in person at one of MoPho’s many sales outlets. As MoPho’s core competency are _phone services_, it doesn’t want to bother with printing letters, scanning and processing replies, answering phone inquiries and dealing with other out-of-scope activities. Therefore they employ MaMa-CRM as an all-around carefree solution. Look at MaMa’s approach to this scenario:

![Telecommunication Example Scenario](images/introduction-and-goals/mama-telco-scenario.png)

The 9 steps depicted in that scenario need some explanation:

1.  MoPho selects pertained customers from its internal IT systems. We’re talking about a 30+ million customer base and approximately 10 million of those customers will be part of this campaign. MoPho exports their address-, contract- and tariff data and transmits these to MaMa-CRM. MaMa imports this customer data.
2.  MaMa forwards only the relevant parts of customer data to the print service provider (a «Partner»). This company creates personalized letters from address and tariff data, prints those letters and finally delivers them to the postal service (which ensures the letters finally end up in customers’ mailboxes).
3.  MaMa now informs the call center (also a «Partner») participating in this campaign, so they can prepare for the customers reaction.
4.  In the meantime the print service has delivered the letters to the postal service, which delivers letters to the customers. This is more difficult than it sounds: 1-5% of addresses tend to change within 12 month, depending on the customer base. Some customers refuse to accept marketing letters. The postal service informs MaMa about all the problematic cases (address unknown, forwarding request etc.), so MaMa can decide on further activities.
5.  The customers decide what to do with the letter: There’s a multitude of options here:
    - Customer fills out the enclosed reply form and signs it.
    - Customer fills out the reply form, but forgets to sign it.
    - Customer does not understand this offer and sends written inquiry by letter.
    - Customer inquires by phone call.
    - Customer ignores letter and does not react at all.
    - There are additional special cases (customer is not contractually capable, has a custodian or legal guardian, is under-age, deceased or temporarily unavailable…).
6.  Let’s assume the customer accepts and sends the letter back via postal service. These letters will be forwarded to the scan service provider (again, a «Partner»), which scans them and performs optical character recognition.
7.  MaMa imports the scan-results from the scan service provider. Again, several cases are possible.
8.  MaMa distinguishes between all possible cases and takes appropriate actions:
    - The form is completely filled and signed.
    - The form is completely filled, but customer forgot to sign.
    - Customer signed, but forgot to fill other important fields in the form…
    - If the form is not returned within an appropriate period of time, MaMa might decide to resend the letter, maybe even with a different wording, layout or even a different contractual offer.
    - Surely you can imagine several other possible options…
9.  Finally, for every customer who accepted the changed tariff agreement, MaMa sends back the appropriate information, so the mandator MoPho can internally change the corresponding master data, namely contracts and tariffs and take all other required actions (activities in MaMa).

For the phone service provider MoPho, the primary advantage is the centralized interface to all customer interaction: All processes required to conduct this crucial campaign are handled by MaMa-CRM, without intervention by MoPho. Very practical for MoPho is the nearly unlimited flexibility of MaMa-CRM to import and export a variety of different data formats. This flexibility enables MaMa-CRM to easily incorporate new campaign partners (like a second scan service provider, an additional email-service provider or web hosting partner).

##### 1.1.2 Campaign Configuration

MaMa provides the software foundation for _campaign instances_ that have to be extensively configured to operate for a specific mandator with a number of specific partners.

The following section gives an overview of such a configuration for the MoPho campaign described in the previous section.

**1.Configure client master data**

Define and configure required data attributes and additional classes, usually this information is completely provided by the mandator.

This data (e.g. contract-, tariff-, offer- and other business-specific entities or attributes) are _modeled_ as extensions of the MaMa base model in UML.

In the MoPho telecommunications example, this data includes:

- Existing tariff
- List of potential new tariffs
- Contract number
- Validity period of existing tariff
- Validity period of new tariff

**2. Configure communication channels**

- Define and exchange security credentials (passwords, certificates, user-ids).
- Determine contact address, especially for handling technical and process issues.

**3. Define campaign meta data**

- start- and end dates,
- target dates for specific activities,
- reply address for letters, reply email address,
- phone number for call center,

**4. Define campaign activities**

Campaign activities can be either input-, output- and MaMa-internal activities.

- Output-activities _export_ data to partners or the mandator, e.g:
  - PrintLetter
  - DataToCallCenter
  - DataToScanServiceProvider
  - ResultsToMandator
  - ProductionOrderToCardProvider
- Input-activities _import_ data provided by the mandator or partners, e.g.:
  - MasterDataFromMandatorImport
  - ScanDataImport
  - CallCenterImport
  - SalesOutletImport
- Internal activities define data maintenance operations, e.g.:
  - Delete customer data 60 days after completion.
  - Delete all campaign data 120 days after campaign termination.

**5. Model campaign flows**

What is the required flow of activities, what needs to happen under which conditions (including plausibility checks).

##### 1.1.3 Activities Subject to Charge

Some activities result in charges, for example:

- sending letters via postal service results in postal charges
- producing e-Health cards results in card production charges

As we are talking about potentially millions of clients respectively activities, these charges will amount to a significant flow of money:

> **MaMa-CRM does NOT handle billing and payment processes**.

Instead these are handled parallel to MaMa-campaigns by InDACs’ finance department \[4\].

##### 1.1.4 Additional Requirements

**Status and Financial Reporting**

MaMa has to campaign reports containing all campaign activities and their results (e.g. how many letters were printed, how many calls from clients were processes in the call center, how many clients sent their return letter etc.)

It’s especially important to report about activities subject to a charge (aka having financial consequences). Although MaMa-CRM is not responsible for the resulting billing and payment processes, mandators and partners need reliable and trustworthy reports about such activities.

MaMa shall offer adequate standard reports covering these cases.

**Client Data Belongs To Mandators**

MaMa-CRM follows a very strict data protection policy: All data processes in campaigns is somehow related to clients and needs to be kept strictly confidential. Mandators always remain owners of all such data, from whatever partner it is transferred to MaMa by whatever activities.

After a campaign officially ends, all (!) data including backups, configurations, data and metadata needs to be deleted \[5\].

#### 1.2 Quality Goals

##### 1.2.1 Flexibility First

```mermaid
mindmap
  root((Aspects of Flexibility))
    1: Data Structure and Format for Data Import
    2: Data Transmission
    3: Business & Campaign Rules
    4: Format of Data Export
```

Simply stated, MaMa is a data hub with flexibility in several aspects: It imports data (aspect 1) coming over various transmission channels (aspect 2) executes a set of specific business rules (aspect 3) to determine further activities to be performed with this data. Such activities consist of data exports (aspect 4) to certain business partners (like print-, scan- or fax service providers, call centers and the like).

MaMa has to be flexible concerning all these aspects.

###### Aspect 1: Flexibility in Data Structure and Format

MaMa always deals with variants of `client`data - the most simple version could look like an instance of the following class definition:

```
public class Client
  String primaryKey
  String lastName
  String firstName
  Date birthDate
  String title
  Address postalAddress
```

MaMa needs to import such data from various campaign partners. These partners operates their own IT systems with their own data formats. They will export the affected data records in some format (see below) of their choice. MaMa needs to handle many such formats:

- Comma separated value (CSV): attributes are separated by a (configurable) delimiter, e.g.: “id01”, “starke”, “gernot”, “23-jul-1963”, “willi-lauf”, “D-50858”, “cologne”, “germany”

- Field order and delimiter can vary.

- Elements could be enclosed in either “ or ‘ or even «».

- Fix length formats, where every data record has a fixed length. Shorter entries are padded with empty strings or zeroes.

- XML dialects, either conforming to an appropriate schema or DTD.

Regardless of format, data elements need to comply to validation or plausibility rules. Good news: No serialized objects from programming language runtimes (e.g. from a java virtual machine) have to be processed.

###### Aspect 2: Flexibility in Transmission Formats and Modes

MaMa needs to handle the following transmission-related aspects:

- Standard transmission protocols (ftp, sftp, http, https) as both client and server
- Compressed,
- Encrypted
- Creation of checksums, at least with counters, MD5 and SHA-1
- Mandator- or campaign specific credentials for secure transmission
- Transmission metadata, i.e.: Count the number of successful transmissions and send the number of the last successful transmissions as a prefix to the next transmission.

###### Aspect 3: Flexibility in Business / Campaign Rules

MaMa needs to support several categories of campaign rules (sometimes called business rules)

- What are required and possible activities in this campaign?
- In what order shall these activities be executed?
- Certain types of activities (especially data import activities) are sometimes triggered by «Partner» organizations. What kind of event triggers what activities?
- How often to remind clients/customers by letter?
- When to call clients/customers by phone?
- What data is mandatory from the customer and what is optional?
- How long to keep data records, when to delete or archive data records?
- Whom to contact when certain (data) conditions arise?

###### Aspect 4: Flexibility in Data Export

Now that MaMa has received and processed data (by import, transmission and rule processing), it needs to send data to the campaign partners. Analogous to data import, these receiving partners have very specific requirements concerning data formats.

It is pretty common for MaMa to receive data from a partner company or mandator in CSV format, import it into its own relational database, process it record-by-record, export some records in XML to one partner and some other records in a fix format to another partner.

##### 1.2.2 Quality Goals (Scenarios)

###### Prio 1: Flexibility

MaMa-CRM can:

- import and export (configurable) CSV and fix-record-length data.
- import and export data via ftp, sftp, http and https, as client and server.
- handle compressed data. Compression algorithm is configurable per activity, standard lossless have to be supported.
- handle encrypted data. Security credentials need to be exchanged between parties prior to campaigns during campaign setup. PGP or derivatives are recommended.
- handle hashes or similar transmission metadata, configurable per campaign.

For all these topics, InDAC administrators can fully configure all campaign-specific aspects within one workday.

###### Prio 2: Security

MaMa will keep all its client and campaign related data safe. It shall never be possible for campaign-external parties to access data or metadata.

InDAC Administrators need to sign nondisclosure contracts to be allowed to administer campaign data. This organizational issue is out-of-scope for MaMa.

###### Prio 3: Runtime Performance

MaMa can fully process 250.000 scanned return letters within 24 hours.

##### 1.2.3 Non-Goals (Out of Scope)

- MaMa shall be exclusively operated by InDAC. It shall not evolve into a marketable product.
- MaMa shall not replace conventional CRM systems, like Siebel™, salesforce.com™ or others.
- MaMa does not handle billing and payment of any charges generated by its activities, e.g. sending letters or others. See section 1.1.3

#### 1.3 Stakeholder

| Role                                                     | Description                                                                                                                                                                                                                                                                | Goal, Intention                                                                                                                                                                |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Mandator                                                 | The organizations paying InDAC for conducting one or more campaigns                                                                                                                                                                                                        | Minimal effort to get data _into_ and _out of_ MaMa-CRM, minimal effort to configure campaign rules etc.                                                                       |
| Management of contractee (InDAC)                         | Requires flexible and performant foundation for current and future business segments.                                                                                                                                                                                      | Periodical cooperation on current and changed requirements, solution approaches.                                                                                               |
| Software developers participating in MaMa implementation | Design MaMa internal structure, implement building blocks.                                                                                                                                                                                                                 | Active participation in technical decisions.                                                                                                                                   |
| Partner                                                  | Companies supporting parts of the campaign processes, like print- or scan service providers, postal service, card producers, call centers. Partner need to send and receive data from MaMa, need to negotiate interface contracts, organizational and operational details. | Effective, productive and robust interfaces between MaMa and partner.                                                                                                          |
| Government agency                                        | Several agencies regulate MaMa campaigns, for example: Insurance regulation body or governmental IT-security body.                                                                                                                                                         | Ensure that MaMa fulfills all data security regulations                                                                                                                        |
| Eclipse-RCP (rich client platform)                       | Open source project (provider of UI framework)                                                                                                                                                                                                                             | MaMa uses Eclipse rich client platform to implement the graphical user interface. Eclipse changes its API quite often and therefore (unpredictably) influences UI development. |

##### 1.3.1 Special Case: German e-Health Card

![Sample German e-Health card](images/introduction-and-goals/mama-ehealth-card.png)

InDAC hosted several campaigns in the evaluation phase of the German e-Health card, which had to comply to business and technical standards issued by the corresponding standardization body. That was a company especially founded for this purpose by the German Government.

Interesting fact for the MaMa-CRM development team: That company wasn’t operational when MaMa development started - therefore the standards that had to be adhered to hadn’t even been created or published…

##### 1.3.2 «Partner» or «Mandator» Specify Interface Details

MaMa-CRM offers detailed interface specification documents, which partners (like print- or scan service providers) can use to implement, configure and operate their interfaces to MaMa. Due to MaMas great flexibility it usually works the other way round: Mandators and Partners provide MaMa with _their_ interface descriptions, which MaMa administrators only configure to make it operational.

\[1\] The real company behind the MaMa-CRM system prefers not to be disclosed here. The name InDAC (= Innovative data center) is therefore pure fantasy. The original system wasn’t called MaMa, but had a different name – I hope you don’t mind.

\[2\] In some countries or for some contract types there might be simpler solutions than a written signature. Please ignore that for the moment.

\[4\] In the real system, billing and payment was usually processed by the mandators (!) - but these 3-party processes are not significant for the software architecture, and therefore left out of this documentation.

\[5\] Effectively this requirement forbade the use of the well-known version control systems “subversion” (svn), as by development time of MaMa-CRM, svn could not reliably _purge_ files from version history! Therefore a campaign-spanning svn repository was not allowed.

### NFDI4Earth

The mission of NFDI4Earth is to address the digital needs of the Earth System Sciences (ESS) for more FAIRness and Openness in ESS research and in particular in research data management (RDM) practices.

We develop several services and concepts within NFDI4Earth and reuse/integrate existing services when suitable. By doing so, we enable researchers, data experts, and software specialists to discover, access, analyse, and share relevant Earth data and related publications or tools.

#### Requirements Overview

NFDI4Earth supports the following use cases with common services:

1.  Discover and explore Earth data sources
2.  Support data publication and data curation
3.  Solve a research data management problem
4.  Create and publish information products, e.g., as services

The architecture of the NFDI4Earth describes the different services built to make resources from the ESS findable, accessible, interoperable and reusable, as well as the requirements for interfaces enabling their interaction.

In NFDI4Earth, we follow the service definition used in the joint statement of NFDI consortia on basic services:

> A service in NFDI is understood as a technical-organisational solution, which typically includes storage and computing services, software, processes, and workflows, as well as the necessary personnel support for different service desks.

#### Quality Goals

In this section, we describe quality goals synonymously used as a term to describe architecture goals with a long-term perspective. As the NFDI4Earth Software Architecture is evolving, we envision to regularly evaluate the prioritization of the quality goals. Following ISO 25010:2011 on software product quality, we consider the following quality goals for the NFDI4Earth Software Architecture:

| Quality goal               | Meaning                                                                                                                                                                                  |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Functional suitability** | Degree to which the architecture provides functions that meet stated and implied needs when used under specified conditions.                                                             |
| **Maintainability**        | Degree of effectiveness and efficiency with which the architecture can be modified to improve it, correct it or adapt it to changes in environment, and in requirements.                 |
| **Usability**              | Degree to which a component of the architecture can be used by specified users to achieve specified goals with effectiveness, efficiency and satisfaction in a specified context of use. |

ISO 25010 — _Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — System and software quality models_ — includes the quality goals functional suitability, maintainability, portability, compatibility, usability, and reliability. The three above are the ones NFDI4Earth has committed to.

#### Stakeholders

We consider the following roles for using the NFDI4Earth Software Architecture Documentation:

| Role                                       | Expectations                                                                                                                                        |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Internal developers of NFDI4Earth services | Find descriptions and specifications of NFDI4Earth-developed services and integrate the services within their own projects                          |
| External developers                        | Find specifications on how to use existing NFDI4Earth-developed services; find descriptions on how to add services to the NFDI4Earth infrastructure |

The envisioned target group of the documentation includes software developers and architects as well as service providers.

### status.arc42.org

status.arc42.org exists to answer two questions about every site in the arc42 family: how many people are visiting it, and is it actually up.

#### Requirements Overview

- **F-001** — publish current usage statistics of arc42 websites.
- **F-002** — publish current repository statistics (issues, bugs) of arc42 websites.
- **F-003** — store important results and events persistently for future reference.
- **F-004** — inform owners of important system events, such as site availability outages, via Slack.
- **F-005** — monitor availability of all arc42 websites and subdomains, storing uptime history and alerting owners on outages.

#### Quality Goals

- **Accurate** — site usage (pageviews, visitors) and availability measurements must be correct. Spam and bot traffic is excluded. Availability checks confirm an outage (2-of-3 retries) before recording it, so a single dropped packet never writes an incident.
- **Understandable** — at least 90% of users should be able to understand the displayed data without further instruction, as measured by a user survey.
- **Environmentally friendly** — reduce the computing resources used as much as possible.
- **Reliable** — the system achieves a minimum uptime of 99.9% per month. Recovery from any single point of failure should not exceed 5 minutes. Error rates should not exceed 0.1% of transactions.
- **Available & responsive** — statistics and availability data are available 24×7. A periodic cron trigger (`cron-job.org`) keeps the Fly.io machine warm, so visitors see no cold-start delay.
- **Privacy-compliant** — collection of statistics is compliant with European data-privacy regulations as far as possible: no cookies, no personal user information beyond browser/device type and coarse geolocation.

#### Stakeholders

Not spelled out as a table in the original documentation. Implicitly: the **arc42 maintainers**, who need trustworthy numbers to justify time spent on each site, and **site visitors and committers**, who see the published statistics and status pages.

### Traffic Pursuit Unit

_arc42 on this example: after a short introductory text that explains the system, a table gives the key project goals, and a use case diagram with an accompanying table gives an overview of the functionality. The quality goals are simple scenarios in a table._

The Traffic Pursuit Unit, short TPU, is a speed measuring device equipped with video recording facilities that is installed within a police car. It is used to measure and record the speed profile of a car driving in front of the police car, so that speed limit violations can be proved and legal action can be taken based on the documentation and video recordings produced by the system.

The current development is based on an existing version of the system, that has been developed by the same companies, and shall take the product to a new release with added and improved features enabled by the latest developments in hardware technology.

The following goals have been established for this system:

| Priority | Goal                                                                                                                                                                                               |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | The system shall be enhanced by features that are suitable to keep and strengthen the position as the current market leader.                                                                       |
| 2        | The system shall implement HD resolution for video clips and storage of the clips to harddisk.                                                                                                     |
| 3        | All system parts that are due to legal approval shall be contained in one unit (called MeasuringUnit), so that replacement of other parts of the system will not require reapproval of the device. |
| 4        | The MeasuringUnit shall be able to run autonomously and be marketed as a low cost variant of TPU without video proof.                                                                              |
| 5        | The operable temperature range shall be expanded to a range of at least -25 to 85 degrees Celsius.                                                                                                 |

#### 1.1 Requirements

| Id   | Requirement                        | Explanation                                                                                         |
| ---- | ---------------------------------- | --------------------------------------------------------------------------------------------------- |
| F1   | Perform automatic calibration      | perform an automatic calibration by means of GPS information                                        |
| F1.1 | Print calibration protocol         |                                                                                                     |
| F2   | Perform a pursuit of a car         | follow a car driving at too high speed in order to create a proving documentation                   |
| F3   | Show list of all recorded pursuits |                                                                                                     |
| F4   | Play recording of a pursuit        | replay the video documentation of a pursuit case, i.e. to show it to the car driver in charge       |
| F5   | Print protocol of a pursuit        |                                                                                                     |
| F6   | Show basic information             | in idle state the system shall display default information like date and time and the current speed |

![Fig. 1: TPU Use Cases](images/introduction-and-goals/tpu-use-cases.jpg)

#### 1.2 Quality Goals

| Prio | Quality Goal | Description                                                                                          |
| ---- | ------------ | ---------------------------------------------------------------------------------------------------- |
| 1    | Accuracy     | All measurements and calculations shall be correct and precise within the specified deviation range. |
| 2    | Robustness   | The system shall work reliable under all specified environment and operating conditions.             |
| 3    | Ease of use  | Ease of use by the policeman, especially in the use case of pursuing another car.                    |

#### 1.3 Stakeholders

| Role/Name             | Contact                                                         | Expectations                                                                                                                                                                |
| --------------------- | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Customer              | XY Trafficsystems AG, Switzerland                               | The primary source for all requirements                                                                                                                                     |
| Regulatory Authority  | Bureau of Standards, Bern, Switzerland                          | Checks the correctness of the operations of the device and its adherence to the current laws. Issues the admission of the device and supervises all currently used devices. |
| Contractor, Developer | Reimesch Kommunikationssysteme GmbH, Bergisch Gladbach, Germany | Develops the hard- and software of the system, manufactures and tests the devices to be used in the field.                                                                  |
| User                  | police officer                                                  | The typical users of the system.                                                                                                                                            |
| Administrator         | administrator                                                   | User with extended access rights, who configures and calibrates the device.                                                                                                 |
| Legal Court           | Legal Courts in Switzerland                                     | In case a car driver questions the correct functioning of the device, the court may request some clarification from the Regulatory Authority and from the Developer.        |

### UBA-SNS (Semantic Network Service)

SNS makes the environmental thesaurus UMTHES and the Environmental Chronicle publicly accessible and provides various services, such as automatic keyword assignment for documents or suggestions for similar search terms.

Linking information and data about the environment has been a fundamental concern of the German Environment Agency (Umweltbundesamt, UBA) since the 1990s. This has already been pursued through several generations of projects. However, all previous implementations share two common weaknesses:

- Only data containers (databases, information systems, complex websites) were ever linked with each other, not individual data records.
- There was no uniform data structure, so every cross-reference effectively ended at the gates of the referenced data holdings, at best on a web page describing access to them.

The explicit goal of this project is therefore to enable access to environmental information through open standards, in a form readable by both humans and machines.

#### Objectives

- Development of sustainable integration patterns and tools
- Provision of reusable software components that can also be used and adapted by third parties
- Provision of an intuitive user interface based on standardized RDF data interfaces (RDF, SKOS)
- Provision of interfaces for the semantic support of environmental informatics applications
- Creation of added informational value through cross-database navigation and search patterns

#### Quality goals

Key goals for the software, according to the definitions in ISO/IEC 9126 and 25000, are:

- **Efficiency**: Cost-effective operations with short response times
- **Conformity**: Compliance with W3C standards for Linked Data and the Semantic Web
- **Interoperability**: Platform independence (operating system, database, hardware/infrastructure)
- **Functionality**: Support for the specific requirements of the German Environment Agency in the further development and maintenance of SNS

#### Project participants

| Role                               | Organization |
| ---------------------------------- | ------------ |
| System stewardship, editorial work | UBA          |
| Development                        | INNOQ        |
| Operations                         | UBA          |

### WirSchiffenDas

#### Requirements Overview

The application is a proof of concept for the analysis of an optional equipment configuration of the yacht engine family “Diesel Engine 2000 M96”, distributed across the four algorithm services Fluids, Drivetrain, Mechanical and EMS. A React frontend manages configurations, starts analysis runs, shows status and results and allows the retry of a single algorithm.

| Requirement                                                               | Implementation                                                                                                                                      |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Input of an optional equipment configuration                              | React dialog for engine model, cylinder variant, gearbox type and the eleven equipment groups                                                       |
| Persistent management of configurations                                   | Config service with its own PostgreSQL database via TypeORM; `/configs` creates, reads and updates                                                  |
| Analysis button starts an anchor algorithm, the call stays responsive     | `POST /analysis/start` checks the configuration, creates the `runId`, starts only Fluids asynchronously and returns immediately                     |
| Choreographed microservices, sequential and parallel via REST             | Fluids starts Drivetrain and Mechanical in parallel, both report to EMS; no central process instance                                                |
| At least four algorithms as independent services                          | Four clusters by physical assembly groups: Fluids, Drivetrain, Mechanical, EMS                                                                      |
| EMS builds on previous results                                            | Fan-in: EMS starts only when Drivetrain and Mechanical have been reported ready for the same `runId`                                                |
| Result per equipment and overall result                                   | Each cluster publishes one `EquipmentResult` per equipment group; after the terminal status of all four clusters the coordinator computes `overall` |
| Status `running` / `ready` / `failed` pushed proactively via one endpoint | Kafka topic `analysis-status` feeds the run projection, the coordinator pushes it via SSE                                                           |
| Circuit breaker, failure simulation and targeted retry                    | Opossum on all six REST edges between the services; fault injection via `POST /simulation/:cluster/down\|up`; the retry addresses `runId` and cluster and is executed by the service |
| REST endpoints per microservice                                           | `/analyze` per algorithm service, `/configs` in the config service, `/analysis` and `/simulation` in the coordinator, `/health` everywhere          |

#### Quality Goals

| Priority | Quality goal (ISO 25010)        | Scenario                                                                                                                     | Implementation                                           |
| -------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 1        | Responsiveness (Time Behaviour) | `POST /analysis/start` responds in \< 500 ms with `runId`, independent of the algorithm duration (5–10 s)                    | asynchronous anchor start, SSE push                      |
| 2        | Resilience (Fault Tolerance)    | Failure of a service leads within ≤ 5 s (CB timeout) to `failed` for this cluster and the dependent EMS, the others continue | circuit breaker at the caller, fallback publishes status |
| 3        | Observability (Analysability)   | Every status change is visible in the UI ≤ 1 s after it occurs                                                               | Kafka `analysis-status` → coordinator → SSE              |

Secondary, but demonstrated, are recoverability via the retry per cluster (QS-3) and modifiability: a new cluster costs one more NestJS application and one entry each in the cluster enum, in `RETRY_PROJECTION_SCOPE` and in Compose.

#### Stakeholders

Four roles carry the requirements: management expects a proof of concept for microservices against the position of the engineering department; the engineer expects visible status per algorithm, individual retry and monitoring while components stay responsive; the software architect expects evidence that the analysis component can be decomposed without blocking Manufacturing; operations expects container deployment and health checks (implemented) as well as central logging and monitoring (open, §11).
