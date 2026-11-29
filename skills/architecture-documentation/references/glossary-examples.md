# 12. Glossary: real examples

> Source: the arc42 documentation (docs.arc42.org, section 12 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

Section 12 of 12 real systems, as their teams wrote it. They are whole sections, not model answers. The diagrams are part of the examples, so open them.

### biking2

| Term | Synonym(s) | Description |
|----|----|----|
| AngularJS |   | AngularJS is an open-source web application framework mainly maintained by Google and by a community of individual developers and corporations to address many of the challenges encountered in developing single-page applications. |
| Apache ActiveMQ |   | Apache ActiveMQ is an open source message broker written in Java. |
| Apache License |   | The Apache License is a permissive Open Source license, especially designed for free software. |
| Bootstrap |   | Bootstrap is the most popular HTML, CSS, and JS framework for developing responsive, mobile first projects on the web. |
| Checkstyle |   | Checkstyle is a development tool to help programmers write Java code that adheres to a coding standard. It automates the process of checking Java code, sparing humans this boring (but important) task. |
| Daily Fratze | df, DF, DailyFratze | An online community where users can upload a daily picture of themselves (a selfie, though the site predates that term). |
| Fat Jar |   | A way of packaging Java applications into one single jar file containing all dependencies, either repackaged or inside their original jars, together with a special class loader. |
| Flyway |   | Flyway is a SQL centric tool for applying database migrations in a controlled fashion. |
| Gallery picture |   | Pictures from tours provided manually by the user, in addition to the pictures collected automatically from *Daily Fratze*. |
| Garmin |   | Garmin develops consumer, aviation, outdoor, fitness, and marine technologies for the Global Positioning System. |
| GPSBabel |   | GPSBabel is a command line utility that converts waypoints, tracks, and routes between popular GPS receivers such as Garmin or Magellan and mapping programs like Google Earth or Basecamp. |
| GPX | GPS Exchange Format | GPX, or GPS Exchange Format, is an XML schema designed as a common GPS data format for software applications. It can be used to describe waypoints, tracks, and routes. |
| JaCoCo |   | JaCoCo is a code coverage library which can be used very easily from within NetBeans. |
| Java 8 | JDK 8 | The eighth installment of the Java programming language), and the first one to support functional paradigms in the form of lambda expressions. |
| jOOQ |   | Java Object Oriented Querying: jOOQ is a framework for writing type-safe SQL with a fluent DSL from Java. |
| JUnit |   | JUnit is a simple framework to write repeatable tests. It is an instance of the xUnit architecture for unit testing frameworks. |
| MQTT | MQ Telemetry Transport | MQTT is a publish-subscribe based, “light weight” messaging protocol for use on top of the TCP/IP protocol. |
| NetBeans |   | NetBeans is a free and open source IDE that fits the pieces of modern development together. |
| OAuth |   | OAuth is an open standard for authorization. OAuth provides client applications a “secure delegated access” to server resources on behalf of a resource owner. |
| oEmbed |   | The oEmbed protocol is a simple and lightweight format for allowing an embedded representation of a URL on third party sites. |
| RSS | Rich Site Summary, Really Simple Syndication | RSS uses a family of standard web feed formats to publish frequently updated information: blog entries, news headlines, audio, video. |
| SLF4J | Simple Logging Facade for Java | The Simple Logging Facade for Java (SLF4J) serves as a simple facade or abstraction for various logging frameworks (e.g. java.util.logging, logback, log4j), allowing the end user to plug in the desired logging framework at deployment time. |
| SPA | spa | Single Page Application |
| Spring Boot |   | Spring Boot makes it easy to create stand-alone, production-grade Spring based applications that you can “just run”. |
| Spring Data JPA |   | Spring Data JPA, part of the larger Spring Data family, makes it easy to implement JPA based repositories. |
| STOMP | The Simple Text Oriented Messaging Protocol | STOMP provides an interoperable wire format so that STOMP clients can communicate with any STOMP message broker, providing easy and widespread messaging interoperability among many languages, platforms and brokers. |
| TCX |   | Training Center XML (TCX) is a data exchange format introduced in 2007 as part of Garmin’s Training Center product. |

