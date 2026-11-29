# 4. Solution Strategy: real examples

> Source: the arc42 documentation (docs.arc42.org, section 4 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

Section 4 of 12 real systems, as their teams wrote it. They are whole sections, not model answers. The diagrams are part of the examples, so open them.

### biking2

At the core of *biking2* is a simple yet powerful domain model based on a few entities, of which a “Bike” and its “Milage” are the most important.

Although data centric, the application resigns from using too much SQL for creating reports, summaries and such, but tries to achieve that with Java 8 features around streams, lambdas and map/reduce functions.

Building the application with Spring Boot was an obvious choice, as one of the main quality goals is learning about it. But furthermore, using Spring Boot as a “framework” for the Spring Framework allows concentration on the business logic. On the one hand there is no need to understand a complex XML configuration, and on the other hand all building blocks are still put together using dependency injection.

Regarding dependency injection and testability: all injection is done via constructor injection, setter injection is only allowed when there’s no other technical way. This way, units under test can only be correctly instantiated. Otherwise one tends to forget collaborators, or even worse: 20 injected attributes may not hurt, but a constructor with 20 parameters will. This hopefully prevents centralized “god classes” that control pretty much every other aspect of the application.

Spring Boot applications can be packaged as single, “fat jar” files. Since Spring Boot 1.3, those files contain a startup script and can be directly linked to `/etc/init.d` on a standard Linux system, which serves constraint TC4.

Interoperability is achieved by using JSON over plain http for the main API. Security is not the main focus of this application. It should be secure enough to prevent others from tampering with the data; confidentiality is not a main concern (read: passwords can be transmitted in plain text over http).

The internal single page application is implemented using AngularJS. The deployable artifact contains this application, so there is no need for hosting a second webserver for the static files.

For real time tracking, the MQTT protocol is used, which is part of Apache ActiveMQ, supported out of the box by Spring Messaging.

Graphing is not implemented from scratch; instead the Highcharts library is used. The configuration for all charts is computed server side.

> The original installment of this project used Java 8 streams and the streams API heavily to compute statistics (everything under `biking.michael-simons.eu/milages`). Back in 2014 and 2015, when Java 8 was new, it helped a lot to learn that API. Nearly 5 years later, thinking about my history with databases and looking at a ton of talks about SQL I’ve given, I decided it was time to go back to my roots. All the charts are now created with a dedicated statistics service, based on jOOQ and type-safe SQL.

### docToolchain v4

The following table maps each quality goal to the architectural approach that achieves it and the supporting architecture decision(s). The first five rows are the top quality goals from *Introduction and Goals* (in priority order); the remaining rows cover the derived quality requirements elaborated in *Quality Requirements*.

| Quality Goal | Architectural Approach | Rationale | ADR |
|----|----|----|----|
| 1\. No implicit cloud processing | **Local-default diagram rendering.** `diagramServer = 'docker'` runs a local Kroki container; any external URL triggers a per-run privacy warning. No data leaves the machine unless explicitly configured. | Privacy is the \#1 goal. Defaulting to local processing means the safe path is the default path. | ADR-9 |
| 2\. Performance (Startup + Throughput) | **Remove Gradle entirely.** `dtcw` invokes Groovy scripts directly via `java`/`groovy` runtime. No daemon, no dependency resolution, no build graph computation. AsciiDoctor as external CLI removes JRuby init. | Gradle adds 10-95 seconds of overhead per invocation. Direct script execution eliminates this completely. | ADR-3, ADR-6, ADR-7 |
| 3\. Cross-platform portability | **Replace jBake with custom Groovy SSG; render diagrams server-side.** No OrientDB (JNI issues on ARM64). No unmaintained upstream dependencies. AsciiDoctor as external CLI tool (ADR-6). | jBake’s OrientDB dependency breaks Apple Silicon. The project is unmaintained. A custom generator plus server-side rendering eliminates the platform risk. | ADR-4, ADR-6, ADR-9 |
| 4\. Actionable error guidance | **`DtcException` hierarchy with mandatory guidance.** Every user-recoverable error carries a remediation step and a differentiated exit code; stack traces only for bugs. | Users need to know what to do next, not read a stack trace. Guidance is a mandatory constructor field, so it cannot be skipped. | ADR-8 |
| 5\. Ease of adoption | **dtcw auto-bootstrapping.** `dtcw` detects missing Java, downloads it, detects missing docToolchain, installs it. Zero prerequisites beyond a shell. | Unchanged from v3. The principle is proven and effective. | ADR-6 (AsciiDoctor auto-install) |
| *derived:* Script-first Maintainability | **Scripts as primary code artifacts.** No compiled `core/` module. Business logic lives in Groovy scripts that run without compilation. The `core/` Shadow JAR is dissolved. | Compilation creates a slow feedback loop. Scripts enable change-to-test in under 5 seconds. Contributors need no build system knowledge. | ADR-3 (supersedes ADR-2) |
| *derived:* LLM Friendliness | **Ecosystem approach.** daCLI provides MCP-based document access. Bausteinsicht provides architecture-as-code with JSONC. LLM-Prompts provide reusable interaction patterns. Semantic Anchors enable machine-readable navigation. | LLMs need structured access, not raw files. The ecosystem tools each solve one aspect of LLM integration. | ADR-5 |
| *derived:* Modern UI | **Custom site generator with modern theme.** Full control over HTML output. Phase 1: clean, responsive design with dark mode and search. Phase 2: LLM-augmented UI (future). | Docsy theme is dated. jBake replacement gives full control over output design. | ADR-4 |
| *derived:* v3 backward compatibility | **Config file compatibility.** `docToolchainConfig.groovy` format unchanged. jBake metadata headers (`:jbake-title:` etc.) supported by the new site generator. `dtcw` CLI interface stable. | Existing users must upgrade without pain. Config is the contract. | ADR-4 (metadata), ADR-3 (dtcw) |
| *derived:* Minimal repository footprint + clean uninstallation | **Everything installs under `$HOME/.doctoolchain/`.** Only `dtcw` and `docToolchainConfig.groovy` live in the project repo; no shell-profile edits, so `rm -rf $HOME/.doctoolchain/` removes everything. | A documentation tool must not pollute the project repo or the user’s system. Removability builds trust. | ADR-3, ADR-7 |

#### Key Technology Decisions

| Technology | Decision Rationale |
|----|----|
| **Groovy (scripting)** | JVM language with native Java interop. Scripts run without compilation. Groovy’s `@Grab` may handle dependency management (ADR-TBD-6). (ADR-1) |
| **Direct JVM invocation (replacing Gradle)** | `dtcw` constructs the classpath and invokes `java -cp ... groovy.ui.GroovyMain script.groovy`. No build framework overhead. (ADR-3) |
| **AsciiDoctor CLI (external tool)** | AsciiDoc processor installed as standalone tool (gem/brew/apt), auto-installed by `dtcw` in a pinned version (ADR-6). Supports PDF, HTML5, DocBook. Extensible via `asciidoctor-diagram` for PlantUML. Eliminates 45 MB of JRuby/asciidoctorj JARs. |
| **Custom Groovy SSG (replacing jBake)** | Groovy SimpleTemplate engine. In-memory content model (no database). Reads jBake-compatible metadata headers. Modern HTML output. (ADR-4) |
| **daCLI (MCP server)** | Python-based MCP server providing 10 tools for structured document access. Separate process, communicates via stdio. Already operational. (ADR-5) |
| **Bausteinsicht** | Go-based architecture-as-code tool. JSONC models with bidirectional draw.io sync. LLMs read/write JSONC natively. (ADR-5) |

### M&M Data Migration

Migration in batch, built on three core concepts:

- A **pipes-and-filters** processing chain with a relational database acting as the pipe. *(Quality goal: performance.)*
- **Parallelization** of the compute-intensive business migration. *(Quality goal: performance.)*
- **Error sensors** in every processing step, collecting every detected error in an error database. *(Quality goal: correctness.)*

### FotoMaX

The Wizard was implemented in 2010 as a monolith, based on the .NET Framework and Windows Presentation Foundation. After a comprehensive architecture review, it was decided in 2019 to restructure it as a modulith.

Since FotoMaX is a white label solution, this base application is heavily customized depending on the partner. Thus, while there are software modules that apply to all pitch providers, there are also some that are loaded only for specific providers.

This chapter explains both the associated base application and the migration strategy, which describes how the previous monolith is transformed into a modulith.

#### The Modulith

##### Basic Design

As a basis for the modulith, a framework application was created based on the Prism Framework (→ ADR 004), which provides general features for central services such as user administration, settings management, etc.

![The Wizard as modulith: modules A, B to n, each attached to the kernel](images/solution-strategy/fotomax-modulith.png)

##### Module Design

A module, in the sense of a modulith, is a collection of functionalities with the same concerns. Within a module, the technical layers are separated from each other via interfaces. Modules can also use the functionality of other modules via interfaces. Dependencies between modules are monitored by static code analysis, to avoid harmful dependencies and complex dependency trees. The architecture distinguishes between two types of modules: Workflow modules and Service modules.

**Workflow Modules**: These are central modules that map domain specific processes and workflows. As a rule, they also have more complex user interfaces that are implemented as a workflow within the wizard.

**Service Modules**: These are modules that add specific functionality to the workflow. These include, for example, assets of the respective customer such as logos, color designs, etc.; but also include functions that can change depending on the characteristics of the sales unit.

![A workflow module between two service modules: each module has UI, logic and logic interfaces, and service module logic calls the workflow module's interfaces](images/solution-strategy/fotomax-modulecommunication.png)

##### Module Integration

The kernel integrates the modules into the application during a bootstrapping process. The modules can access central interfaces, and they have a root element that is called by the bootstrapper to control their initialization. Modules are strictly prohibited from accessing the concrete implementation of either other modules or any central services. Rather, they have to request all services via dependency injection, using constructor injection, meaning that the service interfaces are injected as parameters into the module constructors.

![A module (root, interfaces, logic, UI) against the kernel (bootstrapping, central interfaces and services, UI interfaces and services); bootstrapping calls the module root](images/solution-strategy/fotomax-modulith-structure.png)

#### Migration Strategy

In 2019, the architecture of the Wizard had a highly coupled structure, with neither functional nor technical layering. The following diagram depicts this situation by using the same colors for components with the same responsibility, while the different sizes and distributions represent the unstructured nature of the system.

![The Wizard in 2019: blocks of different sizes, same-coloured responsibilities scattered through them](images/solution-strategy/fotomax-current-architecture.png)

To decompose the monolith, first the various responsibilities within the codebase are assessed. Then a strategic decomposition is prepared, and a frame application is created that can incorporate the modules.

![The legacy Wizard attached to a new application frame with kernel](images/solution-strategy/fotomax-legacy-to-new.png)

Subsequently, the Legacy Wizard is included as a closed module in the frame application, so that the startup is no longer performed by the Legacy Wizard, but by the kernel of the frame application.

![The legacy Wizard, reduced, attached to the application frame beside a first extracted module and its interfaces](images/solution-strategy/fotomax-first-module.png)

Based on the strategic considerations, the next step is to prioritize a business or technical context, and extract the associated components into a separate module, by extracting its public access points to an abstract interface layer. This interface layer is then referenced in the legacy code while its logic is restructured.

![Three modules, each with its own interfaces, attached to the application frame with kernel](images/solution-strategy/fotomax-finished-migration.png)

This procedure is continued until either the entire Wizard is disassembled, or only such components are left for which restructuring is not worthwhile.

### Heldenhelfer

This section lists specific approaches for implementing the desired requirements.

#### Software

1.  **Hero Portal Application** - Central landing page for registered HELD members after login. This will be implemented individually.
2.  **Microservice approach** - Wherever HELD functionalities are implemented individually, it benefits from a microservice approach, e.g. flexibility through loose coupling or individually selectable base technology.
3.  **Clean Architecture** - Wherever a HELD (micro)-service is implemented individually, the Clean Architecture approach is used. This has the advantage in writing testable, maintainable, changeable and independent code.
4.  **IAM** - Central IAM system, hosted in the SCH. Used to implement a roles/rights model. This has an influence on the user level, but also on system layers, when deciding whether functions may be executed or whether data may be accessed.
5.  **Runtime environment** - The HELD Application is explicitly designed for operation in a cloud environment. The approach benefits from the abstraction of underlying hardware, the horizontal and vertical scaling that is possible at all times and a very short recovery time in the event of system failures.
6.  **Discourse** - The open source tool *Discourse* is used as a community platform for the clubs. It will be integrated into the IAM and the HELD Application.
7.  **Nextcloud** - To implement the functionality “Digital Office” the open source software *Nextcloud* is used.
8.  **Event Streaming** - Wherever a third-party tool needs to be configured, the event streaming platform *Kafka* shall be used. Every third-party tool shall have it’s own sidecar service that receives commands and events from *Kafka*. With this approach each third-party tool is decoupled from the whole system and can be deployed and destroyed without any dependencies to the rest of the system.

#### Organization

1.  **Development Model** - The development model is a SCRUM process, with close cooperation between POs on the service provider side and PMs on the *Smarte Region Würzburg* side.
2.  **Work packages** - The realization of the SCH takes place in defined sections, so-called work packages. These can be processed sequentially and in parallel. Prioritization is carried out by the project team. Before a work package is implemented, the content and questions are discussed by the PO and PM so that the epics of the SCRUM process for a work package are clearly defined.
3.  **Architecture Documentation** - The entire architecture is documented on the basis of the arc42 template and visualized with images based on the C4 approach. The entire documentation is created in parallel with the development and is available to the customer (at least) at any time via the HELD confluence page.

### HtmlSanityCheck

1.  Implement HtmlSC mostly in the Groovy programming language and partially in Java with minimal external dependencies.
2.  We wrap this implementation into a Gradle plugin, so it can be used within automated builds. (The Maven plugin is still under development).
3.  Apply the *template-method-pattern* to enable:
    - multiple checking algorithms,
    - both HTML (file) and text (console) output.
4.  Rely on standard Gradle and Groovy conventions for configuration, having a single configuration file.
    - For the Maven plugin, this might lead to problems.

### MaMa-CRM

_arc42 on this example: You need a brief summary and explanation of the fundamental solution ideas and strategies. These key ideas should be familiar to everyone involved in development and architecture. Briefly explain how you achieve the most important quality requirements._

Here you just find the shorthand form of the architectural approaches to the most important (quality) requirements, plus the links to the detailed description in section 8 (crosscutting concepts).

| Goal/Requirement | Architectural Approach | Details |
|----|----|----|
| Flexible Data Structure  | Database structure + persistence code is completely (100%) generated from UML-model | Section 8.1 |
| Flexibility in Transmission Formats (CSV and fix-record-formats) | Create domain-specific languages for CSV and fix-format import/export configurations. Build an ANTLR based parser for these languages plus the corresponding interpreters.  | Section 8.2  |
| Flexibility (Configurable CSV/fix formats) | Implement customized editor for CSV/fix DSL as Eclipse plugin | Section 8.2  |
| Performance (import/process 250k images/24hrs)  | Treat images as special case, store images in filesystem instead of database, create unique path/filename based upon cient-ID, include load-testing in automatic build, create test-data generator  | Include special case for image persistence in code generator, Section 8.1 |

### NFDI4Earth

NFDI4Earth aims to reuse existing services or parts of the services to build a sustainable infrastructure for the ESS. Moreover, we target identifying and collaborating with sustainable services that act as data sources whenever appropriate and applicable.

The NFDI4Earth software architecture is, thus, organized along a service portfolio. The NFDI4Earth Service Portfolio contains all relevant services including community services and NFDI4Earth-developed services addressing researchers’ needs on the previously mentioned overall use cases.

> **Community services** are either disciplinary services offered by NFDI4Earth partners or discipline-agnostic/multidisciplinary services offered by trustworthy providers, both open for community usage.
>
> **NFDI4Earth-developed services** serve as openly available central support backbone services designed to address ESS researchers’ needs in research data management. NFDI4Earth-developed services are developed by a distributed software developer team from NFDI4Earth partner institutions.

#### Community Services

Information on community services was collected using a systematic approach. Taking the different types of provided resources into account, we either assessed data sources for the specific types of resources or performed a landscaping process with manual steps, e.g., conducting interviews with the service providers if there was no proper data source.

Data sources allow the harvesting of existing information via application programming interfaces (APIs). In NFDI4Earth, we harvest information on repositories and archives, data services, datasets, software, documents, standards and specifications, and education and training materials.

Here, we distinguish the following interaction types depending on the data sources’ characteristics and scope:

| Data source’s characteristics and scope | Actions | Example(s) |
|----|----|----|
| The identified data source is selected to publish NFDI4Earth-developed resources | NFDI4Earth implements the publishing process, curates the metadata, and harvests the source. | NFDI4Earth Zenodo Community |
| The identified data source provides relevant (meta)data for the ESS community. Meta(data) is managed and curated via the data source. | NFDI4Earth develops a metadata mapping in close collaboration with the data source and harvests the source. | DLR EOC Web Services Catalog |
| The identified data source provides relevant (meta)data for the research community. Meta(data) is managed and curated as a community effort. There is no need for specific ESS adaptions. By providing and updating information NFDI4Earth contributes to the overall research community. | NFDI4Earth recommends managing metadata in the related data source and assists if needed. Moreover, NFDI4Earth implements a proper harvester and provides an NFDI4Earth-developed workaround for resource providers who are not (yet) able to manage their metadata there, e.g., with manually curated and managed information. | Research Organisation Registry (ROR) for the resource type organisations; WIKIDATA to get NFDI4Earth member organisations; RDA Metadata Standards Catalog and Digital Curation Centre (DCC) for standards |
| The identified data source provides relevant (meta)data for the research community. Meta(data) is managed and curated as a community effort. Metadata provided by the data source needs regular updates and/or qualified information to tackle researchers’ requirements. By registering new resources in the data source, NFDI4Earth contributes to the overall research community, e.g., by facilitating multidisciplinary use cases. | NFDI4Earth recommends managing metadata in the related data source and assists if needed. Moreover, NFDI4Earth and the data source align strategies on updating and improving metadata for the registered services. NFDI4Earth and the data source collaborate on the development of metadata schemas that meet the ESS community’s requirements. NFDI4Earth, thus, utilizes the data source to manage metadata and provide a sustainable service and API for metadata harvesting. | Registry of research data repositories (re3data) for the resource type repository and archive |
| The identified data source provides relevant (meta)data for the ESS community and acts as an aggregator by harvesting relevant metadata from distributed sources. Moreover, NFDI4Earth provides additional community services that act as potential data sources for harvesting and should be integrated. | NFDI4Earth recommends managing metadata in the harvested data sources and assists if needed. NFDI4Earth and the data source align implementation strategies, co-develop solutions, such as harvesters, and provide common recommendations, e.g., on metadata schemas and APIs. | Helmholtz Earth and Environment DataHub for the resource type dataset |

The full list of harvested data sources is available at knowledgehub.nfdi4earth.de and will be continuously adapted with respect to the following main goals:

- adding further sources to provide additional high-quality (meta)data or to reduce the number of manually collected (meta)data,
- linking metadata records and minimize duplication of information with respect to the quality of metadata,
- remove a source when it gets harvested by another source that is integrated in the NFDI4Earth software architecture or when the source is no longer maintained.

##### NFDI Basic Services

Basic services provide specific community services. Following the general service definition as described in section 1, they additionally

- create added values for the consortia and their users
- typically bundle existing services
- are characterized by scalability and sustainable operating models
- must be effective over time and in terms of usage (trackable by KPIs) (source: base4nfdi.de)

| Service name | Integration |
|----|----|
| IAM4NFDI | NFDI4Earth needs authentication and authorization in the EduTrain learning management system to track the learner’s progress and preferences. We thus use the NFDI-AAI-provided AcademicID solution. The integration is implemented as incubator in the IAM4NFDI project. |
| PID4NFDI | NFDI4Earth actively contributes to the PID basic service as principal investigator and with providing use cases and derived requirements. |
| nfdi.software | NFDI4Earth actively contributes to the basic service as principal investigator and with providing the Research Software Directory. |
| DMP4NFDI | NFDI4Earth contributes with a use case to integrate existing services in RDMO. |

#### NFDI4Earth-developed Services

NFDI4Earth provides five central support services. The **Knowledge Hub** is the backend service that manages structured and interlinked metadata. It stores all metadata in RDF (Resource Description Framework) and is accessible through a SPARQL API. Through the use of the data management middleware Cordra that stores all manually-created and harvested metadata, the architecture supports the management of digital objects at scale and facilitates the mobilization of (ESS) data as FAIR Digital Objects. The **OneStop4All** provides a single entry point to find and explore ESS resources. The communication between the OneStop4All and the Knowledge Hub happens through the Knowledge Hub’s SPARQL API and the OneStop4All search index.

The **Living Handbook** stores and manages web-based, interactive articles about topics relevant to the community and the documentation of the NFDI4Earth. It provides an editorial workflow to generate high-quality content for users and ensures giving credit to attract authors. Living Handbook articles are stored in the NFDI4Earth GitLab, are harvested through the API and made visible in the OneStop4All.

The **EduTrain** learning resources are stored in an instance of the OPENedX learning management system (LMS) and are also harvested through the API.

The **User Support Network** is a distributed helpdesk based on a ticket system (Znuny) hosted at TU Dresden. The network is closely linked to helpdesks of the community services, e.g., the Helmholtz Earth and Environment DataHub.

![Figure 1: the five NFDI4Earth-developed services and the software each is built on — OneStop4All on React and Solr, Knowledge Hub on Jena, Python and Cordra, EduTrain on Open edX, Living Handbook on GitLab and Markdown, User Support on Znuny](images/solution-strategy/nfdi4earth-01-developed-services.png)

The following table provides an overview of chosen approaches and concepts:

| Service | Approach(es) | Concept |
|----|----|----|
| Knowledge Hub | Question-based approach | Described in deliverable D4.3.2: 10.5281/zenodo.7950860 |
| OneStop4All | User-centred design and scenario-based approach | Described in deliverable D4.3.1: 10.5281/zenodo.10351658 |
| Living Handbook | Scenario-based approach | Described in the Living Handbook repository |
| User Support Network | Helpdesk concept based on longstanding practical experiences | Described in deliverable D2.2.2: 10.5281/zenodo.7895294 |
| Education and Training Materials and Services (EduTrain) | Focus group, requirement analysis | Described in deliverable D1.3.1: 10.5281/zenodo.7940195 |

#### NFDI4Earth-funded Community Software

The NFDI4Earth Pilots are studies focused on providing solutions for specific needs of the ESS community. They are managed in the NFDI4Earth GitLab and made discoverable through the OneStop4All and integrated in the NFDI4Earth architecture whenever possible.

The NFDI4Earth Incubator Lab projects are small blue-sky projects on innovative ESS RDM approaches with an experimental character. They are made discoverable through the OneStop4All and their source code and descriptions are published for reuse by the ESS community.

#### NFDI4Earth Virtual Research Environment

NFDI4Earth provides a virtual research environment for the development, piloting, and operation of NFDI4Earth software and services. The Web application service enables hosting community solutions on an NFDI4Earth provided virtual machine. The service is operational and available at webapps.nfdi4earth.de.

NFDI4Earth offers High Performance Computing (HPC) Resources for NFDI4Earth-related activities, such as pilot projects. Resources can be requested by following a structured process.

Our NFDI4Earth helpdesk (helpdesk@nfdi4earth.de) supports the related tasks.

### status.arc42.org

- Implement in Go — chosen because it deploys cleanly to the cloud.
- Use Plausible.io to collect usage data — a commercial service with excellent data privacy and no cookies.
- Serve the main site with a static site generator (Jekyll, GitHub Pages).
- Use fly.io for cloud deployment of the Go backend.
- Use turso.tech for cloud data storage.

Fully open source, source hosted in a public GitHub repository.

### Traffic Pursuit Unit

#### Hardware

In order to achieve that the TPU contains an independently exchangeable measuring unit, which can also be used stand-alone, an embedded solution based on the existing version of the TPU was designed. This device has its own housing that securely encapsulates the components relevant to measurement and calibration and all the connections necessary for operation (keyboard, GPS, printer, power supply line), and an additional connector strip that leads out all the connections necessary for communication with the main device. This component can be inserted into the main unit.

The main unit consists of a PC/104 format base unit and additional PC/104 expansion cards that are stacked on top of the base unit. These include a video codec that communicates with the PC via the PCI bus, and a board for video conversion and manipulation (overlays, picture-in-picture, …) that is equipped with two video inserter devices, referred to as legal inserter and user inserter. The LegalInserter converts the incoming picture format to the input format of the codec and handles inserts that are part of the stored video. The UserInserter processes the video image behind the codec, handles the conversion to the format of the monitor in use, and enables overlays that are only visible on the screen, both when recording and playing back a video.

A small add-on board monitors the ignition and triggers the controlled shutdown of the system as soon as the ignition is turned off.

#### Software

The measurement box runs the adapted software of the previous TPU version based on an embedded real-time operating system. On the main device a Linux system hosts the TPU main process, which performs the graphical user interface and the creation, storage and administration of the video files. Both the main process and the software of the measurement box are realized via a framework (developed by Reimesch Kommunikationssysteme and used in many products). The control software for the video codec is also executed in the main process.

### UBA-SNS (Semantic Network Service)

The publication of SNS data holdings is based on Linked Open Data (https://www.w3.org/standards/semanticweb/data). Linked Data means linking individual data elements that can be accessed directly. This is based on web addresses (HTTP URIs) for each data element and on the universal data model of the Resource Description Framework (RDF). Accordingly, every SNS record is identifiable through a dedicated URL and can therefore be freely referenced. Providing the data through RDF formats and serializations standardized by the W3C guarantees machine-readable processing.

The data provided by the SNS system originates from two autonomous specialist applications:

- **environmental thesaurus UMTHES**: Environmental terminology of interlinked technical and everyday designations. Of these designations, about 12,000 function as concepts for the automatic keyword assignment of documents. The remaining designations (about 23,000 German and about 17,000 English) are set as synonymous with the concepts (keywords). All concepts are embedded in a network structure, in which more general broader concepts are linked to more specific narrower concepts (e.g. tree \<\> conifer). Beyond that, there is also a connection between thematically related concepts (e.g. tree \<\> tree protection).
- **Environmental Chronicle**: Collection of about 4,000 historical and current environmental events. Since 2017, the Environmental Chronicle has no longer been maintained on a regular basis.

#### Example

An example of the linking of data from the individual specialist applications:

- Environmental thesaurus UMTHES:
  - Concept: “Seeschifffahrt”, URL: https://sns.uba.de/umthes/de/concepts/\_00022275.html
  - Concept: “Schutzgebiet”, URL: https://sns.uba.de/umthes/de/concepts/\_00021997.html
  - Concept: “Wattenmeer”, URL: https://sns.uba.de/umthes/de/concepts/\_00027422.html
- Environmental Chronicle:
  - Event: “Wattenmeer international unter Schutz gestellt”, URL: https://sns.uba.de/chronik/de/concepts/t1d97d0d_102035cd5d4\_-362b.html

![Example of data linking](images/solution-strategy/uba-sns-solution-example.jpg)

### WirSchiffenDas

After checking that the configuration exists, the coordinator starts only the anchor Fluids; from then on the choreography continues decentrally via REST: Fluids starts Drivetrain and Mechanical in parallel, both report their completion independently to EMS, which only begins once the fan-in for the same `runId` is complete. All four services publish status and results via Kafka; the coordinator maintains a volatile read model per run from them and transmits changes as SSE. Resilience is local: the caller protects every automatic REST transition with a circuit breaker and publishes a technical call error as `failed` of the target cluster. The retry is decentralised as well – the coordinator only publishes a generic Kafka command. Persistence is separated: only the config service accesses PostgreSQL. The algorithms are simulated: 5, 6, 9 or 10 seconds of waiting time (`ANALYSIS_DURATION_MS`), fixed `ok` results.

**Assessment of the as-is architecture:** The as-is architecture was assessed against all 21 smells and anti-patterns of Schirgi & Brenner \[1\]. Four shaped this design: Isolation of Failures (circuit breaker locally), Mega Service / Wrong Cut (four business clusters), Shared Persistence (database per service), Hard-Coded Endpoints (Compose DNS instead of IPs). The anti-pattern Shared Libraries is deliberately accepted (TS-1).

#### References

\[1\] T. Schirgi, E. Brenner, “Quality Assurance for Microservice Architectures”, 2021.
