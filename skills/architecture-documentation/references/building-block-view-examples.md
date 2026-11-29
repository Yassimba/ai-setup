# 5. Building Block View: real examples

> Source: the arc42 documentation (docs.arc42.org, section 5 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

Section 5 of 12 real systems, as their teams wrote it. They are whole sections, not model answers. The diagrams are part of the examples, so open them.

### biking2

The application, packaged as `biking2.jar`, contains two (the api and the spa) of the three main parts shown in the business context:

![Level 0](images/building-block-view/biking-5_0-level0.png)

From those two, we take a closer look at the api only.

> To comply with the Java coding style guidelines, the modules “bikingPictures” and “galleryPictures” reside in the Java packages `bikingpictures` and `gallerypictures`.

#### Whitebox biking2::api

The following diagram shows the main building blocks of the system and their interdependencies:

![Level 1 — biking2::api](images/building-block-view/biking-5_1-level1-biking-api.png)

Functional decomposition was used to separate responsibilities. The individual parts of the api are all encapsulated in their own components, represented as Java packages.

All components depend on a standard JPA `EntityManager`, and some on local file storage — those blackboxes aren’t detailed further here.

**Contained blackboxes:**

| Building block | Description |
|----|----|
| bikes | Managing bikes, adding monthly milages, computing statistics and generating charts. |
| tracks | Uploading tracks (TCX files), converting to GPX, providing an oEmbed interface. |
| trips | Managing assorted trips. |
| locations | MQTT and STOMP interface for creating new locations and providing them in real time on websockets via STOMP. |
| bikingPictures | Reading biking pictures from an RSS feed provided by *Daily Fratze* and providing an API to them. |
| galleryPictures | Uploading and managing arbitrary pictures. |
| statistics | Provides an API for statistics. |

**Interfaces:**

| Interface | Description |
|----|----|
| bikes API | REST API containing methods for reading, adding and decommissioning bikes, and for adding milages to single bikes. |
| charts | Methods for retrieving statistics as fully set up chart definitions. |
| tracks API | REST API for uploading and reading TCX files. |
| trips API | REST API for adding new trips. |
| oEmbed | HTTP based oEmbed interface, generating URLs with embeddable content. |
| Real time locations | WebSocket / STOMP based interface on which new locations are published. |
| Real time location updates | MQTT interface to which MQTT compatible systems like OwnTracks can offer location updates. |
| RSS feed reader | Needs a *Daily Fratze* OAuth token for accessing an RSS feed containing biking pictures, which are then grabbed from *Daily Fratze*. |
| galleryPictures API | REST API for uploading and reading arbitrary image files (pictures related to biking). |

##### bikes (Blackbox)

**Intent/Responsibility:** `bikes` provides the external API for reading, creating and manipulating bikes and their milages, as well as computing statistics and generating charts.

**Interfaces:**

| Interface | Description |
|----|----|
| REST interface `/api/bikes/*` | Contains all methods for manipulating bikes and their milages. |
| REST interface `/api/charts/*` | Contains all methods for generating charts. |

**Files:** the `bikes` module and all of its dependencies are contained inside the Java package `ac.simons.biking2.bikes`.

##### tracks (Blackbox)

**Intent/Responsibility:** `tracks` manages file uploads (TCX files), converts them to GPX files and computes their surrounding rectangle (envelope) using GPSBabel. It also provides the oEmbed interface that resolves URLs to embeddable tracks.

**Interfaces:**

| Interface | Description |
|----|----|
| REST interface `/api/tracks/*` | Contains all methods for manipulating tracks. |
| `/api/oembed` | Resolves track URLs to embeddable tracks (content). |
| `/tracks/*` | Embeddable track content. |

**Files:** the `tracks` module and all of its dependencies are contained inside the Java package `ac.simons.biking2.tracks`.

##### trips (Blackbox)

**Intent/Responsibility:** `trips` manages distances that have been covered on single days without relationships to bikes.

**Interfaces:**

| Interface | Description |
|----|----|
| REST interface `/api/trips/*` | Contains all methods for manipulating trips. |

**Files:** the `trips` module and all of its dependencies are contained inside the Java package `ac.simons.biking2.trips`.

##### locations (Blackbox)

**Intent/Responsibility:** `locations` stores locations with timestamps in near real time and provides access to locations from the last 30 minutes.

**Interfaces:**

| Interface | Description |
|----|----|
| REST interface `/api/locations/*` | For retrieving all locations from the last 30 minutes. |
| WebSocket / STOMP topic `/topic/currentLocation` | Interface for getting notification of new locations. |
| MQTT interface | Listens for new locations coming in via MQTT, in OwnTracks format. |

**Files:** the `locations` module and all of its dependencies are contained inside the Java package `ac.simons.biking2.tracker`. The module is configured through `ac.simons.biking2.config.TrackerConfig`.

##### bikingPictures (Blackbox)

**Intent/Responsibility:** `bikingPictures` is used for regularly checking an RSS feed from Daily Fratze, collecting new images and storing them locally. It also provides an API for getting all collected images.

**Interfaces:**

| Interface | Description |
|----|----|
| RSS feed reader | Provides access to the *Daily Fratze* RSS feed. |
| Image reader | Provides access to images hosted on *Daily Fratze*. |
| REST interface `/api/bikingPictures/*` | Contains all methods for accessing biking pictures. |

**Files:** the `bikingPictures` module and all of its dependencies are contained inside the Java package `ac.simons.biking2.bikingpictures`.

##### galleryPictures (Blackbox)

**Intent/Responsibility:** `galleryPictures` manages file uploads (images). It stores them locally and provides an RSS interface for getting metadata and image data.

**Interfaces:**

| Interface | Description |
|----|----|
| REST interface `/api/galleryPictures/*` | Contains all methods for adding and reading arbitrary pictures. |

##### statistics (Blackbox)

**Intent/Responsibility:** module for computing statistics, generating charts and providing version and summary information.

**Interfaces:**

| Interface | Description |
|----|----|
| REST interface `/api/charts/*` | Contains all methods for generating Highcharts charts. |
| REST interface `/api/summary/*` | Aggregated values. |

**Files:** the `statistics` module and all of its dependencies are contained inside the Java package `ac.simons.biking2.statistics`.

#### Building Blocks — Level 2

##### bikes (Whitebox)

![bikes, level 2](images/building-block-view/biking-5_2-level2-bikes.png)

The `BikeRepository` is a Spring Data JPA based repository for `BikeEntities`. The `BikeController` and the `ChartsController` access it to retrieve and store instances of `BikeEntity`, and provide external interfaces.

**Contained blackboxes:**

| Building block | Description |
|----|----|
| highcharts | Contains logic for generating configurations and definitions for Highcharts on the server side. |

##### tracks (Whitebox)

![tracks, level 2](images/building-block-view/biking-5_2-level2-tracks.png)

The `TrackRepository` is a Spring Data JPA based repository for `TrackEntities`. The `TracksController` and the `OembedController` access it to retrieve and store instances of `TrackEntity`, and provide external interfaces.

**Contained blackboxes:**

| Building block | Description |
|----|----|
| gpx | Generated JAXB classes for parsing GPX files. Used by the `TracksController` to retrieve the surrounding rectangle (envelope) for new tracks. |

##### trips (Whitebox)

![trips, level 2](images/building-block-view/biking-5_2-level2-trips.png)

The `AssortedTripRepository` is a Spring Data JPA based repository for `AssortedTripEntities`. The `TripsController` accesses it to retrieve and store instances of `AssortedTripEntity`, and provide external interfaces.

##### locations (Whitebox)

![locations, level 2](images/building-block-view/biking-5_2-level2-locations.png)

Locations are stored and read via a Spring Data JPA based repository named `LocationRepository`. This repository is only accessed through the `LocationService`. The `LocationService` provides real time updates for connected clients through a `SimpMessagingTemplate`, and the `LocationController` uses the service to provide access to all locations created within the last 30 minutes.

New locations are created by the service either through a REST interface in the form of the `LocationController`, or via a `MessageListener` on an MQTT channel.

##### bikingPictures (Whitebox)

![bikingPictures, level 2](images/building-block-view/biking-5_2-level2-bikingPictures.png)

A Spring Data JPA repository named `BikingPicturesRepository` is used for all access to `BikingPictureEntities`; the external REST API for reading pictures is implemented with `BikingPicturesController`. The RSS feed is read by `FetchBikingPicturesJob` using a JAXB context “rss”. The URLs to the image files, which may be protected by various means, are provided to the job via a `DailyFratzeProvider`.

**Contained blackboxes:**

| Building block | Description |
|----|----|
| rss | Generated JAXB classes for parsing RSS feeds. Used by the `FetchBikingPicturesJob` to read the contents of an RSS feed. |

##### galleryPictures (Whitebox)

![galleryPictures, level 2](images/building-block-view/biking-5_2-level2-galleryPictures.png)

The `GalleryPictureRepository` is a Spring Data JPA based repository for `GalleryPictureEntities`. The `GalleryController` accesses it to retrieve and store instances of `GalleryPictureEntity`, and provide external interfaces.

##### statistics (Whitebox)

The `StatisticService` is a database centric service that uses an instance of jOOQ’s `DSLContext` for creating SQL. That SQL is not generated SQL, but handcrafted — jOOQ is used only to do this in a type-safe way.

During the build, jOOQ reads a temporary database, created from SQL based migration scripts, and generates several Java classes reassembling a schema. Those classes, along with the DSL, are used to write SQL.

The statements make heavy use of analytic functions. This is necessary because the original decision for storing milages was to not store the amount biked each month, but the accumulated milage on a bike — so the monthly values need to be computed. This is done with queries like the following:

```
-- Query that provides the statistics for the current year
WITH mm AS (
  SELECT
    bikes.name,
    bikes.color,
    milages.recorded_on,
    (lead(milages.amount) OVER (PARTITION BY bikes.id ORDER BY milages.recorded_on) - milages.amount) value
  FROM bikes
    JOIN milages
      ON milages.bike_id = bikes.id
  ORDER BY milages.recorded_on ASC
)
SELECT
  mm.name,
  mm.color,
  (EXTRACT(MONTH FROM mm.recorded_on) - 1) idx,
  mm.value,
  sum(mm.value) OVER (PARTITION BY mm.recorded_on) total
FROM mm
WHERE (
  mm.value IS NOT NULL
  AND EXTRACT(YEAR FROM mm.recorded_on) >= EXTRACT(YEAR FROM DATE '2019-01-01')
)
ORDER BY mm.name ASC
```

### docToolchain v4

This section decomposes docToolchain v4 into its static building blocks at three levels of detail. The key structural change from v3: Gradle Orchestration and the compiled Core Module are removed. The architecture simplifies to two layers plus an ecosystem of companion tools.

#### Level 1: Whitebox Overall System

![Level 1 container diagram: Wrapper Layer and Groovy Scripts inside docToolchain v4, the ecosystem tools daCLI, Bausteinsicht and LLM-Prompts, and external systems](images/building-block-view/doctoolchain-v4-level1-container-v4.png)

> **Tip: Source of truth (architecture-as-code).** This Level-1 view is also modelled as a versioned Bausteinsicht JSONC model at `models/level1-container.jsonc`. That model is the machine-readable source of truth; the C4-PlantUML above mirrors it and remains the *rendered* artifact (Bausteinsicht has no PlantUML exporter yet — see ADR-15). When you change the structure, edit **both** until an export path is wired (tracked as technical debt in *Risks and Technical Debt*).

**Motivation**

v4 simplifies from four layers (Wrapper -\> Gradle -\> Script Plugins -\> Core Module) to two layers (Wrapper -\> Scripts). The Gradle orchestration layer and the compiled Core Module are eliminated. Business logic returns to scripts. Companion tools (daCLI, Bausteinsicht, LLM-Prompts) handle LLM integration as an ecosystem rather than embedding it into docToolchain itself.

> **Note**
>
> This Level-1 view is a *container zoom*: it shows the two internal building blocks (Wrapper, Groovy Scripts) and the external systems they call *at runtime* — AsciiDoctor, Confluence, Jira, and the diagram rendering backend (Kroki, ADR-9). The remaining Chapter 3 context actors (Enterprise Architect, Git, Structurizr) are reached through the same `Groovy Scripts` building block (the `export*` scripts) and are elided here only to keep the container diagram readable; they are not a different system boundary.
>
> The ecosystem tools differ in lifecycle: **daCLI is exercised at runtime** (the LLM-edit scenario S3 in Chapter 6 calls it). **Bausteinsicht and LLM-Prompts are design-time companion tools** — they are used by authors/LLMs while *writing* documentation; docToolchain core never invokes them at runtime. They are shown for ecosystem context only.

**Contained Building Blocks**

| Building Block | Responsibility | Interface | Location |
|----|----|----|----|
| Wrapper Layer | Cross-platform CLI entry point. Constructs classpath from `lib/` directory (or resolves via Grape). Manages Java installation. Invokes Groovy scripts directly — no build framework intermediary. Detects execution environment (local/Docker/SDKMAN). | CLI: `./dtcw [env] <task> [args]`; differentiated exit codes (0/1/2/3/99, ADR-8). | `dtcw`, `dtcw.ps1`, `dtcw.bat` |
| Groovy Scripts | All task logic: document generation (AsciiDoctor invocation), site generation (custom SSG), Confluence publishing, Jira export, changelog extraction, and all other features. Each script is a self-contained unit that runs without compilation. | Task entry points: one `<taskName>.groovy` per task, invoked as `groovy.ui.GroovyMain scripts/<taskName>.groovy`; config via `ConfigSlurper`. | `scripts/*.groovy` |
| daCLI (Ecosystem, runtime) | MCP server providing 10 tools for structured document access: navigation, search, section-level read/write, validation. Separate Python process communicating via stdio. | MCP over stdio (`get_structure`, `get_section`, `search`, `update_section`, …) and a CLI. | Separate repository (`dacli/`) |
| Bausteinsicht (Ecosystem, design-time only) | Architecture-as-code tool. JSONC models with bidirectional draw.io sync. Exports PlantUML/PNG for embedding in AsciiDoc. *Used by authors/LLMs at design time; not invoked by docToolchain core at runtime.* | CLI with `--format json`; produces PlantUML/PNG artifacts consumed as AsciiDoc includes. | Separate repository (`Bausteinsicht/`) |
| LLM-Prompts (Ecosystem, design-time only) | Reusable prompt collection for arc42 documentation: chapter generation, ADR creation, quality scenarios, risk assessment, stakeholder analysis. *Used by authors/LLMs at design time; not invoked by docToolchain core at runtime.* | Prompt text (AsciiDoc) consumed by an LLM; no runtime API. | Separate repository (`LLM-Prompts/`) |

#### Level 2: Whitebox Groovy Scripts

The scripts are organized into functional groups. Unlike v3 (where scripts were Gradle task definitions applied via `apply from:`), v4 scripts are standalone Groovy files invoked directly.

| Category | Scripts | Purpose |
|----|----|----|
| Document Generation | `generateHTML.groovy`, `generatePDF.groovy`, `generateDocbook.groovy`, `generateDeck.groovy` | Core document generation. Calls AsciiDoctor CLI (external tool, ADR-6) for rendering. Replaces the `AsciiDocBasics.gradle` approach. |
| Site Generation | `generateSite.groovy`, `lib/MicrositeBaker.groovy`, `copyThemes.groovy` | Custom Groovy-based static site generator (`MicrositeBaker`, `scripts/lib/MicrositeBaker.groovy`) replacing jBake (ADR-4). Groovy SimpleTemplate engine, in-memory content model, modern HTML output. Reads jBake-compatible metadata headers. |
| Atlassian Integration | `publishToConfluence.groovy`, `exportJiraIssues.groovy`, `exportJiraSprintChangelog.groovy`, `exportConfluence.groovy` | Confluence publishing (with smart MD5-based update detection) and Jira data export. Contains the Confluence client hierarchy (V1/V2) and Jira client/converter logic formerly in `core/`. |
| External Tool Export | `exportEA.groovy`, `exportPPT.groovy`, `exportVisio.groovy`, `exportStructurizr.groovy`, `exportOpenApi.groovy` | Extract diagrams and models from external tools. EA/PPT/Visio are Windows-only (VBScript). |
| Data Import/Export | `exportExcel.groovy`, `exportMarkdown.groovy`, `exportChangelog.groovy`, `exportContributors.groovy`, `exportMetrics.groovy`, `pandoc.groovy` | Import data from Excel, convert Markdown, extract Git metadata, run Pandoc conversions. |
| Utilities | `collectIncludes.groovy`, `fixEncoding.groovy`, `htmlSanityCheck.groovy`, `downloadTemplate.groovy` | Supporting tasks: aggregate includes, fix encodings, validate HTML, download templates. |
| Configuration | `config.groovy` (or loaded inline) | Loads `docToolchainConfig.groovy` via Groovy `ConfigSlurper`. Provides config access to all scripts. |

#### Level 3: Whitebox Atlassian Integration

The Atlassian integration scripts contain the richest business logic. In v3 this was the compiled `core/` module; in v4 it returns to script form.

![Level 3 component diagram of the Atlassian integration scripts: Confluence publishing and Jira export components](images/building-block-view/doctoolchain-v4-level3-atlassian-v4.png)

The key difference from v3: these classes are **not compiled into a Shadow JAR**. They are Groovy source files loaded at runtime. The script entry point (`publishToConfluence.groovy`) loads helper classes from a shared `lib/` directory or via inline `GroovyClassLoader`.

### M&M Data Migration

Starting from a set of VSAM files (delivered as tapes), the M&M application converts (“migrates”) every record into the new object model.

#### 5.1 M&M Building Block View, Level 1

##### Fundamental Structural Decision: Pipes and Filters

To solve the M&M migration problem we apply a modified **pipes-and-filters** architecture pattern.

A key criterion for choosing this architecture was the ability to parallelize parts of these building blocks should the need arise (a need for performance).

Contrary to the classical pipes-and-filters pattern, the input building block (VSAM Reader) processes its input data **completely** before the next filter is called.

![Whitebox view of the migration system, level 1](images/building-block-view/fin-mig-05-building-block-level-1.png)

The following sections describe the building blocks shown in the figure:

- Migration Controller
- VSAM Reader
- Segmentizer
- Migration database
- Packager
- Rule Processor
- Target System Adapter

##### 5.1.1 Migration Controller

The Migration Controller coordinates the course of the migration. It is a single Java class with thorough exception and error handling, plus an interface for reporting and analysis (not shown in the diagram).

##### 5.1.2 VSAM Reader

*Purpose / responsibility:* converts records from VSAM format (EBCDIC encoding) into an ASCII or Unicode format that can be processed directly under Unix. At the same time it resolves the constituents of the VSAM data into individually identifiable data elements — in the EBCDIC representation, individual bits or groups of bits sometimes carry a special meaning. The VSAM Reader performs no business checks whatsoever, only format conversions.

*Interface(s):* input of VSAM files. For each kind of file (persons, account data, address data, bank data) there is a separate reader component that knows the record layout of its own input files.

*Variability:* none, because the system as a whole is meant to run only once.

*Performance characteristics:* not applicable.

*Location / file:* not applicable.

*Other administrative information:* none.

*Open issues:* for later use at other companies the individual converters could be made “pluggable”. That is not currently planned.

##### 5.1.3 Segmentizer

*Purpose / responsibility:* prepares the parallelization of the Rule Processor. It assigns the individual records from the different data sources (person data, account data, bank data, address data) to coherent groups of data, called **segments**. Elements of one segment can be processed independently of the contents of any other segment. The input data has to be split across at least 3–5 different segments.

*Interface(s):*

- *Input:* the data fields of the input data, as converted by the VSAM Reader.
- *Output:* the migration database.

*Variability:* none.

*Performance characteristics:* the point is to divide the data into segments as *quickly* as possible, not to optimize or balance the segments. The main emphasis is therefore on performance.

*Location / file:* not applicable in this example.

*Other administrative information:* none.

*Open issues:* the segmentation criteria are currently not configurable; they are coded out.

##### 5.1.4 Migration Database

Buffers the converted and segmented migration data. In the sense of the pipes-and-filters pattern it acts as the **pipe**, i.e. it contains no logic of its own. The migration database is a set of tables in a relational database (person, account, bank, address, plus a few key tables).

##### 5.1.5 Packager

See the Rule Processor in the following section.

##### 5.1.6 Rule Processor (and Packager)

*Purpose / responsibility:* produces an object graph with the respective person (natural or non-natural person) as the root node, and all associated business objects as its branches (addresses, bank accounts, accounts, postings).

The Rule Processor thereby performs the actual business migration step, from the old (data-kind-oriented) representation into the new (person-oriented) one. This may require several iterations over the rule base.

Examples — these are part of the requirements specification and are repeated here to illustrate what the approach has to cope with:

- When migrating a married woman, the spouse must be migrated beforehand, as must any former spouses (divorced, disappeared or deceased).
- When migrating minors, the natural parents, legal guardians and foster parents must be migrated beforehand.
- When migrating companies, all predecessor companies from which the current firm emerged must be migrated beforehand. The same applies analogously to clubs and associations.

So that data or groups of data that belong together in business terms can be migrated by processes running in parallel, a pre-processing step has to assemble all related data into a “package”. This is the job of the **Packager**.

##### 5.1.7 Target System Adapter

*Purpose / responsibility:* transfers the object graph produced by the Rule Processor into the object model of the (new) target system. Minor modifications may be needed for this; depending on the runtime environment finally decided upon, it may amount to no more than the concluding persistence step.

After a successful transfer into the new system, the Target System Adapter returns a message. In the error case the entire object graph is written to the error database together with the error messages from the target system.

##### 5.1.8 Migrated Account Data in the Target Database

The migrated account data resides in a relational database, in a structure that will only be settled in the course of development and that is defined exclusively by the parallel project “New Account System”.

It is filled by the Target System Adapter.

#### 5.2 Building Block View, Level 2

This section refines the blackbox building blocks of level 1 described in the previous section. Because this documentation is an example, only a few building blocks are shown in detail.

*Note:* even in a real documentation you may concentrate on the components that matter most. Do, however, give a reason for every component you decide not to present in detail.

##### 5.2.1 VSAM Reader Whitebox

![Internal structure of the VSAM Reader](images/building-block-view/fin-mig-05-vsam-reader-whitebox.png)

Separating this building block into an EBCDIC-to-ASCII converter and the individual specific reader building blocks would have been conceptually cleaner. The development team saw that as over-structuring and rejected it for pragmatic reasons.

The relationships between the reader building blocks and the EBCDIC2ASCII converter component are pure *uses* relationships. The individual readers write their results into the migration database.

###### 5.2.1.1 Person, Account, Address and Bank Data Readers

The reader components each read one particular kind of data from “their” input tape. They convert everything it contains into separate attributes.

The individual readers encapsulate the syntax of the “old” VSAM representation and the technical details of the data encoding.

###### 5.2.1.2 EBCDIC2ASCII Converter

*Purpose / responsibility:* converts a character string from EBCDIC to ASCII. The only building block in the system implemented in ANSI C.

*Interface(s):* not applicable.

- *Input:* character string, maximum length 256 characters.
- *Output:* character string, maximum length 256 characters.

*Open issues:* extension to longer character strings. Not required for M&M, so dropped.

##### 5.2.2 Rule Processor Whitebox

The Rule Processor performs the actual business migration of records. It combines the different categories of input data (persons, accounts and postings, addresses, bank accounts) with one another and handles all the business special cases. In particular, the Rule Processor takes care of the required reorganization of the data, so that in future persons rather than accounts serve as the entry points for navigation.

###### Structurally Relevant Design Decisions

**No commercial rule interpreter.** After a few attempts with commercial rule engines, the project team decided against using such a component. The deciding reason in the end was that expressing the business rules in a rule language would not have been significantly simpler than programming them in Java.

> *Note:* from today’s point of view (that is, posthumously…) I would reconsider this decision, and would in particular check open-source rule frameworks \[1\] for their suitability.

**No explicit rule language.** The approach of having the domain experts formulate the rules and merely executing them through an interpreter foundered on the complexity of the overall data landscape. Efficient, performant navigation within the object space needed at any given moment could not be achieved with a rule language.

![Internal structure of the Rule Processor](images/building-block-view/fin-mig-05-rule-processor-whitebox.png)

*Note:* because this documentation is an example, only the UseCase Dispatcher and the Person Mapper are sketched below. In a real documentation you should detail all building blocks as far as necessary.

###### 5.2.2.1 UseCase Dispatcher

*Purpose / responsibility:* the UseCase Dispatcher decides, on the basis of the data constellation, which of the business mapper components has to be addressed. This decision is not trivial and cannot be made by the mappers themselves. In some cases further records have to be read alongside the current data before the decision can finally be made.

*Examples:*

- Single-member companies, as non-natural persons, can in some cases be mapped by the Person Mapper — depending on the date the company was founded and on the course of its corporate history. It must always have been a single-member company and must not have emerged from a multi-member company.
- Natural persons who were co-owners of multi-member companies in the past, and who are still active as entrepreneurs today, have to be carried both as a natural and as a non-natural person, depending on the legal form of the former company. The account and posting information has to be split accordingly.

###### 5.2.2.2 Person Mapper

*Purpose / responsibility:* creates a natural person in the new object model from the input data and fills in the address data, bank data, account data and posting data accordingly. If the person is married, the corresponding spouse — and possibly spouses from earlier marriages — is migrated to match.

The Person Mapper uses the other mappers.

> *Further architecture building blocks are not documented in this example.*

\[1\] JBoss Drools, for example.

### FotoMaX

#### Level 1: Subsystems of the Wizard

The following illustration shows the internal components of the Wizard and their interdependencies as well as their interaction with external interfaces. The latter partly interact with other software, hardware or even the different user groups on the basis of a graphical user interface.

![Level 1 of the Wizard: Application Frame and Workflow Management (grey), Maintenance Management, Image Handling and Order Management (orange), Hardware Management (purple), with ports to the workflow and maintenance GUIs, the hardware hub, the printers and the portal](images/building-block-view/fotomax-buildingblock-level-1.png)

There are three different types of subsystems in the wizard:

- infrastructure (gray),
- logic (orange),
- and hardware connection (purple).

All versions of the sales units use the same infrastructure components. The logic components are provided with their actual functionality at runtime through a configuration that is specific to the sales unit. The hardware connection in turn decouples all other components from the possible printers and connection options of the sales unit.

##### Application Frame

|   |   |
|----|----|
| **Purpose** | Provides the functionality of a frame application that combines all other components at runtime. Also includes components for cross-cutting concerns such as settings management, logging, error handling, inversion of control, user interaction, etc. |
| **Interfaces** | No external interfaces but C# interfaces are provided for the various components. |
| **Special Features** | Much of the functionality is provided by the Prism framework and partially encapsulated by custom interfaces to reduce dependencies on the framework, so that WPF and Prism can be replaced in the future. Since the Application Frame is primarily a connection to the Prism Framework and a collection of loose components, there is no white-box representation of this in this documentation. |

##### Workflow Management

|   |   |
|----|----|
| **Purpose** | Contains the functionality necessary to cover ordered workflows with the software. This includes navigating forward and backward through work steps, branching in workflows and canceling operations. |
| **Interfaces** | Workflow Management offers few UI elements of its own as it provides the framework for the actual workflows. However, it is actually the main point of interaction for the end user via the workflow steps it aggregates. |
| **Special features** | Workflow Management cannot work without logic components and workflow configuration as it would only display an empty frame. |

##### Maintenance Management

|   |   |
|----|----|
| **Purpose** | Contains all features that are needed to read and change the machine state, to get information about consumables and to help with calibration. |
| **Interfaces** | Maintenance Management interacts with service technicians via its own GUI, which is unlocked via a special hardware dongle. Additionally, it has access to various status information of the connected devices via the hardware management. |
| **Special Features** | Service technicians of FotoMaX can bypass the Maintenance Management to directly access the operating system. |
| **Open points** | Older versions of the Maintenance GUI could be accessed via the general UI. The functionality required for this can still be found in the source code for compatibility reasons, however, it is no longer linked in the UI. |

##### Image Handling

|   |   |
|----|----|
| **Purpose** | Image Handling contains all functions that can be used to read, process and modify images. In addition, it also contains the corresponding work steps, which are triggered via workflow management at runtime and displayed to the user. |
| **Interfaces** | No external interfaces, since all work steps are called via the workflow engine. |
| **Special Features** | A large part of the functionality is provided by the Prism framework and partially encapsulated by its own interfaces to reduce dependencies on the framework, since in the future a move away from WPF and thus from Prism is possible. Since Image Handling is a collection of loose components, there is no white-box representation of this in this documentation. |
| **Risks** | The code in Image Handling is very disorganized and needs a thorough restructuring. Especially the exchange of image data is solved via a global context and causes confusion. |

##### Order Management

|   |   |
|----|----|
| **Purpose** | Order Management handles the actual ordering. This is done via the portal in the connected case or via the local printers in the standalone case. |
| **Interfaces** | In the connected case, Order Management establishes a connection to the portal and forwards the incoming order to it. In the standalone case, the image data is sent to a photo printer and the proof of purchase to a connected thermal printer. Hardware Management is then addressed for this purpose. |
| **Special Features** | Order Management must read from the configuration which work mode the sales unit is in and then decide independently how it processes orders. |
| **Open points** | There is only one dialog in which the entire order is summarized. This is used equally on all Sales Units. However, the pitch providers have already stated needs for adjustments here. |

##### Hardware Management

|   |   |
|----|----|
| **Purpose** | The hardware management abstracts the hardware accesses for all other subsystems. |
| **Interfaces** | Primarily the operating system’s own interfaces are used to access the hardware. |
| **Special Features** | Hardware Management does not have its own UI. Since Hardware Management is primarily a collection of loose components, there is no white-box representation in this documentation. |

#### Level 2: White-Box View of the Subsystems

On these pages, individual subsystems of the Wizard are described in more detail.

##### Order Management White-Box

![Order Management white-box: Workflow UI, Order Workflow, Image Printing, Local Processing and Remote Processing, with ports for order view, workflow registration, configuration, order processing, order printing and receipt printing](images/building-block-view/fotomax-whitebox-order-management.png)

Order Management must decide whether the system is in connected or standalone mode based on a system configuration.

| Name | Responsibility |
|----|----|
| Workflow UI | Contains all views that are dynamically integrated into the main UI. |
| Order Workflow | Aggregates all components of the order management and attaches them to the frame application and workflow based on a configuration. |
| Image Printing | In standalone configuration, this executes the printing of photo products at a local printer. |
| Local Processing | Takes over all processes that are necessary to execute a local print job. This also includes the issuing of a receipt. |
| Remote Processing | Handles all processes that are necessary to have a print job executed by a print partner. This also includes the issuing of a receipt. |

##### Workflow Management White-Box

> This part of the documentation has not been further elaborated as it does not add any value to the actual purpose of the documentation.

##### Maintenance Management White-Box

> This part of the documentation has not been further elaborated as it does not add any value to the actual purpose of the documentation.

### Heldenhelfer

This area describes the different levels of the HELD application.

![Over All Building Block View](images/building-block-view/heldenhelfer-structurizr-1-SystemContext-001.svg)

#### Level 1 - HELD Application

![Level 1 - HELD Application View](images/building-block-view/heldenhelfer-structurizr-1-Container-001.svg)

**Hero Portal Web UI** - This is the Web UI microservice which contains every Web UI logic for the Hero Portal.

**Hero Portal Backend** - This is the backend microservice which contains every backend logic for the Hero Portal.

**Club Forum** - As the club forum the open source software *Discourse* is used.

**Digital Office** - The open source software *Nextcloud* is used for the Digital Office measure.

**Identity Provider Sidecar Backend** - Central Sidecar Service that communicates with the identity provider (keycloak) via REST API. To avoid that every service knows the admin credentials from keycloak to configure or read something, this sidecar service exist. Every service that want to interact with keycloak can do this via the sidecar. The authentication works over an API key. Because of different API keys it is also possible to implement a small authorization, so that not every service can do anything on keycloak. This shall enhance the security.

**External Systems** - As external systems there are the Identity and Access Management system, the monitoring system, a database server, file store systems and event streaming system. There are also the known actors which uses the HELD application.

#### Level 2 - Hero Portal Backend

![Level 2 - Hero Portal Backend View](images/building-block-view/heldenhelfer-structurizr-1-Component-001.svg)

**Clubs** - The clubs module of the Hero Portal Backend Micro Service. It handles the CRUD operations for the clubs. Furthermore members could be invited here into different clubs. This module also stores the information about which actors are members and which are administrators via the user id. Over the *Identity Provider Sidecar Backend*-Service the user information with *Keycloak* is synchronized.

**Event Streaming** - A event streaming service (Kafka) is used to publish *ClubEvents* (e.g. *ClubCreated*). With this mechanism the *Hero Portal Backend* is completely decoupled from the third-party systems. Every Sidecar of the third-party system can subscribe the *ClubEvents* Messages and can use the information in it.

#### Level 2 - Digital Office View

![Level 2 - Digital Office View](images/building-block-view/heldenhelfer-structurizr-1-Component-002.svg)

**Nextcloud** - The main application behind the digital office is the *Nextcloud* third party open source tool. This application delivers a collaboration platform for the clubs. The club areas are implemented within the share folder basic functionality. Sharing files and folders are basic functionalities and therefore not dependent on other nextcloud apps. Every club has two folders which are called *club area* in this project context. One is just for administrators and one is for every club member. A club is technically a group in nextcloud. Each club member and admin is in a corresponding group. These groups are used to share the folders. Every configuration is done automatically by the *Hero Portal Backend*.

**Digital Office Sidecar** - The sidecar service is a service for the nextcloud configuration. It’s a self written Fast API based service. The idea behind this service is to decouple the digital office configuration from the *Hero Portal Backend* service via an event streaming platform (Kafka). Every club setting change by club admin is published from the *Hero Portal Backend*. The *Digital Office Sidecar*-Service subscribes all club events and will then configure *Nextcloud* accordingly via REST API.

**Nextcloud Office** - This is a nextcloud app installed via the nextcloud app store. It works with a *Collabora* instance to provide the office functionality.

**Collabora** - Collabora is a own instance in the kubernetes cluster and is used by the *Nextcloud Office* application.

**OpenID Connect Login** - This is a nextcloud extension that provides the SSO functionality with keycloak.

**EVS** - To avoid higher costs the *Elastic Volume Service* is used at the beginning to store the nextcloud data. The advantage is that this kind of storage is cheap and fast. The disadvantage is that there is only a *ReadWriteOnce* access possible. Therefore this kind of storage is not usable if the horizontal pod autoscaling shall be used. For the autoscaling functionality the storage must be switched to the *SFS Turbo* Service of the *Open Telekom Cloud*.

#### Level 2 - Club Forum View

![Level 2 - Club Forum View](images/building-block-view/heldenhelfer-structurizr-1-Component-003.svg)

**Discourse** - The main application behind the club forum is the open source third party application Discourse. In discourse it’s possible to install plug-ins, which are providing more functionality. The image of this view shows all installed plug-ins.

**Club Forum Sidecar** - The sidecar service is a service for the discourse configuration. It’s a self written Fast API based service. The idea behind this service is to decouple the club forum configuration from the *Hero Portal Backend* service via an event streaming platform (Kafka). Every club setting change by club admin is published from the *Hero Portal Backend*. The *Club Forum Sidecar*-Service subscribes all club events and will then configure *Discourse* accordingly via REST API.

**Club Forum Redis** - *Discourse* is not able to run without a Redis-Database. The used Helm-Chart from Bitnami offers the possibility to deploy a Redis master and replica instance directly with Discourse. This is used for now. If this is not stable a service from the *Open Telekom Cloud* can be used instead.

**EVS** - As File Store the *Elastic Volume Service* is used. The access to this storage is *ReadWriteOnce*. Every Redis instance creates it’s own EVS. Also for discourse itself the EVS is used. First tries with an OBS failed because of access rights problems.

#### Level 2 - IAM SCH Realm

![Level 2 - IAM SCH Realm View](images/building-block-view/heldenhelfer-structurizr-1-Component-004.svg)

**Hero Portal Application** - This is a client in Keycloak. It’s responsible to authenticate and authorize users within the Hero Portal Web UI via the OIDC protocol. The client shall have the following roles:

- HP Administration - That is the role the actor *HELD Admin* shall obtain to authorize against the Hero Portal Backend

**Digital Office Application** - This keycloak client handles the authentication and authorization of the digital office. Nextcloud also uses this client to synchronize the user information within keycloak.The client shall have the following roles:

- DO Administration - That is the role the actor *HELD Admin* shall obtain to have access to the nextcloud administration settings.
- DO Mitglied - This role shall be added to every authenticated actor like *HELD Member*, *Club Admin*, *Club Member* to have access to nextcloud.

**Club Forum Application** - The club forum (discourse) uses this keycloak client to authenticate and authorize the users.

### HtmlSanityCheck

_arc42 on this example: This example contains several levels of the building block view - ranging from the overview level-1 down to very specific and low-level-3._

#### 5.1 HtmlSanityChecker (Whitebox)

![Whitebox (HtmlSC)](images/building-block-view/htmlsc-5-whitebox-hsc-level-1.png)

**Rationale:** We used *functional decomposition* to separate responsibilities:

- `HSC Core` shall encapsulate checking logic and HTML parsing/processing.
- `Plugins` and `GraphicalUI` encapsulate all *usage* aspects

**Contained Blackboxes:**

| Building block | Description |
|----|:---|
| `HSC Core` | HTML parsing and sanity checking |
| `HSC Gradle Plugin` | Exposes HtmlSC via a standard Gradle plugin. Source: Package `org.aim42.htmlsanitycheck`, classes: `HtmlSanityCheckPlugin` and `HtmlSanityCheckTask` |
| `NetUtil` | package `org.aim42.inet`, checks for internet connectivity, configuration of http status codes |
| `FileUtil` | package `org.aim42.filesystem`, file extensions etc. |
| HSC Graphical UI | (planned, not implemented) |

#### 5.2 Building Blocks - Level 2

##### 5.2.1 HSC Core (Whitebox)

![HSC-Core (Whitebox)](images/building-block-view/htmlsc-5_2_1-hsc-core.png)

**Rationale:** The internal structure of `HSC Core` follows a functional decomposition:

- configuration,
- parsing and handling HTML input,
- checking,
- creating suggestions and
- collecting checking results

**Contained Blackboxes:**

| Building block | Description |
|----|:---|
| `Checker` | Contains the pure checking functionality. |
| `AllChecksRunner` | Facade to the Checkers. Provides a (configurable) interface. Source: `org.aim42.htmlsanitycheck.AllChecksRunner`. Called by `HSC GradlePlugin` |
| `Configuration` | Handles configuration of input and output location, timeouts, status-code behavior and types of checks to be performed. |
| `Reporter` | Reports checking results to either console or file. |
| `Suggester` | In case of checking issues, suggests alternatives (*did you mean xyz?*). Suggestions are included in results. |

###### 5.2.1.1 Checker (Blackbox)

The abstract class `Checker` provides the uniform interface (`public void check()`) to different checking algorithms.

Based upon polymorphism, the actual checking is handled by subclasses of the abstract `Checker`class, uses the template-method pattern. It uses the concept of extensible checking algorithms.

###### 5.2.1.2 Suggester (Blackbox)

For a given input (*target*), `Suggester` searches within a set of possible values (*options*) to find the n most similar values. For example:

- Target = “McDown”
- Options = {“McUp”, “McDon”, “Mickey”}
- The resulting suggestion would be “McDon”, because it has the greatest similarity to the target “McDown”.

The implementation is based upon the Jaro-Winkler distance, one of the algorithms to calculate similarity between strings.

`Suggester` is used at least in the following cases:

- Broken image links: Compares the name of the missing image with all available image file names to find the closest match.
- Missing cross references (broken internal links): Compares the broken link with all available link targets (anchors).

Source: `package org.aim42.htmlsanitycheck.suggest.Suggester`

#### 5.3 Building Blocks - Level 3

##### 5.3.1 ResultsCollector (Whitebox)

![Results Collector (Whitebox)](images/building-block-view/htmlsc-5_3-results-collector.png)

**Rationale:** This structures follows the hierarchy of checks, managing results for:

1.  a number of pages/documents (`PerRunResults`),
2.  a single HTML page (`SinglePageResults`) and finally
3.  the results of a single check, e.g. the `MissingImagesChecker` (`SingleCheckResults`).

**Contained Blackboxes:**

| Building block | Description |
|----|:---|
| `Per-Run Results` | Aggregated results for potentially many HTML pages/documents. |
| `SinglePageResults` | Aggregated results for a single HTML page |
| `SingleCheckResults` | Results for a single type of check (e.g. missing-images check or broken-internal-link check) |
| `Finding` | A single finding, (e.g. “image ‘logo.png’ missing”). Can contain suggestions. |

### MaMa-CRM

#### 5.1 MaMa Whitebox Level 1

![MaMa Whitebox (Level1 )](images/building-block-view/mama-5-MaMa-Level-1.png)

**Rationale**: The structure of building blocks within MaMa is based upon *functional decomposition* and the concept of *generated persistence*.

**Contained Blackboxes:**

| Element | Description |
|----|----|
| Import Handler | Imports data from Partners or Mandator via external interfaces  |
| Export Handler | Exports data to Partners or Mandator via external interfaces |
| Configuration | Maintains configuration of all import- and export activity types, import- and export filters and campaign business rules. Includes syntax driven editors for configuration.  |
| Reporting | Reports campaign state to Mandator and Partners, as configured.  |
| Process Control | Responsible for management and execution processes within a campaign, especially for execution of campaign specific business rules. |
| Campaign Data Management  | Completely generated. Stores all client- and campaign data. |
| Operations Monitoring | Monitors (and reports) all import and export processes plus database and application state. |
| Code Generator  | Generates the (complete) `CampaignDataManagement` from a campaign specific UML model. |

##### Import Handler (Blackbox)

**Intent/Responsibility:** `Import Handler` contains the core functions to imports data from Partners or Mandator via external interfaces. It handles csv, fix-format or xml input, either or both encrypted and compressed of configurable structure.

**Interfaces:**

| Interface (From-To) | Description |
|----|----|
| `getImportConfig` | Read all required configuration information to perform imports, especially details about data structures (like csv formats) and filter chains. |
| `storeClient` | Sends an imported instance of `Client` to `CampaignDataManagement` to be either updated or inserted.  |
| `tryImport`(from `ProcessControl`) | ProcessControl either calls or schedules a specific imports activity. |
| `ImportHandler` -\> external port | ImportHandler needs to access various external entities, like ftp server, file system or even remote access to Mandator or Partner hosts. |

**Quality of Service:**

ImportHandler implements extensive failure handling mechanisms and can therefore deal with a large number of error categories (e.g. communication errors, data format errors, compression and encryption issues and so forth.)

##### Configuration (Blackbox)

**Intent/Responsibility:** `Configuration` is responsible to provide deploy-time flexibility to all MaMa subsystems. It handles the following kinds of configuration information:

- Data import and export configuration
  - csv, fix-format and xml formats
  - transmission and routing information, endpoints, network configuration
  - configuration for compression, encryption and similar filter operations
  - account and security information required to communicate with the campaign-specific external systems.
- Campaign configuration
  - validation rules
  - activities: what kind of imports, exports and maintenance activities are required for this campaign?
- Configuration for archiving of imported data

**Interfaces:**

- For all configuration methods, the campaignID and mandatorID need always be input parameters.
- Configuration information is always subclass of the (abstract) superclass `Configuration`.

| Interface (From-To) | Description |
|----|----|
| `getImportConfig` | Methods to get import configurations for a specific campaign. |
| `getExportConfig` | Methods to get export configurations for a specific campaign. |
| `getCampaignConfig` |   |
| `store/retrieveConfig` | Calls DataManagement to store/retrieve configuration data. |

#### MaMa Level 2

##### Import Handler (Whitebox)

![](images/building-block-view/mama-5-importHandler.png)

**Rationale**: This is (again) based upon *functional decomposition* of the generic import process.

**Contained Blackboxes:**

| Element | Description |
|----|----|
| `Receiver` | Receives data from partners or mandators via the ImportData port. |
| `ImportErrorHandler`  | Handles the various possible errors during import. With severe errors, import is stopped. Many (especially record or object level) errors are recoverable - these will be logged, eventually the administrator is notified.  |
| `ImportData` (Port) | Connection to the outside world - via ftp and http, usually transmitted via VPN. |
| `FileArchiver` | Non-erasable archive where all imported files are kept for auditability. |
| `FileFilter` | Various filter operations, like decrypt, unzip etc. |
| `Validator` | Checks files, records (collections of strings) and client objects for validity. |
| `UnMarshaller` | Creates Java objects from collections of strings by using reflection magic. You don’t want to know all the dirty details of this component. |

#### MaMa Level 3

##### Receiver (Whitebox)

![](images/building-block-view/mama-5-receiver-level-3.png)

**Rationale**: We have to admit that this structure just evolved out of a number of prototypes. A more functional oriented design would most likely improve understandability, but we never refactored the code into that direction due to different priorities.

**Contained Blackboxes:**

| Element | Description |
|----|----|
| `Directory` or `WebService` or `Message` - `Listener` | Components that listen for input of specific kinds, e.g. the `DirectoryListener` watches for new files to appear in certain directories, (configurable) either in a local or remote file system. |
| `FileProcessor` | Completely handles input files, calls all required operations to be performed on the file (archive, unzip, decrypt etc.). A big mess of spaghetti code - you don’t want to look at it… |
| `FileToRecordSplitter` | Depending on configuration, creates a collection of records from the imported file. Most often a record is represented by a single row/line within the file, but sometimes several lines from the file have to be combined. |

### NFDI4Earth

The detailed description of the NFDI4Earth architecture is done by using a **blackbox–whitebox approach** that describes the major aim, the main functionalities and interfaces of the services as seen by the outward facing properties first (blackbox), e.g., user perspective, and then provides details on the (inner) solutions, e.g., service components, implementations (whitebox).

#### Whitebox Overall System

The NFDI4Earth software architecture provides two services that serve as entry points to several linked NFDI4Earth and community-developed services: the **OneStop4All** as human-readable interactive user interface and the **Knowledge Hub** as machine-interpretable interface.

![Figure 2: the NFDI4Earth software architecture as hexagonal clusters — NFDI4Earth-developed, community and basic services, coloured by the research-data-management capability each covers; the centre cell numbers the five developed services](images/building-block-view/nfdi4earth-02-software-architecture.png)

##### Blackbox Knowledge Hub

The Knowledge Hub serves as one major backend service of NFDI4Earth. It integrates metadata about ESS resources and is accessed via an API.

|   |   |
|----|----|
| **Problem** | Research products from the Earth System Sciences (ESS) are increasingly difficult to find. There is a need for tools that automate their discovery. ‘Research products’ is used here as a catch-all term that includes 1) datasets, 2) services, 3) tools, 4) vocabularies, 5) reports, 6) scientific papers, and 7) peer reviews, etc. |
| **Innovations** | • Structured and interlinked metadata for ESS resources produced in NFDI4Earth or relevant for the NFDI4Earth. These ESS resources can be any research product listed above, but also an article of the Living Handbook, or an educational material from the EduTrain. We use RDF (Resource Description Framework) as an encoding format.<br>• Structured and interlinked metadata for ESS resources hosted by NFDI4Earth partners.<br>• NFDI4Earth label — compiled based on the available metadata — as an indicator of the extent to which services are FAIR, and in particular, the degree of interoperability of the services. |
| **Users** | • **Consumers**: people who have skills in programmatic data access (i.e., they are able to program a short snippet of code in a programming language to retrieve data).<br>• **Producers**: these create/edit metadata for the Knowledge Hub. They may have programming skills (in which case they create/edit metadata, e.g., harvest, via the API of the Knowledge Hub) or have no programming skills (in which case they do the creation/editing via a user interface). |
| **Interface(s)** | SPARQL API |
| **Unit of adoption** | Individuals |