### docToolchain v4

| Term | Definition |
|----|----|
| dtcw | docToolchain wrapper. Cross-platform CLI entry point (Bash, PowerShell, Batch) that abstracts environment detection and Java installation. In v4 it builds the classpath from the `lib/` directory and invokes the Groovy task scripts directly — there is no Gradle (ADR-3). The primary interface for all docToolchain operations; the v4 wrapper is `dtcw4`. |
| Docs-as-code | Methodology that treats documentation like source code: written in plain text (AsciiDoc), stored in version control, peer-reviewed via pull requests, and built automatically by CI/CD pipelines. |
| Script Plugin | **(v3 — removed in v4, ADR-3.)** A Gradle script file (`scripts/*.gradle`) that registered one or more Gradle tasks for a specific feature (e.g., `exportJiraIssues.gradle`), applied via `apply from:` in `build.gradle`. In v4 each task is a self-contained Groovy script (`scripts/*.groovy`) run directly, with no Gradle. |
| Core Module | **(v3 — being retired in v4, ADR-12.)** The `core/` subproject containing business logic as a standalone Groovy library. In v4 task logic moves back into `scripts/lib/` Groovy sources loaded at runtime; the compiled module is no longer on the runtime classpath. |
| Shadow JAR | **(v3 — removed in v4, ADR-7.)** A fat JAR that bundled all runtime dependencies into a single artifact for the Core Module. v4 ships its dependencies as individual JARs in the `lib/` directory instead. |
| ConfigObject | Groovy’s native configuration object, produced by parsing `docToolchainConfig.groovy` via `ConfigSlurper`. Provides nested map-like access to configuration properties. |
| ConfigService | Wrapper around `ConfigObject` providing property access via dot-notation paths (e.g., `get("confluence.api")`) and subtree extraction. In v4 this is the script-loaded `DtcConfig` helper (`scripts/lib/DtcConfig.groovy`), which replaces the v3 compiled `ConfigService`. |
| Microsite | A complete static documentation website generated by docToolchain’s built-in static site generator (`MicrositeBaker`, ADR-4) from AsciiDoc sources and Groovy Server Page (GSP) templates. Includes navigation, search, theming, and multiple content sections. (v3 used jBake.) |
| inputFiles | Configuration array in `docToolchainConfig.groovy` that specifies which AsciiDoc files to process and in which output formats (e.g., `[file: 'arc42/arc42.adoc', formats: ['html','pdf']]`). |
| ancestorId | Confluence page ID used as the parent page when publishing documentation. Determines where in the Confluence page hierarchy new pages are created. |
| SDKMAN | Software Development Kit Manager. A tool for managing parallel versions of multiple SDKs. One of three supported installation methods for docToolchain (`sdk install doctoolchain`). |
| ADR | Architecture Decision Record. A lightweight document capturing a significant architecture decision, its context, rationale, and consequences. Follows Nygard’s format. Stored in `src/docs/arc42/adrs/` and included from Chapter 9. |
| Confluence Storage Format | The XHTML-based markup language used by Atlassian Confluence to store page content. Includes Confluence-specific macros (`<ac:structured-macro>`) and resource identifiers (`<ri:attachment>`). The `HtmlTransformer` converts AsciiDoctor HTML5 output into this format. |
| HtmlTransformer | The class responsible for converting AsciiDoctor-generated HTML5 into Confluence Storage Format. Chains through `CodeBlockTransformer` and `LinkTransformer` for specialized transformations. |
| JQL | Jira Query Language. A SQL-like query language used to search for Jira issues. Used in `docToolchainConfig.groovy` to define which issues to export (e.g., `project='KEY' AND status='Done'`). |
| Headless Mode | Non-interactive execution mode for CI/CD pipelines. Activated via `DTC_HEADLESS=true` environment variable or absence of a TTY. Suppresses all interactive prompts and auto-accepts defaults. |
| Quality Scenario | A concrete, measurable acceptance criterion for an architecture quality goal. Defined in Section 10 and referenced by all ADRs to evaluate architectural tradeoffs. |
| streamingExecute | A Groovy helper method used in scripts to invoke external processes (e.g., VBScript, shell commands) with real-time console output streaming. Manages process lifecycle and output capture. |
| MCP (Model Context Protocol) | A protocol for communication between LLMs and external tools. daCLI implements an MCP server that exposes 10 tools for structured document access via stdio transport. Enables LLMs to navigate, search, and modify documentation. |
| Semantic Anchors | Well-defined terms, methodologies, and frameworks that serve as precise reference points when communicating with LLMs. Examples: “SOLID Principles”, “arc42”, “Socratic Method”, “MECE”. Each anchor activates a rich, interconnected body of knowledge in the LLM. Quality criteria: Precise, Rich, Consistent, Attributable. |
| Semantic Contracts | Bundles of Semantic Anchors composed into reusable working agreements. Defined in `CLAUDE.md` files. Example: “Specification = Use Cases with Activity Diagrams + Gherkin acceptance criteria”. Contracts ensure consistent collaboration conventions between humans and LLMs across a project. |
| daCLI | Documentation Access CLI. A Python-based tool providing both a command-line interface and an MCP server for structured document access. Builds an in-memory index from AsciiDoc/Markdown sources for O(1) section lookups. 10 MCP tools for navigation, search, and modification. |
| Bausteinsicht | Architecture-as-code tool (Go). Defines architecture in JSONC text files with bidirectional draw.io synchronization. LLMs read/write JSONC natively. Exports PlantUML, Mermaid, PNG for embedding in AsciiDoc. |
| Groovy SimpleTemplate | Groovy’s built-in template engine. Used for microsite HTML generation in v4 (replacing jBake’s template system). The 23 existing `.gsp` template files from v3 are compatible. |
| Groovy Grape | Groovy’s built-in dependency manager. Scripts declare dependencies via `@Grab('group:artifact:version')`. Automatically downloads JARs from Maven Central and caches them in `~/.groovy/grapes/`. One of the options for dependency management in v4 (ADR-TBD-6). |
| Pugh Matrix | A structured decision-making technique used in ADRs. Criteria are scored on a 3-point scale (–1, 0, +1) for each alternative. The alternative with the highest total score wins. |

