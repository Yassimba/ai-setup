# 2. Architecture Constraints: real examples

> Source: the arc42 documentation (docs.arc42.org, section 2 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

Section 2 of 12 real systems, as their teams wrote it. They are whole sections, not model answers. The diagrams are part of the examples, so open them.

### biking2

The few constraints on this project are reflected in the final solution. This section shows them and, if applicable, their motivation.

#### Technical Constraints

| ID | Constraint | Background and / or motivation |
|----|----|----|
|   | **Software and programming constraints** |   |
| TC1 | Implementation in Java | The application should be part of a Java 8 and Spring Boot show case. The interface (i.e. the API) should be language and framework agnostic, however. It should be possible that clients can be implemented using various frameworks and languages. |
| TC2 | Third party software must be available under a compatible open source license and installable via a package manager | The interested developer or architect should be able to check out the sources, compile and run the application without problems compiling or installing dependencies. All external dependencies should be available via the package manager of the operating system or at least through an installer. |
|   | **Operating system constraints** |   |
| TC3 | OS independent development | The application should be compilable on all 3 major operating systems (Mac OS X, Linux and Windows). |
| TC4 | Deployable to a Linux server | The application should be deployable through standard means on a Linux based server. |
|   | **Hardware constraints** |   |
| TC5 | Memory friendly | Memory can be limited (due to availability on a shared host or deployment to a cloud based host). If deployed to a cloud based solution, every megabyte of memory costs. |

#### Organizational Constraints

| ID | Constraint | Background and / or motivation |
|----|----|----|
| OC1 | Team | Michael Simons |
| OC2 | Time schedule | Start in early 2014 with Spring Boot beta based prototypes running on Java 8 early access builds, first “release” version March 2014 together with the initial release of Java 8. Upgrade to a final Spring Boot release when available. |
| OC3 | IDE independent project setup | No need to continue the editor and IDE wars. The project must be compilable on the command line via standard build tools. Due to *OC2* there was, at the time, only one IDE supporting Java 8 features out of the box: *NetBeans 8* beta and release candidates. |
| OC4 | Configuration and version control / management | Private git repository with a complete commit history and a public master branch pushed to GitHub and linked to a project blog. |
| OC5 | Testing | Use JUnit to prove functional correctness and integration tests, and JaCoCo to ensure a high test coverage (at least 90%). |
| OC6 | Published under an Open Source license | The source, including documentation, should be published as Open Source under the Apache 2 License. |

#### Conventions

| ID | Convention | Background and / or motivation |
|----|----|----|
| C1 | Architecture documentation | Structure based on the English arc42 template, version 6.5. |
| C2 | Coding conventions | The project uses the Code Conventions for the Java Programming Language. The conventions are enforced through Checkstyle. |
| C3 | Language | English. The project and the corresponding blog target an international audience, so English is used throughout the whole project. |
| C4 | Naming conventions | A number of naming conventions are checked and enforced with jQAssistant. |

### docToolchain v4

#### Technical Constraints

| Constraint | Explanation |
|----|----|
| Groovy (JVM) | Primary implementation language (ADR-1). All scripts, the site generator, and integration logic are written in Groovy. This requires a JVM runtime — currently Java 17, but v4 should support Java 21+. |
| No build framework | Gradle is removed (ADR-3). No build system sits between `dtcw` and the Groovy scripts. This means dependency management, classpath construction, and task invocation are handled by `dtcw` and the scripts themselves. |
| AsciiDoc format | All documentation sources must be in AsciiDoc. This is a fundamental design decision. Markdown sources can be converted as a preprocessing step. |
| PlantUML + Graphviz | Diagram rendering requires PlantUML (via `asciidoctor-diagram` gem) and optionally Graphviz. Installed alongside AsciiDoctor as external tools (ADR-6). |
| Cross-platform including Apple Silicon | Must run on Linux, macOS (x86_64 and ARM64/Apple Silicon), and Windows. No native/JNI dependencies that break on ARM64 (this is why jBake/OrientDB is replaced — ADR-4). |
| Backward-compatible configuration | `docToolchainConfig.groovy` from v3 projects must work in v4 without changes (QS-14). `Config.groovy` is the template, `docToolchainConfig.groovy` is the user’s config — this is not a dual-config problem; it only appears that way because docToolchain is installed as a tool inside its own repo. |

#### Organizational Constraints

| Constraint | Explanation |
|----|----|
| MIT License | Open-source license. All dependencies must be compatible. No proprietary libraries in the core distribution. |
| Community-driven development | Contributions come from volunteers. The architecture must be approachable — script-first, no compilation step, fast feedback loop. |
| GitHub as development platform | Source code, issues, pull requests, CI/CD, and releases hosted on GitHub. CI/CD uses GitHub Actions. |
| Docs-as-code philosophy | Documentation is treated as source code: version-controlled, peer-reviewed, built automatically. |
| Ecosystem coherence | docToolchain is part of an ecosystem: daCLI (MCP server), Bausteinsicht (architecture-as-code), LLM-Prompts (interaction patterns). Architectural decisions must consider cross-project impact. |

#### Conventions

| Convention | Explanation |
|----|----|
| Architecture Decision Records | Significant decisions are documented as ADRs with Pugh Matrix evaluation against quality goals. |
| Groovy as scripting language | ADR-1. Exception: Visual Basic for Windows COM automation. |
| Semantic Versioning | v3 is current production. v4 is the next major version with breaking changes (Gradle removal). |
| Groovy SimpleTemplate | Template engine for microsite generation (ADR-4). Existing templates from v3 are reused. |
| Semantic Anchors and Contracts | Anchors are precise reference terms (“arc42”, “SOLID”, “Docs-as-Code”) that activate rich knowledge in LLMs. Contracts (in `CLAUDE.md`) bundle anchors into reusable working agreements for consistent LLM collaboration. |
| Scripts as primary code artifacts | No compiled modules. Groovy scripts are executed directly. Change-to-test cycle under 5 seconds (QS-11). |

### M&M Data Migration

#### 2.1 Technical Constraints

| Constraint | Explanation |
|----|----|
| Hardware infrastructure | IBM mainframe as the platform of the legacy system, a Sun Solaris cluster for the target system. |
| Software infrastructure | Sun Solaris as the operating system of the target environment · Oracle as the new database · a J2EE-compatible application server as a possible runtime environment |
| Source data in EBCDIC | Source data arrives EBCDIC-encoded on four separate tapes. Fies und Teuer AG cannot pre-sort it. |
| System operation | Batch |
| Graphical user interface | None. Operation can be done from the console. |
| Libraries, frameworks and components | Free choice |
| Programming languages | Java, because of the existing know-how in the development team. |
| Reference architectures | None available |
| Analysis and design methods | Object-oriented approach |
| Data structures | The object model of the target environment is known (it is part of another project). |
| Programming interfaces | Data is delivered by the (existing) host system. |
| Coding guidelines | None |
| Technical communication | With the host via ftp or sftp |

#### 2.2 Organizational Constraints

- Fies und Teuer AG is known to be a legally meticulous client. Its management understands nothing whatsoever about IT.
- The tangled ownership structure of Fies und Teuer AG suggests that decision paths will be complicated.
- Fies und Teuer AG has signed long-term supply contracts with various IT service providers, which methodically prevent any free, market-driven selection of the external staff that might be needed.
- A highly effective external quality assurance function demands extensive documentation — and even checks it for factual correctness, which is rather unusual in the IT industry.

#### 2.3 Conventions

CM Synergy for version control, and compliance with the Sun Java coding guidelines.

### FotoMaX

#### Organizational Constraints

The company basically has two main products that are customized depending on the business partner in terms of features, workflows and graphical assets.

|   |   |
|  |  |
|----|----|
| **Start of development** | *Wizard:* 07.2010 *Portal:* 03.2018 |
| **Team Wizard** | Five members, responsible for the implementation, adaptation and customizing of the software for the end-customer approach on the sales units. |
| **Team Connect** | Four members, responsible for processing, forwarding and accounting of orders. |
| **Team Portal** | Eight members, responsible for the portal solution where customers can view their orders and partners can view their commissions. |
| **Team Data** | Two members, responsible for the analysis and preparation of the accruing data for partners and for product maintenance. |
| **Wizard Installations** | Approx. 250 in different versions |
| **Customers** | Approx. 60 different pitch providers, approx. five different print providers, approx. 12 000 registered end users *(December 2022)* |

#### Technical Constraints

- **Technologies Used:**
  - **Wizard:** .NET 4.8, C#, WPF
  - **Portal:** .NET 6, C#, Angular 11, NServiceBus for internal communication between services
- **Runtime Environment:**
  - **Wizard:** Windows 10, SQLite
  - **Portal:** Windows Server 2019, SQL Server 2019
- **Release Cycles:**
  - **Wizard:** About once every two to six months, depending on the partner, over the air.
  - **Portal:** Approx. every two weeks

**Note:** 40 Wizard instances from before 2015 do not have remote update capabilities, and must be updated by a service engineer until 2025. After that, the maintenance contracts expire, forcing the customer to upgrade to a remote-enabled version.

#### Conventions

- Code
  - The coding guidelines are located in Coding Guidelines.
- Test
  - The testing guidelines are located in Testing Guidelines.
- Review
  - The review guidelines are located in Review Guidelines.

### Heldenhelfer

#### Technical Constraints

The following table shows the technical constraints of the project.

| Constraint | Explanation |
|----|----|
| Python for backend services | Python is used in the SCH project as the language for the backend services. |
| Typescript for Web UIs | Typescript is used in the SCH project as the language for the web UIs. |
| PostgreSQL as a Relational Database | The PostgreSQL relational database system is used in the SCH project. Therefore a server and the know how exists. |
| Kafka | As a event streaming platform Kafka shall be used. It’s also in use on the SCH project. |
| FastAPI for backend services | Framework for REST API handling. FastAPI is used in the SCH project. |
| React or React based Framework | React is used in the SCH project and therefore there shall be used a React based framework for Web UIs. |
| Grafana, Prometheus, Loki | These tools are set for monitoring and logging |
| Kubernetes | Kubernetes shall be used as a deployment environment. |
| Open Telekom Cloud | The cloud provider shall be the Open Telekom Cloud because of data protection issues. |

#### Organizational constraints

The following table shows the organizational constraints of the project.

| Constraint | Explanation |
|----|----|
| Team size | 2 FE-developer, 1 BE-developer, 1 Full-Stack-developer, 1 Tester, 1 PO, 0.5 UI/UX designer, 0.5 Scrum Master |
| Open Source | Because it is a subsidized project, the HELD-Application must be Open Source. Therefore all used software frameworks and tools must also be Open Source. |
| Project Time | The implementation time for the project is a half year and the features to implement are a lot. For this reason, attention should be paid to faster function implementation rather than excessive attention to detail. |

### HtmlSanityCheck

HtmlSC shall be:

- platform-independent and should run on the major operating systems (Windows(TM), Linux, and Mac-OS(TM))

- implemented in Java or Groovy

- integrated with the Gradle build tool

- runnable from the command line

- have minimal runtime and installation dependencies (a Java(TM) runtime may be required to run HtmlSC)

- developed under a liberal open-source license. In addition, all required dependencies/libraries shall be compatible with a CreativeCommons license.

### MaMa-CRM

#### General Constraints

Setup Campaign without programming  
To setup a campaign, no *programming* shall be necessary. *Configuration* in various forms is allowed. 

Implementation based upon Java   
MaMa-CRM shall work on a recent Java runtime (\>1.6)

Use Oracle(tm) as database  
InDAC holding company has negotiated a favorable deal with Oracle Inc. considering license and maintenance fee, therefore Oracle-DB has to be used for data storage.

#### Software Infrastructure Constraints

- Linux operating system (preferably RedHat Enterprise Linux, as there exist *hardened* editions certified by several security organizations.
- Open source frameworks with liberal licenses are possible (esp.: GNU and FSF licenses not allowed)
- Code generation / MDSD preferred for development
- Use of (UML) modeling tool recommended
- InDAC prefers iterative development processes but does not impose them.
- Sound technical documentation: InDAC emphasizes long-lasting, robust and cost-effective software systems and therefore strongly requires maintainable, understandable and expressive technical documentation (part of which you are currently reading).

#### Operational constraints

- Every MaMa-CRM instance shall be operable in its own virtual machine
- MaMa shall run in batch/background mode to minimize operation overhead
- Complete configuration shall be possible from custom Eclipse plugin (alternatively: via browser)

### NFDI4Earth

The following requirements constrain the design and implementation decisions and processes for the NFDI4Earth Software Architecture:

| No. | Constraint | Type | Explanation |
|----|----|----|----|
| 1 | NFDI4Earth Proposal | organisational, strategic and technical | The proposal provides the context and aims of the NFDI4Earth software architecture. |
| 2 | NFDI integration and interoperability | technical, strategic | The NFDI4Earth software architecture must fit with relevant activities of the overall NFDI, e.g., with NFDI-wide basic service initiatives. |
| 3 | International integration and interoperability | technical, strategic | The NFDI4Earth software architecture will be embedded in international infrastructures. |
| 4 | Developer expertise, research interests, and availability | organisational, technical | The expertise, research interests, and availability of a distributed software developer team affect the software project management as well as the technology decisions. |
| 5 | Architecture team | organisational | Software decisions for NFDI4Earth services are made by the NFDI4Earth architecture team on suggestion and on agreement with the measure leads of the relevant service. |
| 6 | Developer team | organisational, conventions | NFDI4Earth cross-product implementations, guidance and conventions will be provided by the software developer team. |
| 7 | FAIR principles | technical | NFDI4Earth services should support the implementation of the FAIR principles. |
| 8 | Programming languages | technical | Services will be developed in an established programming language, e.g., JavaScript, Java, Python, C#, HTML, and follow the basic structures of a sustainable software project, e.g., testing, dependency management, documentation and internationalisation. |
| 9 | Free and Open Source Software | technical and strategic | NFDI4Earth services must be provided as Free and Open Source (FOSS) whenever possible. Used open-source solutions must be well established, documented and maintained, e.g., guaranteed by their long-term applicability. |
| 10 | Open standards / specifications | technical | NFDI4Earth services will reuse existing (preferably) or define open standards or specifications for all interfaces, when interfaces are relevant for the component. |
| 11 | Established software | technical | Chosen software products should represent established solutions, i.e., they should have been available for several years and be embedded in a software developer network or be used in at least one NFDI4Earth-comparable project. |
| 12 | Loosely coupled services | technical | NFDI4Earth services must be loosely coupled using well defined interfaces and separations of concern to allow replacing (partial) software solutions, e.g., due to agile adaptions to user needs, changing requirements, or newly developed NFDI-wide solutions. |
| 13 | Software repository | organisational | The source code of the NFDI4Earth services must be managed in a software repository that allows contributions from NFDI4Earth participants. |
| 14 | Hosting at TU Dresden | technical, organisational | The NFDI4Earth services are hosted at TU Dresden Enterprise cloud and maintained by following the respective guidelines / regulations. |
| 15 | Containerization | technical | NFDI4Earth services run in virtual containers, whenever possible. |

Constraints 2 and 7–11 are also the criteria against which every individual software decision is weighed.

### status.arc42.org

Not documented in the original. The closest thing to a constraint — no cookies, EU data-privacy compliance, minimal computing resources — is stated as a quality goal in section 1 rather than recorded here separately.

### Traffic Pursuit Unit

| Id | Description |
|----|----|
| C1 | The selection of hardware parts shall ensure that the production price will not exceed a given limit, so that a reasonable and attractive sales price can be achieved. |
| C2 | The cost of the development efforts shall not exceed a given limit. |

### UBA-SNS (Semantic Network Service)

#### Technical constraints

| Constraint | Description |
|----|----|
| Third-party software | Third-party software such as libraries and infrastructure components (e.g. database management systems) should be freely available and obtainable at no cost. |

#### Organizational constraints

| Constraint | Description |
|----|----|
| Version control | Source code is managed outside the German Environment Agency (Umweltbundesamt, UBA) infrastructure, in Git repositories on GitHub. This simplifies collaboration with external users. Changes to the source code are made exclusively through the Git repositories. |

#### Conventions

| Constraint | Description |
|----|----|
| Architecture documentation | • Form, structure, and terminology follow the German arc42 template (https://arc42.de/template)<br>• Confluence as the leading system, to ensure easy editing/updating.<br>• Diagrams in the documentation use UML notation. The focus is on comprehensibility, not syntactic correctness. |
| Language | • The architecture documentation is maintained and updated in German.<br>• The source code documentation is written in English. |

### WirSchiffenDas

The backend consists of six NestJS 11 applications in TypeScript on Node.js 20 in containers, the frontend of React 18, Vite 5 and Material UI 5. Persistence and messaging are provided by PostgreSQL 16 with TypeORM (`synchronize: true`) and Apache Kafka 3.9.1 via the NestJS Kafka transport. Resilience is handled by the Opossum circuit breaker with 5 s timeout, 50 % error threshold and 10 s reset time without a set `volumeThreshold` (default 0), so that the first failure already opens the breaker. Delivery is via Docker Compose.