The Knowledge Hub is available at knowledgehub.nfdi4earth.de.

##### Blackbox OneStop4All

The NFDI4Earth OneStop4All is the primary visual and user-friendly NFDI4Earth access point.

|   |   |
|----|----|
| **Challenges** | Research products from the ESS community are diverse and increasingly difficult to find. There is thus a need for platforms that efficiently organize the access to ESS resources, in particular quality-assured resources. These platforms should be:<br>• User-friendly and easy-to-use, taking specific user characteristics and needs into account<br>• Flexible enough to integrate future RDM services (e.g., address multidisciplinary use cases with other NFDIs, link to EOSC services). |
| **Innovations** | • Central search on NFDI4Earth resources and distributed sources, including relevant governmental, research and other open data sources<br>• Innovative user interfaces to explore the linked ESS resources that adapt to the needs of different user groups<br>• Intelligent functionality to connect Living Handbook information for registered resources<br>• Seamless transition from machine-based to human-based support<br>• A community tool fostering the sharing of high-quality information and resources |
| **Users** | We envision the following types of primary users:<br>• Users, who are looking for ESS research and ESS RDM information, e.g., events, networks<br>• Users, who are looking for support, e.g., on NFDI4Earth tools or on how to use NFDI4Earth services<br>• Users, who want to offer information/research products<br>• Users, who want to provide feedback on the content |
| **Interface(s)** | User interface |
| **Unit of adoption** | Individuals |