### M&M Data Migration

The original states that the glossary is omitted in this example. The terms below are collected from the rest of the documentation, because several of them are mainframe vocabulary that a reader coming from the Java or web world will not know.

| Term | Definition |
|----|----|
| EBCDIC | Extended Binary Coded Decimal Interchange Code. The 8-bit character encoding used on IBM mainframes; not compatible with ASCII. |
| Error record | A record that could not be migrated. Every one of them is written to the error database and later migrated by hand. |
| FT record type | A record layout defined by Fies und Teuer AG, identified by a number (27 = persons, 33 = addresses, 43 = accounts and postings). |
| KOUSYNE | The parallel project that builds the new Java account system and defines the target object model. |
| LTO-1 | Linear Tape-Open, generation 1. The tape format the source data is delivered on, holding up to 100 GB per tape here. |
| M&M | *Migration von Massendaten* — migration of mass data. The system documented here. |
| Package | All the data needed to migrate one person or one account, assembled by the Packager so that it can be processed independently of every other package. |
| Posting | An entry recording a movement on an account. The account tape holds the postings, despite its name. |
| Segment | A group of records that can be processed independently of the contents of any other segment. Segments are what make the Rule Processor parallelizable. |
| VSAM | Virtual Storage Access Method. An access method for files used by IBM mainframes. A VSAM file consists of a metadata catalogue plus at least one physical file. |

