# 10. Quality Requirements: real examples

> Source: the arc42 documentation (docs.arc42.org, section 10 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

Section 10 of 12 real systems, as their teams wrote it. They are whole sections, not model answers. The diagrams are part of the examples, so open them.

### biking2

#### Quality Tree

![Quality tree](images/quality-requirements/biking-10-quality-tree.png)

#### Evaluation Scenarios

**Testability / Coverage**

By using JaCoCo during development and the build process, ensure a code coverage of at least 95%.

**Testability / Independent from external services**

The architecture should be designed such that algorithms depending on external services can be tested without the external service being available — all external dependencies should be mockable.

Example: `FetchBikingPicturesJob` needs a resource containing an RSS feed. Retrieving the resource and parsing it are two separate tasks. Fetching the resource through a separate class, `DailyFratzeProvider`, makes testing the actual parsing independent from an HTTP connection, and thus relatively simple.

### docToolchain v4

The quality goals from the Introduction and Goals section drive every architecture decision in docToolchain v4. This section refines those goals into a structured quality tree and concrete, measurable scenarios that serve as acceptance criteria for the architecture.

Quality scenarios QS-1 through QS-8 were derived from v3 codebase analysis. Quality scenarios QS-9 through QS-19 were derived from the v4 architecture requirements.

#### Quality Requirements Overview

The quality tree organizes requirements by ISO 25010 categories. Each leaf maps to one or more quality scenarios below. Each leaf is annotated as either concretising one of the five Chapter 1.2 top quality goals (`[goal N]`) or as a `[derived]` quality requirement that elaborates beyond the top goals — this is correct arc42, not a defect.

![Quality tree mindmap: ISO 25010 categories with leaves annotated as goal 1-5 or derived](images/quality-requirements/doctoolchain-v4-quality-tree.png)

#### Quality Scenarios

The following scenarios are the **evaluation framework** for all architecture decisions (Section 09). Each ADR must state which quality scenarios it supports or compromises. Each scenario is written in the six-part quality-attribute-scenario form (Source, Stimulus, Artifact, Environment, Response, Response Measure) and annotated with the Chapter 1.2 top goal it concretises, or marked `derived`.

##### Carried forward from v3

| ID | Goal | Source | Stimulus | Artifact | Environment | Response | Response Measure |
|----|----|----|----|----|----|----|----|
| QS-1 | derived (extensibility) | Contributor | Wants to add a new export feature (e.g., export to Notion). | `scripts/` directory | Development | They create one Groovy script and register it; no build-system knowledge required. | No compilation step needed; the new task appears in `./dtcw tasks` output. |
| QS-2 | goal 3 (cross-platform) | User | Runs `./dtcw docker generateHTML` on a project previously built with `./dtcw local generateHTML`. | Generated HTML | Docker vs. local | Docker execution produces the same HTML output as local execution. | Output files byte-identical (excluding timestamps in HTML meta tags). |
| QS-3 | goal 5 (ease of adoption) | New developer | Clones a project containing `dtcw` and AsciiDoc sources and runs `./dtcw local generateHTML`. | `dtcw` + AsciiDoc sources | Fresh workstation | They get rendered documentation, including automatic Java and docToolchain installation. | Time from first command to viewing HTML under 5 minutes. |
| QS-4 | derived (reliability) | Author / CI | Triggers Confluence publishing twice for unchanged documentation. | Confluence pages | Network, Confluence reachable | The second run detects unchanged content (MD5 hash) and skips the update. | No new page versions created; attachments and labels preserved. |
| QS-5 | derived (headless CI) | CI/CD pipeline | Runs `./dtcw local generateHTML` in a container without a TTY. | `dtcw` wrapper | Headless CI (no TTY) | `dtcw` detects headless mode (`DTC_HEADLESS=true`) and suppresses prompts; build completes unattended. | Exit code 0 on success, non-zero on failure; no process hangs awaiting input. |
| QS-6 | goal 5 (ease of adoption) | User | Runs `./dtcw local generateHTML` on a machine without a JDK. | `dtcw` wrapper | Workstation without JDK | `dtcw` detects the missing JDK, downloads and installs it locally, then proceeds. | No manual Java install; installed JDK reused on later runs. |
| QS-7 | derived (stable test suite) | Developer / CI | Executes the test suite. | Spock / BATS test suites | Local or CI | All tests pass; environment-dependent tests skip gracefully. | Zero test failures; execution under 15 seconds. |
| QS-8 | goal 2 (performance) | User | Runs `./dtcw local generateHTML` on ~50 AsciiDoc pages with PlantUML diagrams. | Document generation pipeline | Local, docToolchain installed | HTML output is generated. | Generation completes in under 20 seconds. |

##### New for v4

| ID | Goal | Source | Stimulus | Artifact | Environment | Response | Response Measure |
|----|----|----|----|----|----|----|----|
| QS-9 | goal 2 (performance) | User | Runs `./dtcw local generateHTML` a second time (docToolchain already installed). | `dtcw` + Groovy scripts | Local, warm install | Task starts immediately, with no build-framework init, dependency resolution, daemon negotiation, or build-graph computation. | Startup under 3 seconds; end-to-end for 50 pages under 10 seconds. |
| QS-10 | goal 3 (cross-platform) | User | Runs `./dtcw local generateSite` on Apple Silicon (M1/M2/M3/M4). | Custom site generator (`MicrositeBaker`) | macOS ARM64 | Site generation completes without errors or platform-specific workarounds. | No JNI/native-library issues; same output as on x86_64. |
| QS-11 | derived (script-first) | Contributor | Wants to fix a bug in the Confluence publishing logic. | Groovy scripts | Development | They edit a Groovy script directly and re-run; no compilation, no JAR rebuild. | Change-to-test cycle under 5 seconds; no `./gradlew core:jar` step. |
| QS-12 | derived (LLM friendliness) | LLM agent (via daCLI) | Needs to read, navigate, and modify generated documentation. | daCLI MCP server (10 tools) | MCP over stdio | daCLI provides structured access; docs follow Semantic Anchor conventions. | Any section located with at most 3 tool calls; token usage under 10% of full-file reading. |
| QS-13 | derived (modern UI) | Reader | Opens a docToolchain-generated microsite in a browser. | Generated microsite | Modern browser | The site shows responsive layout, dark mode, fast full-text search, and clear navigation. | Visual quality comparable to Starlight/Nextra/Diataxis; page load under 1 second. |
| QS-14 | derived (v3 compatibility) | Upgrading user | Moves from v3 to v4 without changing `docToolchainConfig.groovy`. | `docToolchainConfig.groovy` | Existing v3 project | v4 `dtcw` reads the existing config and runs all previously configured tasks. | Zero config changes for basic usage; deprecated features warn but do not fail. |
| QS-15 | derived (LLM-managed config) | User via LLM | Asks an LLM to configure Confluence publishing. | `docToolchainConfig.groovy` | LLM editing session | The LLM adds only the necessary deviating settings; the config stays minimal. | Config contains only explicit deviations from defaults; LLM reads, explains, and edits it correctly without hallucinating defaults. |
| QS-16 | goal 1 (no implicit cloud processing) | User | Runs `./dtcw generateHTML` with diagrams while `diagramServer` is set to `https://kroki.io/`. | Diagram rendering (asciidoctor-diagram) | External service configured | docToolchain prints a clear warning (“Diagramm-Quelltexte werden an kroki.io gesendet. Für lokale Verarbeitung setze `diagramServer = 'docker'`.”) requiring informed consent. | Zero external API calls unless an external `diagramServer` URL is explicitly set; default is `docker` (local); external URLs warn on every run. |
| QS-17 | goal 4 (actionable error guidance) | User | Hits a fixable failure (locked file, missing config, wrong credentials, unreachable API, missing tool). | `DtcException` + top-level handler | Any environment | docToolchain prints what to do next — which file to close, which config to set, which command to run — not a diagnosis. | Every user-recoverable error carries a remediation step; zero stack traces except for bugs (exit code 99). |
| QS-18 | derived (minimal repo footprint) | User | Adds docToolchain to an existing project repository. | Project repository | Any | Only `dtcw` and `docToolchainConfig.groovy` are committed; JARs, scripts, templates, and the Java runtime install under `$HOME/.doctoolchain/`. | Exactly 2 files added (plus optional `dtcw.ps1`/`dtcw.bat`); `build/` git-ignored; no Gradle wrapper, no `build.gradle`. |
| QS-19 | derived (clean uninstallation) | User | Decides to remove docToolchain from their system. | `$HOME/.doctoolchain/` installation | Any | Deleting `$HOME/.doctoolchain/` removes binaries, JARs, Java runtime, and caches; no shell profiles or services were touched. | Zero side effects after `rm -rf $HOME/.doctoolchain/`; no orphaned PATH entries, env vars, or modified shell configs. |

### M&M Data Migration

Not elaborated in the original. The section exists there under the heading *Quality scenarios* and is marked “omitted in this example”.

The two quality goals that actually drove this architecture are stated in section 1.2: migrate ~20 million person and account records within 24 hours, and do it in an audit-proof and legally sound way. Almost every decision in section 9 traces back to one of those two.

### FotoMaX

*In the original this chapter comes second, directly after the introduction. The author explains why in About this document.*

This chapter prioritizes the quality attributes of the software based on ISO 25010 and explains the associated decisions.

#### Prioritization

The prioritization of the quality attributes of the system was carried out with the involvement of the stakeholders. It was initially executed for the sales unit then modified later to incorporate the portal:

| Priority | Attribute | Explanation |
|----|----|----|
| 1 | Functionality | The functional correctness and completeness of the software has top priority, as no logical errors may occur during operation and all workflows or processes must be implemented in a way that leads to a successful order. |
| 2 | Usability | The software must be easy to use by people with different levels of technical knowledge and be perceived as appealing. It must be possible to place an order as quickly and conveniently as possible to attract walk-in customers. |
| 2 | Security | The sales units are located in a public space and offer various possibilities for data transmission. |
| 3 | Maintainability | The software system is comparatively extensive and must be able to be redesigned for different partners, so it should be modular and easily testable for different configurations. |
| 3 | Availability | If the service is not available, it does not generate any revenue. Therefore, it must always be possible to place orders locally on sales units. The actual transfer of orders to the central services can take place with a certain delay. |
| 3 | Efficiency | The expected load on the units is comparatively low, since they can only be used by one person at the same time. When implementing the system, consideration must be given to the manufacturing and hardware costs. |
| 3 | Compatibility | The software is primarily used for ordering photo products, so there should be compatibility with common image formats. It should also be possible to retrieve data from common capture devices without much effort. |
| 4 | Portability | The runtime environment, including both hardware and software, rarely changes and thus the system does not need to be portable at all. |

Legend:

| Priority | Meaning | Compromises |
|----|----|----|
| 1 | Very important | Compromises are only possible in absolute exceptional cases. |
| 2 | Important | Compromises are only allowed if features with higher priority are strengthened. |
| 3 | Significant | Compromises are possible, as long as the core requirements are not disturbed. |
| 4 | Negligible | The characteristic is only to be considered to a minor extent. |

#### Quality Scenarios

The following scenarios specify how exactly the software system should behave in certain situations and what compromises may be possible.

![Quality tree: functional suitability, usability, security, maintainability, reliability, performance efficiency, compatibility and portability, refined into sub-attributes that point to scenarios S1 to S10; portability has no requirements](images/quality-requirements/fotomax-qualitytree.png)

| \# | Attribute | Description |
|----|----|----|
| S1 | Functional Correctness | When a customer places an order, the system must round the final amount in a commercially correct manner. |
| S2 | Functional Appropriateness | When a standard photo is ordered, it is subjected to compression. Compression artifacts must not be visible to the naked eye in the printed version of the photo. |
| S3 | Learnability | A user who has not seen the software before must be able to order four different photo products within five minutes. |
| S4 | Authenticity | When persons identify themselves as service technicians, all changes to the system must be automatically and immediately logged in an unalterable way. |
| S5 | Integrity | If the software is started and an unknown file has been placed in the configuration directory, then the start must be aborted with an error message. |
| S6 | Analyzability | New developers must be able to make value-adding changes to the software within one week. |
| S7 | Error Tolerance | If the user enters invalid characters in an order, the error is highlighted to the user at the location of the error and the further order processing is blocked. |
| S8 | Recoverability | If the device is restarted after an error, a sanity check runs and an error report is provided for further analysis, logging all errors that occurred. |
| S9 | Capacity & Time Behavior | If a customer orders 1000 different images with a total size of one gigabyte, he must receive an order confirmation within five minutes. |
| S10 | Interoperability | If a service technician connects a new printer, it must be operational within ten minutes without installing special drivers. |

### Heldenhelfer

![Categories of Quality Requirements](images/quality-requirements/heldenhelfer-01_2_iso-25010-topics-EN.drawio.png)

| Characteristic | Scenario | Prio |
|----|----|----|
| Security | A member is not able to see the email addresses of other members that are not in the same club. | 1 |
| Security | A member of a club tries to access private information of another club of which he is not a member and fails to do so. | 1 |
| Usability | Users with disabilities can use all the functions of the HELD portal. | 1 |
| Usability | The HELD applications gives clear feedback within error messages and helps the user to solve them. | 1 |
| Compatibility | A member wants use the Hero portal and is able to do so with an ordinary device. | 1 |
| Compatibility | A member wants to us the Hero portal and is able to do so with a common browser. | 1 |
| Security | A member of the HELD applications leaves a public computer without a log out and the system are able to invalidate the log in automatically. | 1 |
| Security | If a user attempts to access a non-authorized web page by navigating directly to it without logging into the system, access is denied and the attempt is logged. | 1 |
| Usability | For the user its clear if the created “content” (e.g club, forum, post) is public or not. | 1 |
| Performance | A member looks at the upcoming club dates under normal workload and always has the feeling of working with a high-performance application. | 1 |
| Performance | The *Digital Office* will grow to 1000 users in the next 5 years and the system will remain just as accessible, available and efficient. | 1 |
| Reliability | The HELD application should be available 99% of the time within a year. | 1 |
| Functional Suitability | The administration uses the club data created by inexperienced users and does not have to validate or cleanse it again. | 1 |
| Usability | An experienced member works with the Hero Portal and is not hindered by the help functions offered. | 2 |
| Usability | If a function needs longer than 1 sec, a loading information is displayed (e.g. an animated circle / skeletons). | 2 |
| Usability | The HELD application supports the user input through validation and error prevention mechanisms. | 2 |
| Usability | Users can carry out all activities for which they are authorized without having to re-authenticate or re-log-in. | 2 |
| Usability | An administrator wants to change the authorization of a member and must make this change in only one place in the system. | 2 |
| Performance | The *Digital Office* will grow to 10.000 users in the next 10 years and the system will remain just as accessible, available and efficient. | 2 |
| Performance | The HELD application and its modules (except *Digital Office*) will grow up to 100.000 users in the next 10 years and the system will remain just as accessible, available and efficient. | 2 |
| Performance | An unknown user changes the sorting or filtering of the list of all clubs and receives an up-to-date table within a second. | 2 |
| Maintainability | A developer from outside the project receives the source code of the Hero Portal and is able to understand and, if necessary, adapt it within a week. | 2 |
| Maintainability | A part of the HELD application can be updated within 10 minutes without a user noticing anything when using the Hero Portal. | 2 |
| Functional Suitability | A club is processed and saved by two administrators at the same time. The system can handle this and displays a corresponding message to the administrators. | 2 |
| Transferability | An administrator with no experience in maintaining large applications can be trained to maintain the system and make basic settings within a week. | 2 |
| Reliability | During normal utilization, the database server fails and the Hero Portal continues to work without any loss of performance. | 3 |
| Reliability | An application or service becomes unusable due to an unforeseen event and can be restored within 15 minutes. | 3 |
| Maintainability | Knowledgeable people can understand the Hero Portal interfaces without documentation. | 3 |
| Maintainability | The HELD application has a problem and the operation team is able to locate the error within 15 min after the problem was reported. | 3 |
| Usability | An administrator creates a new club in the Hero Portal and goes through no more than 2 screens to do so. | 3 |
| Usability | The HELD application is available in German and English. | 3 |
| Usability | A new member uses the Hero Portal and is accompanied by help texts to understand the processes and options in the program. | 3 |
| Usability | Users are forwarded to third-party systems as rarely as possible. | 3 |
| Transferability | A developer ports the system for a new language and does not need more than 1 person-day, provided that the corresponding text files and properties have already been translated. | 3 |
| Compatibility | The hero application can be used with all functionalities on any screen size. | 3 |

### HtmlSanityCheck

Remark: For our small example, such a quality tree is overly extensive… whereas in real-live systems we’ve seen quality trees with more than 100 scenarios. Therefore, we stick to (repeating) a few scenarios here.

#### Quality Scenarios

| Attribute | Description  |
|----|:---|
| Correctness | Every broken internal link will be found. |
| Correctness | Every missing (local) image will be found. |
| Correctness | Correctness of all checks is ensured by automated positive and negative tests.  |
| Completeness  | The results-report must contain *all* results (aka findings) |
| Flexibility | HtmlSC shall be extensible with new checking algorithms and new usage scenarios (i.e. from different build systems) |
| Safety | HtmlSC leaves its source files completely intact: Content of files to be checked will *never* be modified. |
| Performence | HtmlSC performs all checks on a 100kByte HTML file in less than 10 seconds. |

### MaMa-CRM

#### Flexibility Scenarios

| ID | Scenario  |
|----|----|
| F1 | New CSV import format shall be configurable at CCT within 2 hours. |
| F2 | New fix-field import format shall be configurable at CCT within 2 hours. |
| F3 | New XML based import format shall be configurable at CCT within 2 hours. |
| F4 | New CSV export format shall be configurable at CCT within 2 hours. |
| F5 | New fix-field export format shall be configurable at CCT within 2 hours. |
| F6 | New XML based export format shall be configurable at CCT within 2 hours. |

**CCT**: Campaign configuration time

In all cases we require both a documentation of the desired format, plus a minimum of 10 different test data records.

#### Runtime Performance Scenarios

| ID | Scenario  |
|----|----|
| P1 | Import and fully process 250.000 scanned documents (including images) within 24hrs. That’s an average processing rate of approximately 3 complete documents per second. Import format will be a combination of csv file plus images as single files. |
| P2 | Import and fully process 100.000 records of csv file within 30 minutes |

#### Security Scenarios

| ID | Scenario  |
|----|----|
| S1 | Client and campaign data from one mandator shall never be accessible for another mandator. |
| S2 | MaMa is required to preserve all incoming data from mandators and partners for the appropriate timeframe (usually 90-180 days after the end of a campaign). Such archived data (e.g. files or messages) needs to be made completely accessible for an auditor or inspection within 90 minutes at most. |
| S3 | In case campaigns involve financial data of clients (e.g. credit card, bank account or similar information), these have to be processed and managed compliant to PCIDSS regulations. |

### NFDI4Earth

Not documented as a section of its own — no quality tree, no scenarios, in either the PDF or the consortium’s online version. The three quality goals NFDI4Earth commits to are stated in section 1, taken from ISO 25010:2011: **functional suitability**, **maintainability** and **usability**.

The original notes that the architecture is evolving and that the *prioritization* of these goals is meant to be re-evaluated regularly, which is why they are kept as goals rather than pinned down as measurable scenarios.

### status.arc42.org

The Quality Tree and Quality Scenarios subsections were still an empty template in the original documentation. The quality goals themselves are recorded in section 1 — accuracy, understandability, environmental friendliness, reliability, availability, and privacy compliance — each already stated as a scenario with a concrete threshold (99.9% uptime, 2-of-3 outage confirmation, 90% user understanding, and so on) rather than gathered separately here.

### Traffic Pursuit Unit

#### 10.1 Quality Tree

Note: the (1), (2), (3) in the following table repeat the top level quality requirements from chapter 1.2.

| Quality Category | Quality | Description | Scenario |
|----|----|----|----|
| Usability | Ease of Use (3) | Ease of use by the policeman, especially in the use case of pursuing another car |   |
| Usability | Ease of Learning | The standard functions should be as easy and intuitive to use as possible without the need for lengthy prior instruction | SC1 |
| Performance | Accuracy (1) | Measurements and calculations shall be correct and precise within the specified deviation range |   |
| Performance | Comprehensiveness | The algorithms used must be as legally watertight as possible and comprehensible |   |
| Performance | Precision & Accuracy | If possible, the video insertions should be made with the granularity of a video frame |   |
| Performance | Robustness (2) | The system shall work reliable under all specified environment and operating conditions |   |
| Operational & Environmental | Temperature Range | The temperature range in which the correct functioning of the device is ensured should range from -25 degrees to +85 degrees | SC3 |
| Maintainability & Support | Maintenance & Repair | It should be possible to replace components outside the measurement box without affecting the correct measurement inside the measurement box |   |
| Security | Integrity | Verifiability of the authenticity of the video files shall be ensured with a verification code |   |
| Cultural and Regional | Multilanguage | The texts of the user interface should be able to be converted by a translation file into different languages with ASCII character set | SC4 |
| Cultural and Regional | Local Time Adaptability | The time difference to Greenwich must be adjustable with a granularity of 1 minute |   |
| Cultural and Regional | Local Legal Rules Adaptability | The measurement procedure shall be adaptable to regional legislation |   |
| Legal | Legal Compliance | Correct implementation and application of all legal requirements in the evaluation for the different types of pursuits | SC2 |

#### 10.2 Quality Scenarios

| Id | Scenario |
|----|----|
| SC1 | A user who does not know the system can operate it after 10 minutes of instruction. |
| SC2 | When playing a video frame by frame afterwards, each frame contains exactly the expected information. |
| SC3 | Even under maximum and minimum temperature (e.g. in a climatic chamber), the device always outputs the same speed at constant pulse frequency. |
| SC4 | With appropriate translation files replacing the default language (English), all displayed and printed texts now appear in this language. |

### UBA-SNS (Semantic Network Service)

See the quality goals in Section 1.2 (Introduction and Goals).

### WirSchiffenDas

![Quality tree: Performance Efficiency, Reliability and Maintainability refined into the quality goals of the PoC](images/quality-requirements/wirschiffendas-quality-tree.png)

| ID | Stimulus | System response | Measure |
|----|----|----|----|
| QS-1 | UI starts analysis | `runId` returned, algorithms run in the background | response time \< 500 ms |
| QS-2 | Drivetrain is `down` | Fluids CB opens and publishes `failed` for Drivetrain; Mechanical continues; EMS `failed` | ≤ 5 s until status, no blocking |
| QS-3 | Retry Drivetrain after `up` | Only Drivetrain and EMS run again, the other results remain | projection resets exactly 2 clusters |
| QS-4 | Kafka unreachable at start | Services do not start (`depends_on`), no inconsistent state | known limitation |