The NFDI4Earth OneStop4All is available at onestop4all.nfdi4earth.de.

##### Blackbox EduTrain

The EduTrain provides a comprehensive overview on existing education and training material and provides FAIR, open, ready-to-use modular course material that are developed by the EduTrain team based on the community’s needs.

|   |   |
|----|----|
| **Problem** | A lack of FAIR and open educational resources is one of the biggest obstacles to scientific activities. Although substantial effort has already been put into developing Open Educational Resources (OERs), many issues still exist, e.g., peer-reviewing the content, maintenance responsibility, quality control, management, and lack of funding for the development and maintenance. Another major problem is that most existing FAIR principles and Open Science materials are generic. At the same time, ESS-specific materials that outline adapting the FAIR principles and Open Science concepts are highly needed but mainly missing.^(1) |
| **Innovations** | • Development and maintenance of OERs and curriculum based on regular educational needs assessment of the ESS community<br>• Continuous collection and evaluation of existing OERs in research data management tailored for ESS, spatio-temporal data literacy, and spatio-temporal data science<br>• Funding the development of new open-licensed materials to meet the educational needs of the ESS community by publishing calls for educational pilots<br>• Development of target group-specific curricula |
| **Users** | • Scientists, ranging from early-career researchers (Ph.D. students, Post-Docs) to experienced senior scientists and professors<br>• Master students<br>• Bachelor students<br>• Educators and training professionals (e.g., professors, lecturers, teaching assistants) |
| **Interface(s)** | User interface |
| **Unit of adoption** | • Individuals<br>• Higher education institutions<br>• Research centres |

