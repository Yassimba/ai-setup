# 7. Deployment view

> Source: the arc42 documentation (docs.arc42.org, section 7 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

## Content

The deployment view describes:

1.  the technical infrastructure used to execute your system, with infrastructure elements like geographical locations, environments, computers, processors, channels and net topologies as well as other infrastructure elements and
2.  the mapping of (software) building blocks to that infrastructure elements.

Often systems are executed in different environments, e.g. development environment, test environment, production environment. In such cases you should document all relevant environments.

Especially document the deployment view when your software is executed as distributed system with more then one computer, processor, server or container or when you design and construct your own hardware processors and chips.

From a software perspective it is sufficient to capture those elements of the infrastructure that are needed to show the deployment of your building blocks. Hardware architects can go beyond that and describe the infrastructure to any level of detail they need to capture.

## Motivation

Software does not run without hardware. This underlying infrastructure can and will influence your system and/or some cross-cutting concepts. Therefore, you need to know the infrastructure.

## Form

Maybe the highest level deployment diagram is already contained in section 3.2. as technical context with your own infrastructure as ONE black box. In this section you will zoom into this black box using additional deployment diagrams.

- UML offers deployment diagrams to express that view. Use it, probably with nested diagrams, when your infrastructure is more complex.
- When your (hardware) stakeholders prefer other kinds of diagrams rather than UML deployment diagram, let them use any kind that is able to show nodes and channels of the infrastructure.

### Examples

- Example Deployment View: Traffic Pursuit Unit (under Worked examples below)
- Example Deployment View: HTML Sanity Checker (under Worked examples below)
- Example Deployment View: Traffic Pursuit Unit Level 2 (under Worked examples below)

### 7.1 Infrastructure Level 1

Describe (usually in a combination of diagrams, tables, and text):

- the distribution of your system to multiple locations, environments, computers, processors, .. as well as the physical connections between them
- important justification or motivation for this deployment structure
- Quality and/or performance features of the infrastructure
- the mapping of software artifacts (building blocks) to elements of the infrastructure

For multiple environments or alternative deployments please copy that section of arc42 for all relevant environments.

**\< insert infrastructure overview diagram \>**

#### Motivation

*\< insert description of motivation or explanation in text form\>*

#### (optional) Quality and/or Performance Features

*\< optionally insert description quality or performance features \>*

#### Mapping

*\< insert description of mapping of building blocks \>*

### 7.2 Infrastructure Level 2

Here you can include the internal structure of (some) infrastructure elements from infrastructure level 1.

Please copy the structure from level 1 for each selected element.

#### 7.2.1 *\< Infrastructure element 1\>*

*\< insert diagram + explanation \>*

#### 7.2.2 *\< Infrastructure element 1\>*

*\< insert diagram + explanation \>*

#### …

*\< insert diagram + explanation \>*

#### 7.2.n *\< Infrastructure element 1\>*

*\< insert diagram + explanation \>*

## Practical tips

### Tip 7-1: Document your technical infrastructure (hardware)!

Describe the technical infrastructure (aka the underlying hardware) the system is running in. That shall include:

- nodes, i.e. processors, server, cluster… and their
- relations (channels), i.e. bus, network or wireless connections,
- additional hardware elements, i.e. firewall, router, switches, storage etc.

You could either use UML deployment diagrams or free-form graphics, like shown below:

![free-form graphic to describe technical infrastructure](images/deployment-view/infrastructure-with-symbols.png) (diagram by UML-diagrams.org)

In case your stakeholder like such graphical icons or symbols: use a consistent set of such symbols with a *defined* semantic!

##### Delegate hardware documentation

Try to delegate the hardware and infrastructure documentation to the appropriate stakeholders.

### Tip 7-2: Explain hardware and infrastructure decisions!

Deployment- or infrastructure diagrams support overall understanding of the underlying hardware.

In addition to this overview it is useful to understand the reasoning behind the hardware decisions, the selection of specific machines, processors or other devices.

If hardware plays an important role in the architecture, you can even use a node-template for that purpose, similar to the following table:

###### Node \<node-name\>

|   |   |
|  |  |
|----|----|
| Responsibility | what is the role of this hardware element, what’s it doing? |
| (technical) characteristics | i.e. nr of cpus/cores, memory, throughput, nr-of-ports, vendor, model… |
| associated building blocks  |  what part of the software is running on this hardware? |
| reason for selection | why was this particular hardware selected? |

### Tip 7-3: Document the various environments!

In case the system is developed, tested and operated in different hardware environments (i.e. DEV for development, CI for build/integration, TEST for system and manual tests and PROD for production), you should document these environments plus possible differences between them.

The stereotype «executionEnvironment» symbolizes such environments. The little “infinity” symbol in the lower right corner (i.e. in Development) means there is a refined diagram available (that “infinity” symbol is a speciality of Sparx EnterpriseArchitect®).

![deployment overview](images/deployment-view/deployment-overview.png)

### Tip 7-4: Document the deployment view hierarchically!

Like in the building block view you can organize and document the deployment view as a hierarchy. That can be especially useful in heterogeneous or distributed systems.

The diagram below gives an example:

![hierarchical deployment view](images/deployment-view/deployment-hierarchy.jpg)

### Tip 7-5: Document the mapping of building-blocks to hardware!

In case your system requires different nodes or processors to execute, you should explain the mapping of your building blocks to that hardware.

Document or specify the mapping of the building blocks onto the hardware (more specifically - the mapping of the *artifacts* generated/compiled/created from the actual source code building blocks.). That is called *deployment*.
In many cases that can be an m:n mapping, with several variants of deployment artifacts

Remember to explain these deployment variants.

In the following diagram you find three different variants how the three architecture building blocks `A`, `B` and `C` can be deployed on different hardware environments.

![three different variants how the three architecture building blocks A, B and C can be deployed](images/deployment-view/deployment-options.png)

### Tip 7-6: Use UML deployment diagrams to document software/hardware mapping!

In (UML) deployment diagrams you can show both:

- structure of the hardware involved in the system
- mapping of architecture building blocks to hardware

![deployment diagram](images/deployment-view/deployment-diagram.png)

### Tip 7-7: Use tables to document software/hardware mapping!!

Level: lean

As a (simple) alternative to graphical mapping with deployment diagrams, you could use tables to document or specify deployment of software on hardware.

| Server | Artifact  | Remark |
|----|----|----|
| OneServer |   | A docker container, requiring at least Docker V 12.1  |
|   | DomainServices  | auto-deployed by Gradle build script |
|   |   |   |
| OtherServer |   | Dell(c) Server, Quad-Core i7 CPU, 64GB RAM, running RH Enterprise Linux |
|   | Articles | Unix executable, build by make, executed via cron |
|   | FooBar | Java jar, build, deployed and executed via Gradle build script |
|   | CassandraDB | Open source database, started via cron |

Please find the corresponding diagram below:

![deployment diagram](images/deployment-view/deployment-diagram.png)

### Tip 7-8: Explain your nodes!

Several of your nodes (i.e. hardware elements, processors, servers, containers, virtual-machines, firewalls, loadbalancers etc.) will have high importance or special meaning for the system.

In such cases you should explain those nodes, what there properties are and why they are so special for the system or its operation.

The arc42 template (section 7) contains subsections labelled “Infrastructure element” - which you can use to document or specify such details.

### Tip 7-9: Explain what (else) is relevant for productive use (aka operation) of the system!

#### Challenges to get a system into production

Apart from compiling, integrating and testing (aka *building*) a system, additional tasks need to be completed to get any sufficiently complicated system *up-and-running* on a target platform:

We don’t want to frighten you - but want to show some examples of activities you (propably) need to consider:

- Ensure the correct operating system (version + patches) is installed
- Create the required (user) accounts, together with appropriate access rights
- Create directories on the target operating system, together with appropriate access rights
- Create and configure databases, including required DB accounts plus access rights
- Migration of already existing application data
- Installing and configuring required middleware, application servers or frameworks. That can include:
  - Web server
  - Proxy server
  - Load balancer, high-availability server
  - directory server (i.e. LDAP)
  - message bus
  - etc.
- Setup and configuration of network drivers, routers, IP-addresses, hostnames, nameserver, VPN-tunnels
- Setup of network or application level firewalls including required firewall rules
- Setup and configuration of required security measures (i.e certificates or other cryptographic keys, disk- or database encryption)

#### Automate (almost) everything

You never want to *manually* perform all these tasks (and expect to perform flawlessly). In case you do - there will be errors, omissions and tiny deviations from the required setup - we bet on that.

You should instead *thorougly* document your setup - at best by means of automation scripts.

If you and your team are still not part of any *devops* experience, have a look at the following hints:

- Puppet
- Chef
- Ansible
- Salt
- Rudder

### Tip 7-10: Leave hardware decisions to hardware-experts!

Level: lean

In case you are primarily concerned with *software* architecture - and there are different people in your organization caring about hardware and technical infrastructure, leave the documentation of this infrastructure to them.

Include only such information in the software architecture documentation that’s neccessary to understand the associated architecture decisions.

> I (Gernot) worked in several organizations that had contracted system operations to (external) datacenters. These datacenters had their own methods and tools for documentation, and quite often did not want to share many of their documents with us software people… (I didn’t like this organizational separation, as I prefer dev-ops like integrated teams, but usually couldn’t get rid of this organizational constraint)

## Worked examples

### Example Deployment View: Traffic Pursuit Unit

The example shows an Enterprise Architect (TM) deployment diagram to show the processors used to implement the complete functionality of the Traffic Pursuit Unit. Note the design decisions (i.e. the technology) for the channels connecting the processors.

#### 7.1 Deployment View Level 1 (Traffic Pursuit Unit)

The following picture shows the inside of the TPU hardware, an industrial rack with the main PC-board and several other Printed Circuit Boards (PCBs).

![Deployment ViewLevel 1 of Traffic Pursuit Unit](images/deployment-view/71-HardwareVonOben.jpg)

#### 7.1 Deployment Level 1

The following UML diagram shows this hardware structure.

![Deployment ViewLevel 1 of Traffic Pursuit Unit](images/deployment-view/71-Infrastructure.jpg)

##### 1. MeasuringUnit Node

This node mainly consists of a base PCB on which the MU-CPU-BOARD, the GPS Receiver module and the multiplexer are mounted.

**MU-CPU-Board**

- CPU: ARM processor 200 MIIPS at 180 Mhz
- multiple RS232 lines with speeds up to 115Kbaud

**Keyboard Switch**

forwards the keyboard input either to the MU-CPU-Board or the PC-board, depending on the operating mode of the MeasuringUnit. In stand-alone mode the user input is handled in the MeasuringUnit. In video-mode it is handled by the PC-Board.

**GPS receiver**

transforms the GPS antenna signal into location information forwarded to the MU-CPU-Board.

- binary SIRF protocol or NMEA protocol

##### 2. PC-Board

is the central processoror of the TPU, mainly controlling all video functions of the system and storing relevant results.

- CPU: Intel CPU xx cores,
- running RT debian Linux
- multiple RS232 lines with speeds up to 115Kbaud

##### 3. Video Cards

This node contains all hardware for video processing.

### Example Deployment View: HTML Sanity Checker

#### 7. Deployment View

![HTML Sanity Checker Deployment Overview](images/deployment-view/7_1-deployment.png)

| Node / Artifact | Description |
|----|----|
| hsc plugin binary | Compiled version of HtmlSC, including required dependencies. |
| hsc-development | Development environment |
| artifact repository | Global public *cloud* repository for binary artifacts, similar to mavenCentral HtmlSC binaries are uploaded to this server. |
| hsc user computer | Where documentation is created and compiled to HTML. |
| build.gradle | Gradle build script configuring (among other things) the HtmlSC plugin. |

The three nodes (*computers*) shown in the diagram above are connected via Internet.

**Prerequisites**:

- HtmlSC developers need a Java development kit, Groovy, Gradle plus the JSoup HTML parser.
- HtmlSC users need a Java runtime (\> 1.6) plus a build file named `build.gradle`.

### Example Deployment View: Traffic Pursuit Unit Level 2

The example shows an Enterprise Architect (TM) deployment diagram to show the refinement of one processors.

#### 7.2 Deployment View Level 2 (VideoCards)

##### Video Cards (Details)

![Deployment View Level 2: Video Cards](images/deployment-view/72-VideoCards.png)

The video cards consists of two PCBs: one PCB contains two video inserters (UserInserter Node and LegalInserter Node, cf. figure 7.5 and the other one contains the Codec.

![Videoboard with 2 Inserters](images/deployment-view/73-VideoboardMit2Insertern.jpg)

![Codec Board](images/deployment-view/74-CodecBoard.jpg)