#### References

- \[Buschmann+96\] Buschmann, Meunier, Rohnert, Sommerlad, Stal: *Pattern-Oriented Software Architecture — A System of Patterns.* Wiley, 1996. The source of the pipes-and-filters pattern used in section 5.

### FotoMaX

| Term | Description |
|----|----|
| Assets | Image files, color definitions, fonts, workflows, etc., through which the Sales Unit is adapted to the corporate identity of a pitch provider. |
| Pitch provider | A company that offers photo printing services via FotoMaX and provides a space for this purpose on their own premises. |
| Portal | The customer and partner portal of FotoMaX. |
| Print provider | Companies that carry out print jobs. |
| Sales Unit | Sales units consist of hardware components (screen, computer, etc.) and the Wizard software. If applicable, an external printer is also offered but does not count as part of the unit. |
| Wizard | Control software and front-end of a sales unit. |
| Workflow | The workflow or navigation sequence followed by the operation of the wizard. Typical workflow steps are: Reading images, selecting products, and placing an order. |
| … | … |

#### Organizational Topics

*This is the last chapter of the original and lies outside the twelve arc42 sections, so it follows the glossary here. Its purpose is described in About this document.*

This chapter contains information that does not relate directly to the software architecture, but to the day-to-day collaboration in implementing the software.

##### Onboarding

> Note that this chapter is a direct result of the quality requirements and scenarios regarding maintainability, which state that new team members should be able to be productive in a certain amount of time.

This chapter describes resources to help new team members get the best possible start on the project.

###### Checklist for the start-up phase

The following checklist is intended to help new team members find their way around the team as quickly as possible and be able to work productively.

| Check | Work Item | Contact Person | Reference Material |
|----|----|----|----|
| ▢ | Basics of agile working | Scrum Master | Scrum Guide, Agile Manifesto |
| ▢ | Clarification of how the team has adapted the agile work | Scrum Master | Team Charter, Definition of Ready, Definition of Done |
| ▢ | Invitation to regular meetings | Scrum Master | Daily, Review, Planning, Retro, Refinement |
| ▢ | Invitation to agile tools | Scrum Master | Teamretro, Miro |
| ▢ | Introduction to the agile tools used | Scrum Master | scrum-poker.org, Teamretro, Miro |
| ▢ | Introduction to product | Product Owner | Marketing Documentation, User Manual, Test System |
| ▢ | Introduction to architecture documentation | Architect | Architecture Documentation |
| ▢ | Read and understand architecture documentation | New Member | Architecture Documentation |
| ▢ | Set up development environment | New Member | Installation Guide |
| ▢ | Overview of the development process | Developer | Coding Guidelines, Review Guidelines |
| ▢ | Overview of test procedures and tools used | Developer | Testing Guidelines, Testing Frameworks, Test isolation Frameworks |
| ▢ | Read past sprint reviews | New Member | Sprint Reviews |
| ▢ | Implement Tutorial | New Member | Tutorial |
| ▢ | Checkout Repository | New Member | Git Repository |
| ▢ | Write first test in production code | New Member | Source Code |

###### Installation Guide

> In real documentation, this chapter would describe how to set up a new development environment. Among other things, the following questions should be answered:
>
> - Which software is to be installed in which order?
> - Which environment variables or similar have to be set?
> - From where can the source code be obtained?

###### Tutorial

> In real documentation, a description would be found in this chapter, with which new team members can develop a first feature. This helps them to understand the basic architecture and the tools used, but also to test their development environment before they write their first real production code.

##### Guidelines

###### Coding Guidelines

> This chapter would contain descriptions of how the code should be styled, if this were real documentation. In general, the coding guidelines should mainly deal with special cases instead of explaining the code style in detail. The latter can be better checked by static code analysis tools and/or linters. Things to consider are for example:
>
> - Mention of the code style used with a link to additional sources and incl. explanation of how it is checked.
> - Dealing with exceptions (if supported by the language)
> - Dealing with enumerations (if supported by the language)
> - Common (Anti-)Patterns to avoid

