# 3. Context and Scope

> Source: the arc42 documentation (docs.arc42.org, section 3 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

## Content

System scope and context - as the name suggests - delimits your system (i.e. your scope) from all its communication partners (neighboring systems and users, i.e. the context of your system). It thereby specifies the external interfaces.

If necessary, differentiate the business context (domain specific inputs and outputs) from the technical context (channels, protocols, hardware).

## Motivation

The domain interfaces and technical interfaces to communication partners are among your system’s most critical aspects. Make sure that you completely understand them.

## Form

- Various context diagrams
- Lists of communication partners and their interfaces.

## Examples

See below, separated into business- and technical context.

## 3.1 Business context

### Content

Specification of *all* communication partners (users, IT-systems, …) with explanations of domain specific inputs and outputs or interfaces. Optionally you can add domain specific formats or communication protocols.

### Motivation

All stakeholders should understand which data are exchanged with the environment of the system.

### Form

All kinds of diagrams that show the system as a black box and specify the domain interfaces to communiations partners.

Alternatively (or additionally) you can use a table. The title of the table is the name of your system, the three columns contain the name of the communication partner, the inputs, and the outputs.

### Examples

- Example Business Context: HTML Sanity Checker (the full section is in `context-and-scope-examples.md`: HtmlSanityCheck)
- Example Business Context: MaMa (under Worked examples below)
- Example Business Context: TrafficPursuitUnit (the full section is in `context-and-scope-examples.md`: Traffic Pursuit Unit)
- Example Business Context: status.arc42.org (under Worked examples below)

### *\<insert diagram or table\>*

### *\<(optionally:) insert explanation of external domain interfaces\>*

## 3.2 Technical context

### Contents

Technical interfaces (channels and transmission media) linking your system to its environment. In addition a mapping of domain specific input/output to the channels, i.e. an explanation with I/O uses which channel.

### Motivation

Many stakeholders make architectural decision based on the technical interfaces between the system and its context. Especially infrastructure or hardware designers decide these technical interfaces.

### Form

E.g. UML deployment diagram describing channels to neighboring systems, together with a mapping table showing the relationships between channels and input/output.

### Examples

- Example Technical Context: HTML Sanity Checker (the full section is in `context-and-scope-examples.md`: HtmlSanityCheck)
- Example Technical Context: TrafficPursuitUnit (under Worked examples below)

### *\<insert diagram or table\>*

### *\<(optionally:) insert explanation of technical interfaces\>*

### *\<insert mapping of input/output to channels\>*

## Practical tips

### Tip 3-1: Explicitly demarcate your system from its environment!

Define “what’s inside” your system and what’s outside.

You should demarcate your system from other IT systems in order to show how it fits into the existing IT environment, which external interfaces are offered or consumed and what users or roles are using the system.

That way you show the scope of your system: what are the responsibilities of your system and what are the responsibilities of its neighbor systems.

You find an example in the diagram below: It shows the context of a webshop which delegates the payment handling to an external provider (removing this responsibility from the scope of the webshop).

![](images/context-and-scope/simple-context.png)

### Tip 3-2: Show the context as diagram!

Level: essential

In the graphic context boundary, you should show the whole system as a black box, e.g., as a single component.

You have a variety of graphical options:

- Our favorite: UML component or package diagrams
- UML use case diagrams
- Arbitrary “boxes and lines” diagrams

In any case, you should place your system in the middle and the other systems, roles, users, etc., around it.

![](images/context-and-scope/big-context.png)

### Tip 3-3: Combine the context diagram with a table!

Level: essential

You should always supplement the context diagram with a table. This way you can reduce the amount of labels in the diagram and easily add explanations, rationale or cross-references. The comprehensive context diagram above requires such a tabular explanation.

We only show excerpts of the corresponding table, but you should consider some characteristics of this typical “graphics/table” pair:

- You should use short identifiers within the diagram in terms of abstractions or generic terms. We use “Services” or “Market Data” in the example, which are then described in more detail in the table
- Reference within the table to more detailed explanations, e.g. if you are using terms from your domain language, you don’t need to explain them in the context, but refer to the relevant chapter (probably 8.1, domain modell).

See the following example:

![User, product and service context](images/context-and-scope/context-user-product-service.png)

| Neighbour | Description |
|----|----|
| UserDB | Summarizes all types of users, internal (backoffice), external (customers, partners) |
| ProductProvider | Product provider keeps catalog data, figures, as well as availability, configuration rules, order- and delivery information, and in some cases prices and sources. |
| PaymentService | handles authentication and all other steps required for actual payment. Does NOT involve billing/invoicing. |

### Tip 3-4: Explicitly indicate risks in the context!

Some examples of risks that you should point out clearly in the context:

- Availability risk: if external systems influences the availability of your system.
- Cost risk: if using an external system is expensive, individual calls or other types of use cost money. Examples are credit card checks or payment/booking services.
- Security risks: if you receive/send sensible data from/to external systems. That could make these interfaces particularly interesting for a potential attacker.
- Volatility (high probability of change) of external systems: if interfaces of external systems change often (they are “work in progress”). The syntax and semantics of the transmitted data could be changed on short notice, which means that you either have effort adapting to these changes or you need to develop a flexible consumer for these interfaces.
- Complexity risks: if using this interface is exceptionally complex or difficult, because it might have complex data structures, uses esoteric frameworks, complicated handshakes or an arbitrary mixture of those.
- Operational risks: if operating/administering the interface is especially difficult or requires high manual effort.

See the following example, where a risk is explicitly marked with a red label:

![html sanity check context with 'checks external websites and resources' marked as risk](images/context-and-scope/context-with-risk.png)

##### Options to document such risks

You can:

- use flashy colors or other visual means to indicate risk in the context diagram,
- use text color in the table explaining the diagram, or
- create an explicit risk-list for risks at external interfaces or neighbour systems

### Tip 3-5: Restrict the context to an overview, avoid too many details!

Level: essential, lean

##### Document all external interfaces

You should document **all** external interfaces or neighbours, although *categorization* or abstraction is a valid option.

##### Refrain from overly detailed interface descriptions here

See the following counter-example - which contains too many details for a context *real* context diagram:

![an overly detailed context diagram](images/context-and-scope/overly-detailed-context.png)

### Tip 3-6: Simplify the context by categorization!

Level: lean

Keep the context small and simple: categorize external interfaces, systems or user roles that have strong similarities. Explicitly show that they are categories or abstractions.

See the following example - where the context contains only a single “report” interface, (a “category”), that is broken down into two different types of reports on level-1.

![context abstractions drawing](images/context-and-scope/context-abstractions.png)

I’ve seen context diagrams with way more than 50 (!) external neighbours, in which case categorization is an awesome way to reduce visual clutter and make diagrams understandable again…

### Tip 3-7: If many external systems are involved, aggregate (cluster) them by explicit criteria!

If your system interacts with many external systems, you can combine several of these external systems by explicit criteria. You should explicitly state these criteria. Such criteria may include systems:

- share common or similar data
- communicate within the same use case or at the same time
- communicate using identical or similar technologies (e.g. categorized by ftp- and WebService)
- belong to the same or similar organization, such as: all systems of garages, insurances, glass manufacturing and tax advisors
- have similar domain or technical tasks to solve (all systems printing documents, dealing with chip cards, etc.)

#### Examples: With and without

The following diagram (the detailed version) shows three specific neighbour systems, all stereotyped with the category « logistics ».

![extensive context diagram](images/context-and-scope/context-extensive.png)

The next diagram groups these neighbours into one single “Logistics” external system on the left, stereotyped as « category ».

![compact context diagram](images/context-and-scope/context-compact.png)

### Tip 3-8: Aggregate (cluster) similar neighbour systems with ports!

If your system interacts with many external systems, you could use UML port symbols at to denote categories (or clusters) of such neighbours, instead of showing all external systems as separate symbols.

That looks similar to tip 3-7 (categories of external systems), but doesn’t require the use of stereotypes and might save some drawing effort.

Ports have the great advantage that they connect inside and outside: You can depict which internal blackbox communicates with which of the external neighbours.

See the examples below: First you see a context with ports, below you find the more extensive version with ports and explicit neighbour systems.

![](images/context-and-scope/context-with-ports.png)

![](images/context-and-scope/big-context.png)

### Tip 3-9: Show all (all!) external interfaces!

Level: essential

#### Striving for completeness is (usually) a bad idea

We believe that trying to achieve **completeness** is usually a bad idea, as it creates lots of effort, especially to achieve the (always) missing 5%…

#### But: Show ALL external neighbours

There’s (at least) one exception: you should include all (as in *every*) external systems into the context diagram. In order to save effort, you might create categories, groups or clusters of external systems.

### Tip 3-10: Differentiate business and technical context!

Especially with information systems, you can often ignore technical details of the infrastructure within the context and focus on domain- or business related aspects.

However, if hardware or technology plays an important role for your system, you need both a business (domain) as well as a **technical context**.

##### Example from embedded system (automotive)

In the figure below you can find a simplified example from the embedded world: the left part shows the business (domain) context, the right part depicts the technical context.

![context diagram for an automotive, business and technical context](images/context-and-scope/technical-context-automotive.png)

##### Example of web-based system

The figure below shows a small example of a (web-based) information system with business and technical context.

You recognize protocols such as HTTPS or SSH within the technical context, which are intentionally not mentioned in the domain context.

Further, the (from a domain point of view external) component “Reporting” is deployed in the same technical infrastructure as the main system.

![small example of a (web-based) information system with business and technical context](images/context-and-scope/technical-context-info-sys.png)

### Tip 3-11: In the business context, show data flows (instead of dependencies)!

> This tip is valid primarily for information systems, less for real-time, embedded- or hardware-oriented systems.

You will be using the context for discussions with various stakeholders, who will likely have limited modeling skills and limited (or no!) knowledge of UML or other (formal) modeling languages.

> Intuitively, many people understand an arrow between software systems as data flow. (Directed) UML relationships like dependency, association, etc. might be rather confusing for such individuals.

Therefore: within the context, use data flows by reversing the direction of the usual dependency- or method-/service call arrows from UML.

Note: this advice is controversial in some teams, because we so explicitly do not comply with the standard UML notation, and also doing that only in the context. However, we found that data flows are often easier to communicate with (non-technical) stakeholders.

For the formalists among you: use the normal, dotted UML dependency arrow and annotate it with the stereotype `<< flow >>` to indicate it as data flow and not as a control flow.

For less puristic UML users: invent a new arrow (e.g., solid line with arrowhead) and declare it - as suggested above - in the legend as data flow.

(IT veterans recognize here the good old context diagrams from the structured analysis.)

### Tip 3-12: Show external influences in the context!

Your system might need to handle different types of dependencies to external systems, e.g.:

- data or information dependencies
- temporal dependencies
- local or spatial dependencies
- hardware dependencies
- dependencies on persons, organisations or roles
- transitive (indirect) dependencies

Often you will only show user roles and data/information dependencies in the domain context. However, sometimes other types of dependencies can also be important for your system. Such dependencies can be described in the diagram itself or in an additional explanation.

An example is shown in the next figure: users must register before using the system (step 1), the system orders the text messaging (step 2), which an external text message provider sends via the mobile network (step 3). The user enters the code (step 4), and in step 5, the system verifies the identity of a person against an external branch identity server, which, in turn, triggers a verification at a registry office (step 6).

Steps 3 and 6 are transitive (also called indirect) dependencies. The system depends on the registry office, even if it doesn’t use it’s interface directly. The system is maintained by administrators, who have only access via a hardware device (Hardware Access Control, HAC). The system and the HAC must be physically in the same room - a spatial dependency. Some of these dependencies have impact on the achievement of the quality requirements for your system - and therefore might be risks.

![dependency diagram example](images/context-and-scope/context-different-dependencies.png)

### Tip 3-13: Show transitive dependencies in the context!

Systems have sometimes indirect (transitive) dependencies that may be relevant for communication with some stakeholders. Include those dependencies in your context. An example is shown in the figure below: The dependencies 3 and 6 as well as the registry office in the upper left corner are indirect.

Caution: transitive dependencies in the context contradict the rule of economicalness (as you get additionel elements by showing transitive dependencies). Therefore you should only describe them if it is necessary for understanding the actual situation.

![dependency diagram example](images/context-and-scope/context-different-dependencies.png)

### Tip 3-14: Pay attention to quality requirements at external interfaces!

Special quality requirements may apply to interfaces of your own system and maybe as well to your external systems, e.g. safety, throughput or availability requirements. These so-called “service levels” need to be treated with care, because they may have high implementation and operating expenses and -risks.

You could denote special quality requirements or -goals in your context diagram.

In the example below, you find two markers at external interfaces that indicate that the corresponding interfaces influence these Q-goals.

![context diagram with quality goals](images/context-and-scope/context-with-quality-goals.png)

### Tip 3-15: Show the technical context (in case hardware is central to your system)!

If hardware, processors, network, transmission-channels or buses are central to your system, you should document or specify these hardware and infrastructure of your system in the technical context.

Especially for integrated hardware/software systems (embedded systems) you almost always need a technical context diagram.

![technical context from an automotive system](images/context-and-scope/technical-context-automotive.png)

The embedded systems context diagram above (especially on right side) is such an example.

However, it may also be important for information systems to show some aspects of hardware and infrastructure already in the context, e.g. for security issues.

> For information- or web-systems, data-warehouse or business-intelligence, the deployment view (arc42-section 7) is usually sufficient and a technical context is rarely needed.

### Tip 3-16: Use the technical context to describe protocols or channels!

Level: thorough

You can explicitly label protocols (SSH, HTTPS, VPN) or channels (CAN bus) within the context.

Alas: To save effort, you might amend the business context with information about technical protocols (like ftp, https or similar.)

### Tip 3-17: Combine business context with technical information!

Level: lean

Even in a typical business context (like in the diagram below), it might be helpful to include certain technical details, like transmission-protocolls, VPN (virtual-private-network), or even server/hardware information.

Typically we suggest to separate business- from such technical information, but a combination might save some documentation effort

![business context diagram with technical information](images/context-and-scope/business-context-with-technical-info.png)

### Tip 3-18: Explain the relationship between domain interfaces and their technical realization!

In case your domain interfaces are realized in the technical infrastructure through different technical channels, protocols or interfaces, you should explicitely describe the mapping between those two *areas*.

A simple example of such a situation can be found in the diagram below. The relationships (mapping) can easily be described with a table:

| Domain interface | Technical implementation |
|----|----|
| brake interrupt, driver override, rounds per-minute, throttle valve, positions | CAN bus |
| User commands | Switches, keys, levers in cockpit |
| Status information | Audio output, display in cockpit |

![context diagram for mapping](images/context-and-scope/context-for-mapping.png)

### Tip 3-19: Defer technical context to the deployment view!

Level: lean

You can defer technology and infrastructure to the deployment view (arc42 section-7) if you focus more on domain topics (and therefore and do without technical context.

> If technology and infrastructure is important to you, then you should give this overview already in the technical context.

## Worked examples

### Example Business Context: MaMa

A simple diagram with a brief explanation in a table.

#### 3. Context View

##### 3.1 Business Context

![Business Context](images/context-and-scope/3-Mama-Business-Context.png)

| Element | Description |
|----|:---|
| MaMa | our system, (system-under-design) |
| Mandator | the organizatino which provides MaMa with client + address data, and pays for its service |
| PrintService | company printing letters on MaMas’ behalf. Takes either pdf, PostScript or AFP as input format |
| … | … |

### Example Business Context: status.arc42.org

#### 3. Business Context View

The following figure shows the major inputs and outputs of the status.arc42.org website.

![Business Context](images/context-and-scope/03-context-status.drawio.png)

### Example Technical Context: TrafficPursuitUnit

#### 3.2 Technical Context View

The technical context diagram shows the channels linked to the TPU-hardware (as UML stereotypes in «…»). The mapping of the logical input and output is shown as annotations on the channel to adjacent systems.

![Technical Context](images/context-and-scope/32-tpu-technical-context.png)