The EduTrain Service is available at edutrain.nfdi4earth.de.

##### Blackbox Living Handbook

The Living Handbook provides an interactive Web-based documentation for all aspects related to the NFDI4Earth, its services and outcomes.

|   |   |
|----|----|
| **Problem** | Many researchers, societies, funding agencies, companies, authorities, or the interested public are not familiar with each aspect of the NFDI4Earth, its services, or ESS research data in general. A core service with overview documents of such topics is, hence, required. The various user needs, and prior knowledges must be reflected in these documents, i.e., these must provide a flexible granularity, from being brief and informal to being comprehensive and detailed. |
| **Innovations** | • Structuring and harmonizing all aspects of NFDI4Earth as well as ESS related information from different, also previously unpublished, sources.<br>• Curate and present information about the NFDI4Earth as a collection of edited, inter-linked, human-readable documents of various types (documentation, report, article, manual, tutorial, ed-op, etc.) that are externally linked with general ESS resources.<br>• Compilation of documents tailored to the different proficiency levels and backgrounds of readers by a combination of automatic re-combination and re-arrangement of the document’s elements. |
| **Users** | • **Consumers**: Users with interest in NFDI4Earth, NFDI or else ESS related information, data, services, concepts, software etc. We expect users with a high variety in their backgrounds and prior knowledge.<br>• **Editors/authors**: Persons that provide and regularly quality check the LHB contents. |
| **Interface(s)** | User interface |
| **Unit of adoption** | The LHB is beneficial to, e.g.:<br>• Researchers as a manual how to use NFDI4Earth and related external products and to learn what the scope of the NFDI4Earth and its services are.<br>• Scientific and professional societies as a place to refer their members as a resource for ESS data related topics.<br>• Funding agencies to understand how researchers are using and providing ESS data<br>• Authorities to get and provide information about ESS data<br>• The interested public as the first stop to find ESS related information |