###### Testing Guidelines

> This chapter should contain descriptions on how automated or manual tests are to be performed. It is worthwhile at this point to formulate guidelines individually for each type of test in order to be able to design them in a way that is appropriate for the target group.
>
> - Unit Test Guidelines
> - Integration Test Guidelines
> - Exploratory Test Guidelines
> - …

###### Review Guidelines

Code reviews are a very important means of quality assurance. This document is intended to provide reviewers with a guideline to decide whether or not a pull request may be included in the main branch. This guideline only includes things that are not already checked by an automated check through build tools.

**Precondition of a review**

| Check | Description |
|----|----|
| ▢ | The review is performed by a person who was not involved in the programming himself. |
| ▢ | The code was checked out locally by the reviewer. |
| ▢ | The code was built locally. |
| ▢ | Automated tests were executed locally. |

**Criteria**

| Check | Description |
|----|----|
| ▢ | The software was built successfully. |
| ▢ | The software can be started locally and simple operations in the area of the change are possible without complications. |
| ▢ | No exceptions were detected during the execution of the code (see Exception Information of the debugger). |
| ▢ | All automated tests can be executed successfully. |
| ▢ | There are no ignored tests. |
| ▢ | If tests were deleted, this was done justifiably or they were replaced by others. |
| ▢ | There are no warnings in the local development environment. |
| ▢ | There is no code that suppresses warnings in the code analysis tools. |
| ▢ | The code satisfies the rules from the Coding Guidelines. |
| ▢ | The tests satisfy the rules from the Testing Guidelines. |

##### Daily Work

This part of the documentation is reserved for all topics regarding the organization of the daily work of the team.

> This area would be separately handled for each and every team. Only one example follows, to keep the overall documentation short.

###### Team Charter

The team charter is a set of rules created by each team itself to define how it wants to work together. It should only contain things that all members can agree on. Examples:

- We are punctual.
- Problems are resolved promptly and factually.
- Documentation and testing are as important as source code.
- We maintain a positive feedback culture.
- Cell phones may not be used during an appointment.

###### Definition of Ready

With the Definition of Ready, the team determines which prerequisites must be met before the actual development can start. The DoR was created by the team and each team member agreed on it.

- The requirements are described as user stories and placed in the backlog.
- The user story has been assigned a business value.
- The user story is understood by all team members.
- Testable acceptance criteria are available.
- External dependencies have been named.
- The user story has been estimated in story points.

###### Definition of Done

With the Definition of Done, the team determines when it is finally finished with the work on a feature. The DoD was created by the team and each team member agreed on it.

- A code review was performed by a developer who was not involved in the implementation.
- All acceptance criteria have been implemented.
- Test coverage is at least 75%.
- All tests are successful.
- The code has been transferred to the Main Branch.
- There was a formal review by the product owner.

###### Sprint Reviews

> Results or resources from and for the sprint reviews can be stored in this area. In this way, the information is not lost and can contribute to continuous improvement.

###### Vacation Planning

If there is no better solution, this area of the documentation can be used to track the availability of team members and plan vacations. This allows more effective sprint planning.

### Heldenhelfer

| Term | Definition |
|----|----|
| BE | Backend |
| Club | Verein |
| Club Admin | Verein Admin, Actor (see Actors) |
| Club forum | Vereinsforum (Maßnahme) |
| Club Member | Verein Mitglied, Actor (see Actors) |
| CRUD | Create, Read, Update, Delete |
| Digital Office | Digitales Büro (Maßnahme) |
| Event Streaming | Ubiquitous language for the event streaming platform (Kafka) |
| EVS | Elastic Volume Service |
| FE | Frontend |
| HELD | Heldenhelfer Application |
| HELD Admin | HELD Admin, Actor (see Actors) |
| HELD Member | HELD Mitglied, Actor (see Actors) |
| IAM | Identity and Access Management |
| OBS | Object Storage Service |
| OIDC | Open ID Connect |
| POD | Smallest deployable unit in kubernetes |
| PO | Product Owner |
| PM | Product Manager |
| SCH | Smart City Hub |
| SSO | Single Sign On |
| UI | User Interface |
| Unknown | Unbekannt, Actor (see Actors) |
| UX | User Experience |

