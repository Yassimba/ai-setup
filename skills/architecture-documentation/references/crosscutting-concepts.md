# 8. Crosscutting Concepts

> Source: the arc42 documentation (docs.arc42.org, section 8 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

## Content

This section describes crosscutting concepts (practices, patterns, regulations or solution ideas). Such concepts are often related to multiple building blocks. They may include many different topics, such as the topics shown in the following diagram:

![Crosscutting concepts diagram](images/crosscutting-concepts/concepts-EN.drawio.png)

## Motivation

Concepts form the basis for *conceptual integrity* (consistency, homogeneity) of the architecture. Thus, they are an important contribution to achieve inner qualities of your system.

This is the place in the template that we provided for a cohesive specification of such concepts.

Many of these concepts relate to or influence several of your building blocks.

## Form

The form can be varied:

- concept papers with any kind of structure
- example implementations,especially for technical concepts
- cross-cutting model excerpts or scenarios using notations of the architecture views

## Structure of this section

Pick **only** the most-needed topics for your system and assign each a level-2 heading in this section (e.g. 8.1, 8.2 etc).

> DO NOT ATTEMPT to cover all of the topics of the aforementioned diagram.

## Background

Some topics within systems often concern multiple building blocks, hardware elements or development processes. It might be easier to communicate or document such *cross-cutting* topics at a central location, instead of repeating them in the description of the concerned building blocks, hardware elements or development processes.

Certain concepts might concern **all** elements of a system, others might only be relevant for a few. In the diagram above, logging concerns all three components, whereas security is relevant only for two components.

Some real-life examples:

- Within a system, a common format for log-messages shall be established, combined with a common convention of choosing the appropriate log-destination. These decisions, along with implementation examples, could be described as “logging-concept”.
- A system has numerous backend services, that communicate among each other based upon remote procedure calls or https-based REST.
  - Calling services (“consumers”) always need to authenticate themselves to the called service (“provider”).
  - For this authentication, a central common authorization service has to be used.
  - The technical and organizational details such authentication could be described as “backend authentication concept”.
- (taken from the HTML Sanity Checker, see below): All (7+) checker components within the system are structured according to the strategy pattern.

### Examples

- Example Concept: HTML Sanity Checker (Domain + URIs) (the full section is in `crosscutting-concepts-examples.md`: HtmlSanityCheck)
- Example Concept: HTML Sanity Checker (Multiple Checking Algorithms) (the full section is in `crosscutting-concepts-examples.md`: HtmlSanityCheck)
- Example Concept: TrafficPursuitUnit Domain Entity Model (the full section is in `crosscutting-concepts-examples.md`: Traffic Pursuit Unit)
- Example Concept: TrafficPursuitUnit, Event Handling (under Worked examples below)

*\<describe concepts here \>*

## Practical tips

### Tip 8-1: Explain the Concepts!

Level: lean, essential

> Concepts often contain the most fundamental solution approaches. Understanding these concepts is prerequisite for understanding the architecture.

Concepts form the basis for *conceptual integrity* (consistency, homogeneity) of the architecture.

They provide **stereotypical** solutions to recurring problems.

You can often save a lot of documentation effort by explaining concepts, instead of concentrating on building block details.

*Crosscutting* means exactly what it says: a concept is not the property of any single building block, but a decision that several of them share. That is why it does not belong in any one building block description - it would have to be repeated in each of them.

![Three components side by side, with logging and security drawn as arrows running straight through all of them](images/crosscutting-concepts/crosscutting-concerns-EN.svg)

A concept does not have to run through *every* building block to be crosscutting - spanning several of them is enough.

Find a few *potential* topics for such crosscutting concepts in the following diagram:

![Examples of Crosscutting Concepts](images/crosscutting-concepts/concepts-EN.drawio.png)

### Tip 8-2: Concepts are approaches, rules, principles, tactics, strategies etc...

Some people like to call *crosscutting* aspects by different names. In practice we encountered the following terms:

- approaches
- aspects: like in “aspect-oriented-programming”
- concepts: our favorite
- concerns
- principles
- regulations
- rules
- tactics: like in design tactics, a term coined in 2003 by the Software Engineering Institute. They define tactics as “architectural decisions that can be used to achieve desired quality attribute requirements”
- strategies

### Tip 8-3: Restrict documentation of concepts to the most important topics!

arc42 contains a list of more than 20 proposals for recurring topics - way too many for most real-life systems.

Therefore you should tackle the concepts in the following steps:

1.  Select those that are absolutely relevant or neccessary for your system
2.  Among those, assign priorities
3.  Elaborate the top-priority concepts:
    - Create a reference implementation,
    - explain some concepts by example source code, diagrams and/or textual explanation
    - provide links to additional information

### Tip 8-4: In concepts, explain HOW it works!

You should document or specify concrete, real solution approaches, not abstract theories.

Explain, how these concepts are applied in reality, how they are implemented in source code.

You can refer to existing code, or include code examples in the documentation.

### Tip 8-5: Document business or domain models!

##### Business or domain information is ‘crosscutting’

Business or domain models or elements (data, activities, processes, services, tools, materials) will most often (and definitely should!) be reflected within source code. For small or simple systems, you might describe such elements within the building block view… but:

Such business or domain elements will be referred-to from numerous building blocks, and therefore be well-suited for a crosscutting topic.

Therefore: Document (explain, specify) business or domain models or elements within arc42 section 8.

##### Domain Model and simple alternatives

In case you follow a Domain-Driven Design approach (DDD) approach for design and development of your system, you will develop and evolve a statically and dynamically expressive model of your domain, consisting of Entities, Aggregates, Services, Value-Objects and additional patterns from DDD.

These elements and their relationships (the ‘domain model’) are the foundation of the so called *ubiqitous language*, a core pillar of DDD. Document this domain model in graphical form to give an overview.

There are some (simple) alternatives, if you cannot or don’t want to follow the DDD methodology:

- (business or *logical*) data model: Restricted to the more statical aspects of the domain, one of the software engineering classical models.
- (business or *logical*) process- or activity models: Which business element/stakeholder has which task to fulfill, what things/tools/data do they need for this purpose, etc.

### Tip 8-6: Combine business or domain models with the glossary!

You can include a graphical overview of your business or domain model within arc42 section 8 (concepts) and defer the textual definitions to section 12 (glossary).

In the concept you can focus on overview and the relationships between different parts of the domain.

That works well with tools that natively support cross-references.

### Tip 8-7: Document (at least) the (business or domain) data model!

Level: essential

> Yes - we know that DDD is way more than just a data model - but if you don’t get at least your data right, your system is likely to fail…

In case you don’t create and document a full-blown ‘domain driven design’ model containing both static and dynamic aspects, you should at least create and document a (business- or domain) data model.

Such a data model gives an overview of the fundamental data structures of the system and their relevant relationships.

Take the following as a brief example (based upon an idea from uml-diagrams.org). It lacks definitions or further explanations of the entities and their relations… in reality, you should be more thorough…

![brief example for a data model, hospital domain](images/crosscutting-concepts/hospital-domain-EN.png)

###### PlantUML source

The diagram above was automatically generated from the following PlantUML source:

```
@startuml

interface Person {
title: String
lastName: String
firstname: String
birthData: Date
gender: Gender
postalAddress: Address
}

Person "1" -left- "1..*" Phone

Person <|-- Patient
Person <|-- Staff

Person "*" --right-- "*" Hospital

class Hospital {
name: String
address: Address
}

class Department {
name: String
location: String
}

Department "*" -down-* "1" Hospital
Department "1" -- "1..*" Staff
(Department, Staff) -- Contract

Hospital --- "1..*" Phone

class Phone {
telNr: String
isPrivat: Boolean
}

class Staff {
joined: Date
education: String[]
certificate: String[]
languages: String[]
}

class Contract{
begin: Date
isUnlimited: Boolean
monthSalary: Float
contractType: ContractType

}

class Patient {
id: String {id}
name: String
aufgenommen: Date
allergie: String[]
aktuelleDiagnose: Diagnosis[]
}

Staff <|-down- MedicalStaff
Staff <|-down- AdministrativeStaff
Staff <|-down- TechnicalStaff

class MedicalStaff{
fachrichtung: String[]
approbation: Boolean

}

MedicalStaff -left-  Patient

class AdministrativeStaff {
}

class TechnicalStaff {
}

@enduml
```

### Tip 8-8: Document concepts with source code!

> “Teaching by precept is a long road, but short and beneficial is the way by example.” (quote by Seneca the Younger)

Quite often *developers* will be consumers of arc42 concepts, and developers are highly interested in getting stuff done. They need to know HOW they can or should achieve their goals?

The most concrete way to answer such questions is… source code:

##### Show selected unit tests

Unit tests have their prerequisites (in the setup methods) and their assertions/consequences (in the assert statements) made explicit.

##### Automate inclusion of code artifacts

In the ideal case you include source code directly from your code repository, your version control system (like Git or Subversion). That ensures your arc42 documentation always contains current, tested and correct code.

If your tools don’t allow for automated inclusion, refer to relevant code instead of copy/pasting it. Be careful - the more specific your references are (i.e. to method names), the more likely to change.

##### Don’t copy/paste!

If everything fails - and you absolutely HAVE to copy/paste code, then restrict to the most fundamental or important parts. Don’t copy extensive code fragments manually into your documentation.

### Tip 8-9: Document decisions instead of concepts!

Level: lean

You can interpret concepts as special cases of architecture and/or design decisions (see arc42 section 9).

```
if (extensive-explanation-required)
   then concept
   else decision
```

Even from a decision (in arc42 section 9) you can refer (or hyperlink) to the corresponding source code (or even better, appropriate unit tests!). That’s sometimes sufficient for developers…

### Tip 8-10: Use the collection from arc42 as checklist for concepts!

Level: lean

![Crosscutting concepts structure](images/crosscutting-concepts/concepts-EN.drawio.png)

| Category   | Topic | Explanation |
|----|----|----|
| **Domain concepts** |   | i.e. domain models, business data model |
| **User Experience concepts (UX)** |   |   |
|   | User interface |   |
|   | Ergonomics |   |
|   | Internationalization (i18n) | How to make the system usable in international settings, translation, screen-layout, wording and other |
| **Safety and security concepts** |   |   |
|   | Security | i.e. how to achieve confidentiality, non-reputiability and other goals. |
|   | Safety | Safety-critical systems are those whose failure or malfunction may result in death or injury or severe financial loss |
| **Architecture and design patterns** |   | recurring patterns within the system  |
| **“Under-the-hood” concepts** |   |   |
|   | Persistency | how / where to store and retrieve data |
|   | Process control |   |
|   | Transaction handling | How to handle technical or business transactions, i.e. to achieve ACID properties |
|   | Session handling | How to handle user/client sessions |
|   | Communication and integration | How to integrate with other systems, how to communicate (i.e. sync, async, pub-sub…) |
|   | Exception and error handling | What errors to handle, how to handle exceptional situations |
|   | Parallization and threading | How to parallelize tasks, how to create/spawn/manage processes |
|   | Plausibility checks and validation | i.e. client-side validation, how to verify/check data, input, results. |
|   | Business rules | i.e. how to use a rule-engine, how to implement/configure business rules, how to change those… |
|   | Batch processing | How to process data in batches (i.e. offline processing) |
|   | Reporting | How to create reports, how to gather the required data, how to render the results |
| **Development concepts** |   |   |
|   | Build, test, deploy |   |
|   | Code generation |   |
|   | Migration |   |
|   | Configurability |   |
| **Operational concepts** |   |   |
|   | Administration |   |
|   | Management |   |
|   | Disaster-Recovery |   |
|   | Scaling |   |
|   | Clustering |   |
|   | Monitoring, Logging |   |
|   | High Availability |   |
|   | Load balancing |   |

### Tip 8-11: (Hyper)Link between Building Blocks and Concepts!

Level: lean

You should denote which concepts are applied in certain building blocks.

#### Assign a unique name to important concepts

Give a name to your important concepts (the example below uses the rather strange name «X-service», we sincerely hope your naming is better than ours).

Intention-revealing names would be perfect:

- «fyne-ui» - in case you use the Fyne framework to create multi-platform graphical user interfaces in Go…
- «template-method-pattern» - in case your system uses the *template method* design pattern. For example, our open-source HTML Sanity Checker uses exactly this pattern as a crosscutting concept.

#### Use this name to *mark* building blocks

See the following diagram: It shows a few building blocks, all having the stereotype «X-service». This stereotype (the name between the French guillements «..») refers to a crosscutting concept that explains how elements of type X-service» shall be constructed, build or implemented.

![building blocks diagram, lean approach](images/crosscutting-concepts/concepts-instead.png)

#### Building blocks might apply several concepts

A building block might have a graphical user interface (and implement the «our-special-GUI»), and at the same time store its persistent data in a schema-free noSQL database, following your «schema-free-persistence» concept.

(Thanx to Wolfgang Reimesch for proposing to add this tip here)

## Worked examples

### Example Concept: TrafficPursuitUnit, Event Handling

##### 8.2 Event Handling

**Motivation**

In a system with several components generating a variety of events, that should be handled by appropriate event handlers, we face the following problems:

1.  In a robust and flexible architecture, components that generate events should be kept free of any knowledge about the handling of these events (separation of concern). So they are not able to deliver the events they produce to the right destinations. An appropriate event propagation concept is needed.

2.  An event handler in general does not want to be prepared to handle a newly arriving event while just handling one event. Especially if the handling of the current event may result in a change of state leading to a different handling of successive events.

Within the TPU many different events are generated partly as a result of measurements on a periodic time base and partly asynchronously like user input or special system events (e.g. disk space warning). These events are generated from different building blocks and are managed in a central event queue for sequential delivery on one single thread. On that thread the events are delivered to event handlers, which are organized in a stack. The first queued event is offered to the topmost event handler on the stack. The handler can decide to consume it, or return the same or a different event for delivery to the event handler located on the previous stack position.

**Solution**

![Fig. 8.2: Event Handling Scenario](images/crosscutting-concepts/III82_EventDispatching.jpg)