The Living Handbook is managed in the NFDI4Earth GitLab.

##### Blackbox User Support

The User Support Network provides distributed, cross-institutional user support based on the services of the existing partner institutions’ services and the upcoming NFDI4Earth innovations.

|   |   |
|----|----|
| **Challenges** | Research data services from the Earth system sciences community are diverse and until now mainly directed to a smaller community, e.g., an institute. We work on a structure in the USN that allows to map the different resources and to access them. The USN will also evaluate if an open community support system (like Stack Overflow) will be of value next to the institutional RDM support of the USN team. To work on that evaluation, we need a solid idea of what kind of user questions are asking, which we expect to get by running the ticketing system. |
| **Innovations** | • Single point of access to a national expert pool offering individual support for ESS RDM problems for all phases of the data lifecycle<br>• Collection, harmonization and provision of expert knowledge based on institutional experience, e.g., via Living Handbook<br>• Creation of standard operation procedures (SOPs) for user support |
| **Users** | We envision the following types of primary users:<br>• Users, who are looking for general information, e.g., on NFDI4Earth tools or on how to use NFDI4Earth services<br>• Users, who are looking for support in ESS research data management (RDM) |
| **Interface(s)** | User interface |
| **Unit of adoption** | • Individuals<br>• Research institutions |

The User Support Network can be contacted via onestop4all.nfdi4earth.de/?support.

