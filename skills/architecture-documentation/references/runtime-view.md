# 6. Runtime View

> Source: the arc42 documentation (docs.arc42.org, section 6 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

## Content

The runtime view describes concrete behavior and interactions of the system’s building blocks in form of scenarios from the following areas:

- important use cases or features: how do building blocks execute them?
- interactions at critical external interfaces: how do building blocks cooperate with users and neighbouring systems?
- operation and administration: launch, start-up, stop
- error and exception scenarios

Remark: The main criterion for the choice of possible scenarios (sequences, workflows) is their *architectural relevancy*. It is *not* important to describe a large number of scenarios. You should rather document a representative selection.

## Motivation

You should understand how (instances of) building blocks of your system perform their job and communicate at runtime. You will mainly capture scenarios in your documentation to communicate your architecture to stakeholders that are less willing or able to read and understand the static models (building block view, deployment view).

## Form

There are many notations for describing scenarios, e.g.

- numbered list of steps (in natural language)
- activity diagrams or flow charts
- sequence diagrams
- BPMN or EPCs (event process chains)
- state machines
- …

### Examples

- Example Runtime View: HTML Sanity Checker (the full section is in `runtime-view-examples.md`: HtmlSanityCheck)
- Example Runtime View: MaMa (the full section is in `runtime-view-examples.md`: MaMa-CRM)
- Example Runtime View: TrafficPursuitUnit (under Worked examples below)

### 6.1 *\<Runtime Scenario 1\>*

*\< insert runtime diagram or textual description of the scenario\>*

*\< insert description of the notable aspects of the interactions between the building block instances depicted in this diagram. \>*

### 6.2 *\<Runtime Scenario 2\>*

### …

### 6.n *\<Runtime Scenario n\>*

## Practical tips

### Tip 6-1: Always map existing building blocks to the activities within runtime scenarios!

Level: essential

Runtime scenarios show (document or specify) the interaction of building blocks or their instances. You should always use elements from your building block view (or their runtime counterparts, like instances of classes) within these scenarios. They describe *how the system fulfills certain responsibilities* or tasks, what building blocks are involved.

Please contrast those runtime scenarios with *required functions*: Those describe a required process or sequence of steps that the system somehow needs to execute or perform (but regardless what element of the systems actually does it).

It’s an important architecture task to map from the latter (requirements) to the building blocks. In other words: You need to assign responsibilities to your building blocks.

For this mapping you have several options:

- UML sequence diagrams, which immediately show the mapping of activities to building blocks.
- Activity diagrams or flowcharts with *swimlanes* showing this mapping.
- Textual descriptions or numbered lists: There you have to manually care for the mapping…

### Tip 6-2: Document only a few runtime scenarios!

Level: lean, essential

##### Scenarios are time-consuming to create

As runtime scenarios are quite time-consuming to create and maintain, focus on:

- the important ones, that are *really* specific, complex, risky or otherwise interesting.
- scenarios that help *designing* building blocks or challenge corresponding design decisions.

> Use scenarios primarily to identify and discuss building block behavior, and keep **only a few scenarios for your documentation**.

##### Keep only a few scenarios in your documentation

Document only scenarios that:

- are crucial to understanding the overall processing within the system, i.e. for the most important functions, features or use-cases,
- are critical for the top-quality goals of the system,
- are especially risky in their implementation,
- involve critical, volatile or unstable external interfaces,
- had been very difficult to implement,
- need special attention by some stakeholders
- etc.

In my (Gernot) experience, it’s perfectly ok to keep just 1-3 scenarios in your documentation - but use several dozens during design and development of the system.

### Tip 6-3: Document 'schematic' (instead of detailed) scenarios!

Level: lean

A ‘schematic’ overview of a certain process, activity or function is often sufficient to understand the interaction between different building blocks of the system.

Especially developers tend to look for details in source code anyhow, so they don’t need very detailed diagrams.

In ‘schematic’ scenarios you refer to higher levels of abstraction, to building blocks from higher levels (e.g. level-1) of the building block view.

In the following scenario only building-blocks from level-1 of the corresponding building block view interact.

![schematic sequence diagram](images/runtime-view/schematic-sequence.png)

###### Building Block Level-1 for the Example:

![level 1 for schematic sequence diagram](images/runtime-view/level-1-for-schematic-sequence.png)

### Tip 6-4: Document detailed scenarios (with caution)!

Level: thorough

This tip contrasts to tip 6-3 (schematic scenarios).

The original intention of UML sequence diagrams was showing interactions between concrete *instances* of classes, with method invocations and parameters, - the lowest level of detail you can have. In this level, we talk about the instance ‘Homer Simpson’ instead of the class `Person`.

The advantages of such details are **thoroughness and accuracy**: You visualize single executions of source code.

**Please document details with caution - and only if relevant stakeholders really need them!**

##### Heavy disadvantages:

The disadvantage of these details are the immense creation and maintenance effort, and the potentially low readability of very detailed runtime diagrams.

### Tip 6-5: Use scenarios primarily to \`discover\` building blocks, not so much for documentation!

You can clarify, communicate or specify the responsibilities of building blocks by using scenarios.

By visualizing scenarios or processes you can create common understanding of building blocks within teams.

Use lightweight tools - i.e. paper or text-based tools. With full-scale modeling tools you can achieve visually aesthetic results - for the price of higher creation of maintenance effort.

##### Example: Render sequence diagrams with PlantUML

PlantUML is a free tool that can render sequence diagrams from a textual description.

Consider an example: In the following listing you find the description of a simple sequence, shown in the figure below:

```
@startuml
G -> G : init
G -> H : sendEmail()
G <--H : reply X
G -> I : blabla( X )
I -> H : check( X )
I <--H : ok
@enduml
```

![PlantUML sequence diagram example](images/runtime-view/plantuml-example.png)

Charming: Such textual descriptions can be merged and versioned like any other source code!

PlantUML supports most UML SD constructs, like interaction references, loops, alternatives and so on. You can apply *some* styles to diagrams and export in several graphic formats (png, jpg, svg). There are numerous plugins available for wikis, development environments, build tools or the command line.

> From my (Gernot) experience, PlantUML is very developer-friendly and therefore well-suited for discussing scenario alternatives among the development team.

### Tip 6-6: Describe excerpts of scenarios (partial scenarios)!

We have seen too many sequence diagrams resembling the one below: Scenarios that just propagate date over several participants - usually non-interesting stuff.

![boring sequence diagram](images/runtime-view/long-and-mostly-boring.png)

#### More effective: Partial scenarios

Describe only excerpts or parts of such scenarios.

- Focus on risky, difficult, complicated or interesting parts.
- Don’t hesitate to start right in the middle of a longer (overall) process
- Cut out boring, standard, simple of straightforward stuff

Compare the (compact) diagram below with the (boring and much longer) version above.

![(partial) sequence diagram](images/runtime-view/short-and-interesting.png)

Btw: both diagrams were generated from a PlantUML textual description, the code for the latter is given below:

```
@startuml
note right of F: before start, a1-a5 have completed
F -> G : start
G -> G : init
G -> H : create()
G <--H : X
G -> I : authorize( X )
I -> L : check(X)
I <--H : ok
G -> I : foo(X, H)
I --> G : completed
note right of G: G return result to A

@enduml
```

### Tip 6-7: Use activity diagrams with swimlanes to describe or specify runtime scenarios!

> A swimlane is a way to group activities performed by the same actor on an activity diagram or to group activities in a single thread (Quote by Scott Ambler)

Swimlanes are standard (UML) option to group activities by actor or building block (or thread, see quote above). They lead to *partitioned* activity diagrams, either horizontally or vertically.

They are very easy to use, even with pen and paper.

You find an example below - where the activities performed by each of the building blocks are grouped by (vertical) swimlanes.

![activity diagram with swimlanes](images/runtime-view/activity-with-swimlane.png)

The diagram above was rendered by PlantUML with the following code:

```
@startuml
|GUI|

start
:enter-data;
|Core-Domain|

:validate-address;
:validate-credit-card;
|Email-Provider|

:send-optin-mail;
:validate-smtp-return;
|Core-Domain|

:prepare-welcome-\npackage;
|GUI|

:display-success-message;
stop
@enduml
```

#### A note on tooling

PlantUML (as of February 2017) can only render vertical swimlanes. Depending on your needs, horizontal swimlanes might be better to understand - in wich case you need different tools.

### Tip 6-8: Use activity diagrams with partitions to describe or specify runtime scenarios!

Take a look at the following example - which shows the *modularization* or *partitioning* of an activity diagram.

![activity diagram with partitions](images/runtime-view/activity-with-partition.png)

The diagram above was rendered by PlantUML with the following code:

```
@startuml
partition Checker {
  (*)  -> "check input"
    -->If "verbose?" then
  }

  partition Verbalizer {
     -> [Yes] "turn on\n verbosity"
  }

  partition Runner 
   --> "run\n command"

   else
     ->  [no] "run\n command"
     -> "finalize"
   Endif
     ->(*)

@enduml
```

### Tip 6-9: Use a textual notation to describe runtime scenarios!

Level: lean

Our suggestion for development teams: Use PlantUML to describe or specify runtime scenarios. It has a lightweigth textual syntax (DSL) for sequence and activity diagrams - easy to understand and a lean option for discussing and visualizing activities and processes.

```
@startuml
skinparam componentStyle uml2

actor Admin
participant "Import\nHandler" as IH
participant "ftp-in" as ftp
participant "Optical\nArchive" as OA
participant "Data\nManagement" as DM
participant "Error\nHandler" as EH

Admin -> IH: import( m )
IH -> Configuration: getMandatorCfg
IH -> ftp: readFile
ftp --> IH: file
IH -> OA : storeFile(file)
IH -> IH: setupFilterChain
IH -> IH: unzip(file)
IH -> IH: decrypt(uzFile)

alt parse file
loop all records
IH -> IH: parse record
IH -> DM : store client
else record error
IH -> EH: log record error
end
else file error
IH -> EH: log file error
end

@enduml
```

The (rendered) diagram from this textual description is shown below:

![rendered sequence diagram from this textual description](images/runtime-view/textual-sequence.png)

#### Text is easier for developer

Such textual descriptions (a DSL for scenarios) resemble source code - which is often easy for developers to create and maintain.

They can:

- use this DSL to sketch and discuss variants of scenarios
- maintain the textual representations in common versioning tools (git, subversion etc), with the established branching and merging options
- in case such scenarios are (later…) implemented in source code, the diagrams might be deleted, which will result in leaner documentation.

### Tip 6-10: Use both small and large building blocks in scenarios!

Level: lean

To save effort, you can mix building blocks of various abstraction levels (or sizes) in single scenarios, instead of showing all low-level interactions.

See the following example (building block hierarchy on the left, one scenario on the right)

![building block hierarchy on the left, one scenario on the right](images/runtime-view/mixed-abstraction-levels.png)

#### Mixing abstraction levels saves effort

As you show some large or more abstract building blocks, you hide their internal working or internal processes within the scenario. In the example above, you completely hide the internal working of building block `B`… you simply don’t describe or specify what and how `B` is performing its tasks.

### Tip 6-11: Use sequence diagrams to describe or specify runtime scenarios!

Use (UML) sequence diagrams for runtime scenarios. They clearly denote the responsibility of all participating building blocks - which can help in discussing building-blocks.

##### Example

See the following example:

![short and interesting UML sequence diagram](images/runtime-view/short-and-interesting.png)

##### Downside (and a suggestion)

When using graphical modeling tools, creating and managing sequence diagrams might take up a lot of effort. You could speed up that process by using a textual DSL (domain-specific language) to describe the sequences and have somt tool render the diagrams for you.

The diagram above was rendered using the (free and open source) PlantUML with the following input:

```
@startuml
note right of F: before start, a1-a5 have completed
F -> G : start
G -> G : init
G -> H : create()
G <--H : X
G -> I : authorize( X )
I -> L : check(X)
I <--H : ok
G -> I : foo(X, H)
I --> G : completed
note right of G: G return result to A

@enduml
```

## Worked examples

### Example Runtime View: TrafficPursuitUnit

A simple diagram with a brief textual explanation.

#### 6. Runtime View

#### 6.1 Processing and Propagation of Measuring Data

The following four diagrams show four different UML diagrams for the same scenario (i.e. the processing and propagation of all measuring data: speedometer pulses, ……)

The key steps in this scenario are the following:

1.  TPU receives continuous signals from the speedometer.
2.  Every 40ms (i.e. 25 times per second) the systems measures the distance travelled and updates the bottom line on the screen via the legal inserter.
3.  Every second the complete pursuit data are calculated and displayed on the bottom and top area of the screen via legal inserter and user inserter.

The following sequence diagram shows this process: the repeated measurement of speedometer pulses every 40ms (in the top part of the diagram) and the complete update every second (in the lower part of the diagram).

![Fig. 6.1: Sequence Diagram](images/runtime-view/III61_MeasurementPropagationSD.jpg)

The communication diagram is used in the style of a data flow diagram, showing the original input (speedometer pulses) on the lower left corner and all the calculated intermediate results on their way to the two inserters.

The continuous measurement of the speedometer pulses is marked as step 1 (in black), the propegation of the distance per frame to the legal inserter is shown with red numbers. The final calculation every second is shown with green numbers.

![Fig. 6.2: Communication Diagram](images/runtime-view/III61_MeasurementPropagationCD.jpg)

The following activity diagram shows the scenario - ignoring concurrency. It shows the data flows between activities in the building blocks. The names of the building blocks are denoted below the activity names in curly braces.

![Fig. 6.3: Activity Diagram](images/runtime-view/III61_MeasurementPropagationAD.jpg)

This extended activity diagram includes the concurrency by showing asynchonously communicating activity diagrams (using the “send-signal-action” and “accept-event-action” symbols of the UML). The diagram is overlaid with swim lanes of the level-1 building blocks.

![Fig. 6.4: Extended Activity Diagram](images/runtime-view/III61_MeasurementPropagationAD-EXT.jpg)
