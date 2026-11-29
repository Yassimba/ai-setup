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

Twelve real systems in `introduction-and-goals-examples.md`. Start with Traffic Pursuit Unit and HtmlSanityCheck.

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

See the quality goals of each system in `introduction-and-goals-examples.md`. Start with HtmlSanityCheck and Traffic Pursuit Unit.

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