#### Whitebox NFDI4Earth-developed Services

Here, we describe the implementation solutions for the NFDI4Earth-developed services and the NFDI4Earth-funded Community Software.

##### Whitebox Knowledge Hub

The NFDI4Earth Knowledge Hub consists of three building blocks to harvest, process and provide metadata.

The **pre-processing scripts** mainly provide pipelines to harvest data sources or populate manually collected metadata, map metadata to the NFDI4Earth schemas and add/update the harmonised metadata in the data management system. These scripts are written in Python and provided as open-source in the NFDI4Earth GitLab.

Through the use of a **data management system** that stores all manually-created and harvested metadata, the NFDI4Earth software architecture supports the management and provision of FAIR digital objects.

The **triple store** stores all metadata as semantically-enriched metadata in RDF (Resource Description Framework) and is accessible through a SPARQL API.

The implementation of the data management system and the triple store happens in NFDI4Earth through open-source software: **Cordra** as the data management system and **Jena Fuseki** as the triple store.

![Figure 3: whitebox Knowledge Hub — Python pre-processing scripts publish metadata as JSON-LD over REST into the Cordra data management system, which synchronizes triples into a Jena triple store exposed through SPARQL](images/building-block-view/nfdi4earth-03-whitebox-knowledge-hub.png)

The NFDI4Earth Ontology is available at nfdi4earth.de/ontology. The Ontology is iteratively developed in the open Knowledge Hub working group.

The Knowledge Hub source code is managed in the NFDI4Earth GitLab. Developments, e.g., harvester implementations, are coordinated across the products in the NFDI4Earth developer meeting.

##### Whitebox OneStop4All

The OneStop4All provides the Web frame for all NFDI4Earth user interface (UI) services. Thus, the OneStop4All links or embeds the EduTrain learn management system and the Living Handbook user interfaces with respect to a user-friendly navigation and a common look-and-feel for all NFDI4Earth UI services and provides access to the User Support Network via Web form. By doing so, the OneStop4All does not provide the exclusive, but an additional access point for all other NFDI4Earth services with user interfaces. The central search on all NFDI4Earth resources provides the core functionality of the OneStop4All.

The OneStop4All is implemented as a custom solution — built on the **Open Pioneer Trails** framework from 52°North (React, Chakra UI, Vite, pnpm), and split into three components: a *frontend* serving the user interface, an *index* that mirrors Knowledge Hub data into Apache Solr, and a *harvester* that pulls from the Knowledge Hub’s triple store over SPARQL and feeds the index.

![Figure 4: whitebox OneStop4All — central login, central search and a content management UI sit above EduTrain, the Living Handbook and User Support; the Living Handbook is embedded, the other two are linked](images/building-block-view/nfdi4earth-04-whitebox-onestop4all.png)

OneStop4All source code is managed in the NFDI4Earth GitLab. Developments are coordinated across the products in the NFDI4Earth developer meeting.

#### Whitebox NFDI4Earth-funded Community Software