### HtmlSanityCheck

In the case of our small example, the terms given here should be good friends to most developers.

| Term | Definition |
|----|----|
| Link | A reference within an →HTMLPage. Points to →LinkTarget |
| Cross Reference | Link from one part of a document to another part within the same document. |
| External Hyperlink | Link to another HTML-page or to a resource within another domain or site. |
| Run Result | Combined checking results for multiple pages (→HTMLPages) |
| SinglePageResults | Combined results of all `Checker` instances for a single HTML page. |

### MaMa-CRM

| Term | Definition |
|----|----|
| Activity  | Process step of campaign. For MaMa-CRM: either inbound, outbound or internal. |
| Activity, internal | Scheduled data maintenance activities, i.e. removing some data 90 days after its last usage. In Germany, data security law requires some kinds of data to be deleted after certain intervals. |
| Activity, inbound | Read data (i.e. files) delivered by either a -\>partner or -\>mandator. |
| Activity, outbound | Send data to either a partner or mandator. |
| Branch office | Business organization directly associated with mandator, serves a subset of one mandators’ consumers. |
| Campaign | Coordinated set of activities, initiated by a -\>mandator towards a potentially large number of -\>clients. MaMa-CRM campaigns usually aim at acquiring certain kinds of data, like passport photographs, social security numbers, signatures etc. |
| CID | Common Insurance ID, 10-digit number to uniqely identify an health insured person in Germany. Created by a central agency. |
| Client | aka: Consumer. Single person or company with a business relationship to mandator. The end user of the services or products provided by the mandator. |
| CSV  | Comma Separated Value |
| End user | Synonym for consumer. |
| InDAC | Contractee of MaMa-CRM, the data-center that initiated and payed for its development. Provides CRM campaign services for several mandators. |
| Instance | MaMa-CRM is a family of systems, where a single instance is configured and operated for exactly one mandator and one or more campaigns. |
| Mandator | Organization responsible for a campaign. Conducts business in a mass-market domain like insurance, telecommunication, retail or energy. |
| Partner | *Category* name for service providers: Organization or enterprise providing services for MaMa, like printing, scanning, phone and call-center, mail delivery, and so forth. |
| PCIDSS | Payment Card Industry Data Security Standard, a collection of proprietary standards for secure handling and managemant of credit card related data. |
| RSN | Request sequence number, 0-padded 8-digit string containing the sequence number of CID requests.  |

### NFDI4Earth

The PDF has no glossary; the consortium keeps one in its online architecture documentation. Its entries are reproduced here, marked ●, together with the abbreviations used across these chapters.