The NFDI4Earth-funded community software includes NFDI4Earth Pilots and Incubators.

##### Blackbox NFDI4Earth Pilots

The NFDI4Earth Earth System Science (ESS) Pilots are small projects from various disciplines of the ESS community usually lasting for one year. Pilots are used to assess and define requirements in other task areas and promising results will be integrated into the NFDI4Earth infrastructure.

|   |   |
|----|----|
| **Problem** | To achieve acceptance and adoption of the community as well as a cultural change, NFDI4Earth must not implement top-down solutions but involve ideas and existing tools from the research community. Different domains of ESS face different challenges in interoperability, standardization of data, methods and workflows. Expertise and technologies are existent but need further development to meet domain specific requirements and often lack transferability for usage beyond a small user group. |
| **Innovations** | • Agile projects that directly reflect researchers’ needs in data management and implement novel solutions for research data management<br>• Bottom-up innovation scouts for other Task Areas of NFDI4Earth<br>• Focus on transferability of results and enhancement of technologies to make use of existing resources and foster community driven design of NFDI4Earth |
| **Users** | The target community are researchers from the ESS community working on tools that enhance research data management. The solutions implemented from the pilots are targeted to the respective scientific community. |
| **Interface(s)** | Depending on the individual pilot proposals |
| **Unit of adoption** | • NFDI4Earth includes pilots’ results into their infrastructure<br>• User communities of different domains that adopt the newly developed tools by pilots |

As the pilots provide individual solutions, we don’t include the whitebox description here. NFDI4Earth Pilots are available in the NFDI4Earth GitLab.

### status.arc42.org

#### Whitebox Overall System

![Building blocks](images/building-block-view/status-05-building-blocks.png)

| Element | Responsibility | Code |
|----|----|----|
| main | Go requires a `main` func as the application’s entry point. |   |
| api gateway | An HTTP server with a fixed set of routes, called from the public website. Dispatches to the domain layer and returns plain HTML to the static site (or other formats, via a technical API still in planning). | `internal/api` |
| domain | Core functionality: coordinates the various subsystems and collects results. |   |
| types | A few data types and structures shared by other parts, extracted from the domain to avoid circular dependencies. |   |
| github | Wrapper for the public GitHub GraphQL API. Queries repository info — open issues, bugs, pull requests — for each site. |   |
| database | Wrapper for Turso, an SQLite clone running in the cloud, chosen to avoid operating a dedicated database. |   |
| fly.io | Wrapper for the fly.io API, used to find the server region the application runs in. Not to be confused with the deployment concept in section 7. |   |

#### Availability Monitoring

Availability probing is triggered externally by `cron-job.org` calling `POST /api/probe` on a 15-minute schedule with a bearer token.

The API gateway dispatches the request to `internal/probe`, which measures all monitored properties concurrently, performs 2-of-3 failure confirmation, records results in Turso, and alerts Slack if any site is `down`.

`internal/availability` is the read/write and computation layer: `internal/probe` writes transitions, daily rollups, and heartbeats through it; `internal/api` reads it to compute the status tokens, verdict, and 30-day history shown on the pages.

Runtime storage uses three Turso tables:

- `status_snapshot` — state transitions (`site`, `status`, `changed_at`, `response_ms`, `detail`, `monitor_id` as `vantage`).
- `status_bucket` — daily downtime rollups per site (`site`, `bucket_start`, `bucket_kind='day'`, `downtime_minutes`, `outage_count`).
- `probe_run` — run heartbeat log (`run_at`, `vantage`, `sites_checked`, `duration_ms`).

### Traffic Pursuit Unit

#### 5.1 White Box of TPU

The following figure shows the internal top-level decomposition of the Traffic Pursuit Unit. The decomposition is mainly driven by the deployment of these top-level building blocks to different hardware. Note that the blue boxes are pure software blocks, while the white one is still a mixture of hardware and software functionality.

![Fig. 5.1: TPU Level 1 — White Box TPU](images/building-block-view/tpu-05_1-whitebox-tpu.jpg)

##### 1. MeasuringUnit

is responsible for all measurements (speed, time, GPS data, temperature, pursuit data) and for the calculation and storing of all legally relevant data. It can run standalone, without being attached to the VideoUnit, doing simple pursuits without video. In this case it implements an own simple user interface by means of a keyboard with alphanumeric display.

##### 2. VideoUnit

controls the operation of the MeasuringUnit (when it is not operating standalone). It collects all current data from the MeasuringUnit, formats it and dispatches it to the UserInserter and the LegalInserter for display.

It also implements the graphical user interface and the functionality for creating, storing and managing videos.

By communicating with the PowerControl module it performs a safe shutdown when ignition is being turned off.

##### 3. VideoSubsystem

summarizes all hardware and software functionality running on the video boards. It handles all video operations from incoming video frames to their display on the screen including all transitions between analog and digital video signals. It contains the codec that compresses the video stream from recording and decodes recorded videoclips for playback.

##### 4. PowerControl

is responsible for monitoring of the ignition state, in order to support a regular shutdown of the Linux system. After the shutdown the TPU can safely be powered off to prevent it from draining the battery of the car. When the ignition is being turned off, this component communicates this fact to the VideoUnit in order to request shutdown, and waits for the information that the system is safely shut down. Then it powers off the TPU.

##### Important Interfaces

**MeasuringUnit-If**

This interface provides all functionality to control and access the measuring functionality of the MeasuringUnit. It is implemented by remote procedure call, and can be accessed as well internally as externally by another node.

This functionality encompasses:

- operational control: setting the desired operation state of the MeasuringUnit (Idle, Calibrating, Measuring)
- status query
- reception of measuring data on a periodic base
  - current time as received by GPS
  - voltage and temperature of the unit
  - current speed
  - pursuit measurements in case of performing a pursuit
  - calibration status in case of performing a calibration
- performing and managing pursuits
- retrieving or printout of calibration and pursuit records

#### 5.2 White Boxes Level 2

##### 1. MeasuringUnit

The following figure shows the internal structure of the MeasuringUnit.

![Fig. 5.2: White Box Measuring Unit](images/building-block-view/tpu-05_2-whitebox-measuring-unit.jpg)

**1.1 MuServices**

contains the services offered by the MeasuringUnit and offers these via an RPC interface. These services are:

- deliver periodic updates of environmental and measuring data
- perform a pursuit
- perform an automatic calibration
- perform a manual calibration
- print pursuit protocol
- print calibration data

**1.2 Pursuit**

implements the operational logic, all calculations and storage of the data of a pursuit.

**1.3 Calibrate**

implements all functions to perform an automatic calibration and to permanently check the validity of the current calibration data.

**1.4 PrintService**

handles layouting and formatting of documents describing pursuits or calibrations and renders these according to the type of the connected printers. Implements a print queue to print the documents out to the attached printer.

**1.5 SimpleTPU**

implements the user interface and control logic to run a TPU without video functionality based only on the hardware and software of the MeasuringUnit.

**1.6 Config**

contains all configuration data concerning the behaviour and the legal parameters for the measurements.

**1.7 MuInit**

runs only once to initialize and start up all services within the MeasuringUnit.

##### 2. VideoUnit

The following figure shows the internal structure of the VideoUnit.

![Fig. 5.3: White Box Video Unit](images/building-block-view/tpu-05_3-whitebox-video-unit.jpg)

The VideoUnit supports the Core TPU Processes (shown in pink in the above picture) with a set of autonomous technical services which control and monitor the various hardware units, i.e. the MeasuringUnit, the cameras, the VideoInserters, the DVR and the PowerControl.

All these services are implemented as concurrent processes initialized by TPU-Init.

**2.1 Core TPU Processes**

implements the processes of the Traffic Pursuit Unit as shown as use cases in chapter 1.1, from configuration through measuring to presenting the results of the pursuit.

**2.2 TPU-Init**

starts up all modules running within the VideoUnit. It opens the communication channels to the MeasuringUnit, the VideoSubsystem, the cameras and the PowerControl, establishes the communication to the devices and brings the whole system into a defined start state.

**2.3 MuProxy**

handles all communication to the MeasuringUnit. It provides commands to completely control the MeasuringUnit. It receives regular updates of all data acquired by the MeasuringUnit and caches them, so that the newest values can quickly be retrieved. Whenever an update arrives it sends an event to the VideoUI, so that the current application will be notified.

**2.4 VideoUI**

offers a user interface toolkit based on forms that are displayed on the UserInserter. It offers a predefined set of forms that are made up of arrangements of data fields and buttons, and a set of selection functions and editing functions for these fields. The toolkit implements the concept of a stacked UI.

**2.5 DataSynchronizer**

receives Distance Per Frame records at a speed of 25 units per second from the MeasuringUnit. It combines this data with the Pursuit Step (once per second) and formats the output for the LegalInserter. It feeds this data to the LegalInserter by taking care that the inserter is neither overrun nor underrun.

When a video is started or finished, this component coordinates the operations of the components NFKFiles, LegalInserter, PursuitData and DVR.

**2.6 PursuitData**

stores the Pursuit Step per second combined with the current RecordingTimestamp to the Pursuit Step File. It also offers functions for reading such a file step by step, in order to replay the stored information on the UserInserter aligned to the video recording. This file will become part of the Pursuit File, created by TPU-Files.

**2.7 TPU-Files**

manages all Pursuit Files created by the TPU and takes care of the available disk space. It creates the files for recording and checks that they do not exceed configured limits or leave insufficient free disk space. When a USB stick is inserted, it copies as much as possible of the not yet copied Pursuit Files to the stick. Just before copying, it creates the Pursuit File by combining the video, the Pursuit Step File and the printout. When disk space runs low, it deletes those files that already have been copied to a USB stick.

**2.8 DVR**

The DVR component is responsible for video recording and playback. When not recording, it holds a configurable ring buffer of the current video in memory, that can be prepended to a video on recording start. On recording it keeps a counter of the current frame that can subsequently be used to identify and directly access any frame on playback.

**2.9 VideoControl**

starts and initializes the two InserterControls (i.e. the UserInserterControl and the LegalInserterControl) and offers functions to control their operation, including camera selection or muting video input.

**2.10 InserterControl**

Exists as two instances, as explained in VideoControl. It implements the communication protocol to the two video inserters (i.e. the UserInserterControl and the LegalInserterControl). It offers functions to compose telegrams, and formats and transmits them to the corresponding inserter. It receives and parses acknowledge telegrams from the VideoSubsystem and throttles transmission in order to limit the count of unacknowledged telegrams and prevent the inserter from being overrun.

**2.11 CameraControl**

offers all functions to control a zoom camera. It continuously communicates to the camera to acquire its operation status, and can tell when a zoom operation has successfully been completed.

**2.12 PowerGuard**

receives the power off signal from PowerControl and waits for TPU-Files to signal a safe shutdown.

##### 3. VideoSubsystem

The following figure shows the internal structure of the VideoSubsystem. Note that the green building blocks are pure hardware functionality whereas the blue ones are software modules.

![Fig. 5.4: White Box Video Subsystem](images/building-block-view/tpu-05_4-whitebox-video-subsystem.jpg)

**3.1 HWUserInserter**

models the hardware functionality of the UserInserter node. It receives video frames from various sources and augments them by inserting text according to the controls from the UserInserter.

**3.2 UserInserter**

augments the video stream by inserting text and renders it for the display. This text is only shown to the police officer and is not stored in the videofile. Depending on the current operating mode, this component displays graphical elements for the management user interface or it shows current state information. The latter contains all relevant current information for the police officer. This information is displayed in a big font for good readability. This data contains: date and time, current speed, available satellites, free storage info for the harddisk and the USB stick, information of active copy operations to the USB stick. During a pursuit, additionally the time and the length of the pursuit and the current maximum violation is displayed.

**3.3 HWLegalInserter**

models the hardware functionality of the LegalInserter node. It receives video frames from various sources and augments them by inserting text according to the controls from the LegalInserter.

**3.4 LegalInserter**

Similar to the UserInserter this component also augments the video stream with text, but this information is stored in the video file and not only displayed on the screen. Contrary to the UserInserter the text is in a small font at the bottom of the display, to avoid obscuring any relevant parts of the videos. This text line contains all data necessary for legal evidence: a frame counter, date and time, current speed, the amount of time elapsed since the start of the pursuit, the current length of the pursuit, the distance covered during one frame, the zoom factor of the video camera and the GPS coordinates.

**3.5 VideoCodec**

models the functionality of the HW codec. It transforms the incoming video frames into a digital stream that is captured by the VideoUnit on the PC board. In the opposite direction it accepts digital streams and transforms them into a video stream to be displayed.

#### 5.3 White Boxes Level 3

##### White Box of 1.2: Pursuit

The building block Pursuit is decomposed into the key entities of the pursuit. These building blocks are already small enough to be implemented via C++ classes.

![Fig. 5.5: White Box Pursuit](images/building-block-view/tpu-05_5-whitebox-pursuit.jpg)

Here is one of the header files in C++ — *Fig. 5.6: C++ Header File*:

```
class StoreStep
{
public:
    USHORT delta;

    void SetCM(USHORT cm) { delta = cm; }
    USHORT GetCM() { return delta; }
    USHORT GetSpeed() { return CalcSpeedCMS(delta, 1L); }
};
```

##### White Box of 1.3: Calibrate

The building block Calibrate contains six threads (shown as “active classes” with a class symbol with parallel lines).

Data are collected concurrently from the speedometer and the GPS. It compares the two and checks their consistency all the time.

![Fig. 5.7: White Box Calibrate](images/building-block-view/tpu-05_7-whitebox-calibrate.jpg)

### UBA-SNS (Semantic Network Service)

#### Whitebox overall system

![Building block view overall system](images/building-block-view/uba-sns-building_block_view.jpg)

| Subsystem | Description | Source code |
|----|----|----|
| Caddy reverse proxy | Central entry point to the SNS system. Dispatches to the respective subsystem. Access to the reverse proxy is encrypted via HTTPS. The reverse proxy performs SSL offloading. Communication with the subsystems is then unencrypted. |   |
| UMTHES | Environmental thesaurus with about 12,000 descriptors (keywords) and about 40,000 non-descriptors (access vocabulary, German and English). | <https://github.com/innoq/iqvoc_umt> |
| Chronicle | Environmental Chronicle with about 4,000 entries on environmental events. | <https://github.com/innoq/iqvoc_chronicle> |
| Portal | Simple CMS and landing page of the SNS system. Markdown files are created in the portal’s version control using the GitHub editor. The portal application handles the transformation of Markdown into HTML format. | <https://github.com/innoq/sns_portal> |
| PostgreSQL DBMS | Relational database management system (UMTHES & Chronicle) |   |

#### Level 2

##### Whitebox UMTHES

![Whitebox UMTHES](images/building-block-view/uba-sns-building_block_umthes.jpg)

### WirSchiffenDas

The whitebox of the subsystem Analysis shows the six services, PostgreSQL, Kafka, the provided and required interfaces and the six REST edges protected by circuit breakers; the legend gives the colour coding (yellow = process-local runtime state, green = message channel, grey = stateless) and the origin of the technologies (OSS / in-house).

![Building block view level 2: whitebox subsystem Analysis with interfaces, circuit breaker edges and colour legend](images/building-block-view/wirschiffendas-building-block-view-level2.png)

#### Whitebox Analysis Subsystem

| Building block | Responsibility | Dependencies |
|----|----|----|
| Coordinator | Config check, `runId`, anchor start, retry entry point, simulation proxy, run projection, overall, SSE | Config service, Fluids, Kafka; for simulation all algorithm services |
| Config service | CRUD and persistence of the engine configurations | PostgreSQL |
| Fluids | Analysis of Oil, Fuel and Cooling System; start of Drivetrain and Mechanical | Drivetrain, Mechanical, Kafka |
| Drivetrain | Analysis of Power Transmission and Gearbox Options; completion report to EMS | EMS, Kafka |
| Mechanical | Analysis of Starting System, Auxiliary PTO, Mounting and Exhaust System; completion report to EMS | EMS, Kafka |
| EMS | Fan-in of Drivetrain and Mechanical; analysis of Engine Management and Monitoring/Control System; invalidation of outdated attempts | Kafka |

Each interface of the diagram is exactly one contract in `analysis/libs/shared/src/contracts/`. The provider implements it with `implements`, the consumer knows only the contract and receives the implementation via an injection token.

| Interface (diagram) | Contract (`@shared/contracts`) | Provided (code) | Required (code, injection token) | OpenAPI |
|----|----|----|----|----|
| IAnalyze | `analyze.ts`: `IAnalyze` | `FluidsController`, `DrivetrainController`, `MechanicalController`, `EmsController` (`POST /analyze`) | Coordinator `FluidsClient` → `FLUIDS_ANALYZE`; Fluids `DrivetrainClient` → `DRIVETRAIN_ANALYZE`, `MechanicalClient` → `MECHANICAL_ANALYZE`; Drivetrain and Mechanical `EmsClient` → `EMS_ANALYZE` | `api/{fluids,drivetrain,mechanical,ems}.openapi.json` |
| IConfig | `config.ts`: `IConfig`, subset `IConfigLookup` | `ConfigController` (`/configs`) | React UI (CRUD); Coordinator `ConfigClient` → `CONFIG_LOOKUP` (only `getConfig`) | `api/config.openapi.json` |
| ISimulation | `simulation.ts`: `ISimulation`, `ISimulationClient` | `SimulationController` in `@shared` (`/simulation/status\|down\|up`) | Coordinator `SimulationClient` → `SIMULATION_CLIENT` | `api/{fluids,drivetrain,mechanical,ems}.openapi.json` |
| IAnalysis | `analysis.ts`: `IAnalysis` | Coordinator `AnalysisController` (`POST /analysis/start`, `POST /analysis/:runId/retry/:cluster`) | React UI | `api/coordinator.openapi.json` |
| IStream | `analysis.ts`: `IStream` | `AnalysisController.stream` (SSE `/analysis/:runId/stream`) | React UI | `api/coordinator.openapi.json` |
| ISimulationProxy | `analysis.ts`: `ISimulationProxy` | Coordinator `SimulationController` (`/simulation/statuses`, `/simulation/:cluster/down\|up`) | React UI | `api/coordinator.openapi.json` |
| IStatusEvents | `events.ts`: `IStatusEvents`; publisher `IEventPublisher` | `EventController.onStatusEvent` (Coordinator, EMS) | `emitStatus` via `EVENT_PUBLISHER` (`KafkaClient`) in all algorithm services, breaker fallbacks, `ClusterGateway` | – (topic contract `TopicContracts`) |
| IResultEvents | `events.ts`: `IResultEvents`; publisher `IEventPublisher` | `EventController.onResultEvent` (Coordinator) | `emitResult` via `EVENT_PUBLISHER` in Fluids, Drivetrain, Mechanical, EMS | – (topic contract `TopicContracts`) |
| IRetryCommands | `events.ts`: `IRetryCommands`; publisher `IEventPublisher` | `EventController.onRetryEvent` (Fluids, Drivetrain, Mechanical, EMS) | `emitRetry` via `EVENT_PUBLISHER` in the Coordinator (`ClusterGateway.retry`) | – (topic contract `TopicContracts`) |