| Term | Explanation |
|----|----|
| API | Application Programming Interface ● |
| CES | Customer Effort Score ● |
| CRUD | Basic operations on a digital artefact are create, read, update, and delete ● |
| CSAT | Customer Satisfaction Score ● |
| DFG | Deutsche Forschungsgemeinschaft — the German Research Foundation, which funds NFDI4Earth (project no. 460036893) |
| DOI | A persistent identifier that uniquely identifies objects and aims to be resolvable to access information ● |
| EOSC | European Open Science Cloud |
| ESS | Earth System Sciences |
| FAIR | Findable, Accessible, Interoperable, Reusable — the principles for research data |
| FOSS | Free and Open Source Software |
| Knowledge Hub | The backend service holding all NFDI4Earth metadata as RDF, reachable over a SPARQL API ● |
| Literate programming | A programming approach where code logic is explained in natural language like English, interspersed with code snippets and macros ● |
| Living Handbook | The edited, interlinked collection of web articles about NFDI4Earth, its services and ESS research data ● |
| LHB | Living Handbook |
| LMS | Learning Management System |
| NFDI | Nationale Forschungsdateninfrastruktur — the German National Research Data Infrastructure |
| NPS | Net Promoter Score ● |
| OER | Open Educational Resource |
| PID | Persistent Identifier |
| RDA | Research Data Alliance |
| RDF | Resource Description Framework — the encoding format for all Knowledge Hub metadata |
| RDM | Research Data Management |
| Research products | Broad category encompassing datasets, services, tools, vocabularies, reports, scientific papers, peer reviews, and other scientific outputs ● |
| SOP | Standard Operating Procedure |
| SPARQL | The query language and protocol of the Knowledge Hub’s API |
| USN | User Support Network |

● from the consortium’s own glossary. The Knowledge Hub and Living Handbook entries are listed there without a definition; the wording above is taken from section 4 of this documentation.

### status.arc42.org

The glossary table was still empty placeholders in the original documentation. The terms below are the ones actually used and defined across the docs and ADRs.

| Term | Definition |
|----|----|
| Vantage point | The network location a probe request originates from. status.arc42.org currently has a single vantage point (one GitHub-hosted runner region); a second could be added without a schema change. |
| Honesty chain | The three-layer design that prevents an outage from failing silently: a static error panel when the backend is unreachable, a `stale` status when probe data stops advancing, and a Slack alert when a check fails. |
| Probe run | One execution of the availability prober, covering all monitored sites. Recorded as a single `probe_run` heartbeat row regardless of outcome — the signal the freshness check reads. |
| Status bucket | A per-site, per-day rollup of downtime minutes and outage count, upserted on every probe run. What the 30-day history bars render from, so rendering never scans the raw event log. |
| Status snapshot | A recorded state transition for one site (e.g. `up` → `down`), written only when the state actually changes. |
| Confirmed outage | A site is only marked `down` after 2 of 3 probe attempts, five seconds apart, fail — preventing a single dropped packet from being recorded as an incident. |
| Plausible.io | Commercial, cookie-free web analytics service used to collect visitor and pageview counts, chosen for its EU hosting and GDPR/CCPA/PECR compliance. |
| Turso | A cloud-hosted, distributed SQLite database (libSQL), used to persist availability data, rate-limit timestamps, and startup metadata. |
| Atlas | A declarative database schema management tool; the desired Turso schema is described in HCL and kept in sync with the Go code manually. |
| cron-job.org | The external cron service that triggers availability probing every 15 minutes via `POST /api/probe`, chosen over GitHub Actions cron for independence from the systems it monitors. |

### Traffic Pursuit Unit

| Abbreviation | Explanation                               |
|--------------|-------------------------------------------|
| DVR          | Digital Video Recorder                    |
| MU           | Measuring Unit                            |
| PCB          | Printed Circuit Board                     |
| TPU          | Traffic Pursuit Unit (= our HW/SW system) |

### UBA-SNS (Semantic Network Service)

| Term | Definition |
|----|----|
| AutoClassify | SNS service for automatic keyword assignment of documents |
| Environmental Chronicle | Compilation of current and historical events significant for the environment |
| Linked (Open) Data | Approach to making data freely available and automatically processable in a machine-readable format |
| iQvoc | Open Source Vocabulary System for the Semantic Web |
| SimilarTerms | SNS service for returning similar terms for a search term |
| SKOS | Simple Knowledge Organization System |
| SNS | Semantic Network Service (German: Semantischer Netzwerkservice) |
| UMTHES (environmental thesaurus) | Environmental terminology made up of interlinked technical-language and everyday-language terms |

### WirSchiffenDas

The original documentation covers sections 1 to 11 and has no glossary.
