# 3. Context and Scope: real examples

> Source: the arc42 documentation (docs.arc42.org, section 3 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

Section 3 of 11 real systems, as their teams wrote it. They are whole sections, not model answers. The diagrams are part of the examples, so open them.

### biking2

This chapter describes the environment and context of *biking2*: who uses the system, and on which other systems *biking2* depends.

#### Business Context

![Business context](images/context-and-scope/biking-3_1-business-context.png)

**Biker**

A passionate biker uses *biking2* to manage his bikes, milages, tracks and also visual memories (aka images) taken on tours etc. He also wants to embed his tracks as interactive maps on other websites.

**Daily Fratze**

Daily Fratze provides a list of images tagged with certain topics. *biking2* collects all images for a given user tagged with “Theme/Radtour”.

**GPSBabel**

GPSBabel is a command line utility for manipulating GPS related files in various ways. *biking2* uses it to convert TCX into GPX files. The heavy lifting is done by GPSBabel, and the resulting file is managed by *biking2*.

**Arbitrary websites**

The user may want to embed (or brag about) tracks on arbitrary websites. He only wants to paste a link to a track on a website that supports embedded content, to embed a map with the given track.

#### Technical Context

![Technical context](images/context-and-scope/biking-3_2-technical-context.png)

*biking2* is broken into two main components:

**Backend (biking2::api)**

The API runs on a supported application server, using either an embedded container or an external container. It communicates via operating system processes with GPSBabel on the same server.

The connection to *Daily Fratze* is an http based RSS feed. The feed is paginated and provides all images with a given tag, but older images may no longer be available once the owner decides to add a digital expiry.

Furthermore *biking2* provides an oEmbed interface for all tracks stored in the system. Arbitrary websites supporting that protocol can request embeddable content over http knowing only a link to the track, without working against the track or map APIs themselves.

**Frontend (biking2::spa and biking2::bikingFX)**

The frontend is implemented with two different components; `biking2::spa` (a Single Page Application) is part of this package. The SPA runs in any modern web browser and communicates via http with the API.

| Business interface            | Channel                                  |
|-------------------------------|------------------------------------------|
| Format conversions            | System processes, command line interface |
| Collection of biking pictures | RSS feed over Internet (http)            |
| Embeddable content            | oEmbed format over Internet (http)       |
| API for business functions    | Internet (http)                          |

### docToolchain v4

docToolchain sits between documentation authors (human and AI) and their audiences. Authors write AsciiDoc sources in a version-controlled repository; docToolchain processes these sources and delivers the output to readers. In v4, LLM agents become first-class users of the system via daCLI’s MCP server.

#### Business Context

![Business context diagram: docToolchain v4 with authors, DevOps engineers, readers, LLM agents, ecosystem tools and external systems](images/context-and-scope/doctoolchain-v4-business-context.png)

| Communication Partner | Input to docToolchain | Output from docToolchain |
|----|----|----|
| Documentation Author | AsciiDoc source files, configuration (`docToolchainConfig.groovy`), CLI commands via `dtcw` | Generated HTML, PDF, DocBook, Reveal.js slides, microsite |
| LLM Agent (via daCLI) | MCP tool calls: `get_structure`, `get_section`, `search`, `update_section`, `insert_content` | Structured section content, metadata, validation results |
| Bausteinsicht | JSONC architecture models, draw.io diagram exports (PNG, PlantUML) | — (consumed as images/includes in AsciiDoc sources) |
| LLM-Prompts | Prompt-guided AsciiDoc output (arc42 chapters, ADRs, quality scenarios) | — (consumed as doc sources) |
| Atlassian Confluence | — | HTML pages with attachments, page hierarchy, labels |
| Atlassian Jira | Issues (via JQL queries), sprint data, custom fields | — |
| Enterprise Architect | UML diagrams (via COM automation, Windows only) | — |
| Git Repository | Commit history, contributor metadata | — |
| Structurizr | Architecture model (DSL files) | — |

#### Technical Context

| External System | Protocol / Interface | Configuration |
|----|----|----|
| daCLI | MCP protocol via stdio. LLMs call 10 tools for document navigation, search, and modification. | `dacli-mcp --docs-root <path>` — points to docToolchain’s `src/docs/` directory. |
| Atlassian Confluence | REST API v1 (Server/Data Center) or v2 (Cloud). HTTPS with Basic Auth or Bearer Token. | `confluence.api`, `confluence.credentials`, `confluence.spaceKey` in config |
| Atlassian Jira | REST API v3 (Cloud) or v1 (Server). HTTPS with Basic Auth or Bearer Token. | `jira.api`, `jira.credentials`, `jira.exports[].jql` in config |
| Enterprise Architect | COM automation via VBScript. Reads `.eap` / `.eapx` project files. | `exportEA.connection`, `exportEA.packageFilter` in config |
| Structurizr | File-based. Parses Structurizr DSL, renders to PlantUML. | `structurizr.workspace.filename` in config |
| Git | Local CLI (`git log`, `git shortlog`). No network access required. | `changelog.dir`, `changelog.cmd` in config |
| AsciiDoctor CLI | External tool (gem/brew/apt), auto-installed by `dtcw` in a pinned version (ADR-6). Processes AsciiDoc to HTML5, PDF, DocBook via CLI batch invocation. | `inputFiles`, `inputPath`, `outputPath` in config |
| Groovy Site Generator | Custom Groovy script replacing jBake. Reads AsciiDoc + Groovy SimpleTemplates, generates static HTML microsite. | `microsite.*` config section (backward-compatible with v3 jBake metadata headers) |

### M&M Data Migration

#### 3.1 Business Context

![Business context of the M&M migration system](images/context-and-scope/fin-mig-03-business-context.png)

##### Brief Description of the External Interfaces

| Interface | Description | Technology |
|----|----|----|
| VSAM data | Four kinds of data (person data, address data, bank data, account data) | Tapes, LTO-1, see section 3.3. |
| Migrated data | According to the object model produced by KOUSYNE \[1\] | The object graph is handed over via a session bean |
| Reports, statistics | During the migration: continuous output of the number of persons migrated. After the migration: output of the number of error records | Console |

*Note on the external interfaces:* in agreement with the client, the error database that has to be built is treated as an **internal** interface.

#### 3.2 Technical (Deployment) Context

The migration will run on two separate servers: a migration server for the actual data migration and for executing the technical and business transformations, and a second one as the database server.

The new system (not shown in the figure) will access the database created by the migration directly. The migration server therefore has to know the future class and table model.

![Deployment context: mainframe, tapes, migration server, database server](images/context-and-scope/fin-mig-03-deployment-context.png)

#### 3.3 Overview of the Input Data (Interfaces)

All input data is delivered on individual LTO-1 tapes, one per kind of data. Each of these tapes holds up to 100 gigabytes. The exact volume of data cannot be specified in advance, because of technical limitations at Fies und Teuer AG.

| Input data | Description |
|----|----|
| Account data | Despite the name, this tape holds the posting and transaction data for all accounts. Variable record format with 5–25 fields, according to FT record type 43. |
| Person data | Master data of the persons and organizations (companies, clubs, foundations, public authorities) served by Fies und Teuer AG. Variable record format with 15–50 fields, according to FT record type 27. |
| Address data | Address and postal data, including information about authorized recipients, town and street details, and details of main and secondary addresses (head offices, branches) for organizations and companies. Variable record format with 5–40 fields, according to FT record type 33. Several records per person are possible. |
| Bank data | Data of external banks (reference accounts and contra accounts of the persons and organizations). Fixed record format, but several records per person are possible. |

\[1\] KOUSYNE is the parallel project building the new Java account system that M&M migrates *into*. The original text introduces the name here without explanation.

### FotoMaX

#### Business Context

FotoMaX maps two different workflows: in standalone mode, all jobs are processed on the client’s premises; in connected mode, jobs are forwarded to external print service providers.

![Business context: end customer, service technician, pitch provider and print provider around the FotoMaX sales unit and portal, with the print provider's order system as the external system](images/context-and-scope/fotomax-bussinesscontext.png)

| Designation | Description |
|----|----|
| End Customer | A person who uses photo printing services via a sales unit and can track them via the portal. |
| Service Technician | An employee of FotoMaX GmbH who performs initial commissioning and maintenance work on Sales Units. |
| Pitch Provider | An employee of the respective pitch provider who performs minor maintenance work on sales units. This includes replenishing printing paper and cartridges of the receipt printer or retrieving orders in standalone mode. In the Connected case, the pitch provider can view orders and check invoices. |
| Print Provider | An employee of the print provider who can view order data and modify orders. |
| Sales Unit | The hardware/software combination set up at a pitch provider to take orders from end customers. |
| Portal | Customer and partner portal via which orders can be tracked. |
| Order System Print | The external system of the print provider to which print orders are forwarded. Each print provider can be expected to have its own system. |
| Billing System / Printing Site | The billing system of the printing site provider, via which print jobs are billed. |

##### Standalone Setup

In standalone mode the sales unit is only connected to a local printer and has no internet connection. All orders are processed and paid for within the premises of the pitch provider. The pitch provider rents both the sales unit and the printer from FotoMaX at a fixed monthly rate. In addition, consumables such as ink and paper are billed according to usage. In addition to printing the ordered items, the sales unit also prints a receipt, which has to be paid by the end customer at the checkout of the pitch provider. FotoMaX is not involved in the actual billing process.

##### Connected Setup

The connected setup allows end customers to place more extensive orders and track them online. In addition, the orders are not executed exclusively on the pitch provider’s premises, but also at a corresponding print provider, on additional products such as mugs, t-shirts or similar articles. In a partially connected setup, the billing is done by the pitch provider.

In a fully connected setup, the orders are then either paid for by EC card or credit card at the device or the customer receives an invoice via e-mail. In this case, the pitch provider is not involved in the billing of an order, but receives a fixed monthly stand fee and a commission on all sales. They can view their earnings at any time via the portal.

#### Technical Context

![Technical context: the Wizard on the sales unit, reached over WPF by technicians and customers and over USB or HTTP by hub and printers, connected to the Angular portal and over HTTP to the print provider's job system](images/context-and-scope/fotomax-technicalcontext.png)

| Element | Description |
|----|----|
| Service Technician | An employee of FotoMaX GmbH, who performs maintenance work on sales units on site. |
| Local Technician | An employee of the respective sales pitch provider, who performs minor maintenance work on sales units. This includes replenishing printing paper and cartridges of the receipt printer or retrieving orders in standalone mode. The wizard’s UI is used to confirm all maintenance tasks. Local technicians have no access to the sales unit’s operating system. |
| End Customer | A person who uses photo printing services through a sales unit, or views order data on the customer management website. |
| Wizard | The software that takes orders and initiates prints either locally or remotely. |
| Hardware Hub | The central control unit via which various hardware components can be addressed. This is used to read images from cameras, USB sticks or memory cards. The connection is made via USB and is standardized for all sales units. |
| Receipt Printer | A thermal printer used to print out receipts for orders that then have to be paid at a cash register. |
| Order Printer | FotoMaX can forward print orders directly to printers of the location provider and thus trigger immediate printing. Printers can be connected via USB or as network printers. |
| Pitch provider | An employee of the pitch provider who can view orders and check invoices. |
| Print provider | An employee of the print provider who can view and, if necessary, change job status and orders. |
| Portal | The web portal that contains customer administration, order administration, and partner administration. |
| Job system | The external system of the respective print provider, to which jobs are forwarded. The connection varies greatly depending on the system and is therefore assumed in simplified form only as HTTPS. |

The hardware is connected to the Wizard via the API of the operating system during a standardized configuration process after the manufacturing of the units. Thus, no special protocols have to be considered. The only exceptions are order printers: when integrated as network printers, those have to be configured separately.

### Heldenhelfer

#### Business Context

![System Context View](images/context-and-scope/heldenhelfer-structurizr-1-SystemLandscape.svg)

**HELD** - The HELD Application that consist of microservices.

##### Actors

**HELD Admin** - An authenticated user who has administrator privileges (*superadmin*) of all HELD applications and clubs. The *HELD Admin* isn’t a member of a club, but is able to change/delete all of them. Even though the actor has *superadmin* privileges, a full access to the data of a club shall not be possible.

**HELD Member** - An authenticated user with no special privileges and no club membership. Because the *HELD Member* has already a keycloak account it would be possible to join clubs without further steps.

**Club Admin** - An authenticated user with a membership of at least one club. In this club the *Club Admin* has administrator privileges to edit this special club. The creator of a club is automatically *Club Admin*.

**Club Member** - An authenticated user who is a member of a club with access to the functions of the club. The *Club Member* has access to all resources of a club, but no privilege to change club specific configuration.

**Unknown** - An unauthenticated user which shall have access to an overview list of all clubs. The user does not have the privileges to see usage data of the clubs. If the *Unknown* wants to join a club a registration to the identity provider is firstly necessary.

##### External Systems

**SCH** - The Smart City Hub applications has for now no direct interface to the HELD Application. If there are some requirements in the future the communication shall be over dedicated Interfaces like for example the *Kafka* Message Queue.

**Monitoring** - The existing monitoring solution of the Smart City Hub cluster shall be used. That are the tools *Grafana*, *Prometheus* and *Loki*.

**IAM** - The Identity- and Accessmanagement solution *Keycloak* of the Smart City Hub shall be used for providing the user a single sign on solution.

### HtmlSanityCheck

_arc42 on this example: This is a very simple example._

#### 3.1 Business Context

![Business context](images/context-and-scope/htmlsc-3-hsc-business-context.png)

| Neighbor | Description |
|----|:---|
| user | documents software with toolchain that generates html. Wants to ensure that links within this HTML are valid. |
| build system | mostly Gradle |
| local HTML files | HtmlSC reads and parses local HTML files and performs sanity checks within those. |
| local image files | HtmlSC checks if linked images exist as (local) files. |
| external web resources | HtmlSC can be configured to optionally check for the existence of external web resources. **Risk**: Due to the nature of web systems and the involved remote network operations, this check might need significant time and might yield invalid results due to network and latency issues. |

#### 3.2 Deployment Context

The following diagram shows the participating computers (nodes) with their technical connections plus the major artifacts of HtmlSC, the hsc-plugin-binary.

![Deployment context](images/context-and-scope/htmlsc-3-deployment-context.png)

| Node / Artifact | Description |
|----|----|
| hsc-development | where development of HtmlSC takes place |
| hsc-plugin-binary | compiled and packaged version of HtmlSC including required dependencies. |
| artifact repository | A global public *cloud* repository for binary artifacts, similar to MavenCentral, the Gradle Plugin Portal or similar. HtmlSC binaries are uploaded to this server. |
| hsc user computer | where arbitrary documentation takes place with html as output formats. |
| build.gradle | Gradle build script configuring (among other things) the HtmlSC plugin to perform the HTML checking. |

### MaMa-CRM

#### 3.1 (Generic) Business Context

Every MaMa instance communicates with a single mandator and one or more partner organizations, like shown in the diagram below. Partners are external service providers, for example printer, mail delivery services, scan services, call-center or internet hosting providers.

![MaMa Generic Business Context (informal)](images/context-and-scope/mama-3-informal-business-context.png)

| Interface / Neighbor system | Exchanged Data |
|----|----|
| Client and campaign master data | (inbound, from mandator) Mandator transfers campaign and client master data to MaMa-CRM.  |
| Final results (outbound, to mandator) | MaMa transfers final campaign results back to mandator. This is the ultimate goal of the campaign.  |
| Status reports | MaMa periodically sends status reports to the mandator and interested partners.  |
| Clarification requests  | Sometimes client data is wrong, outdated or corrupted, so that certain activities within the campaign cannot be executed for this client. In such cases, MaMa sends clarification requests to the mandator: The corresponding client data has to be checked - and returned to MaMa in corrected way or the client is revoked and will not be processed any further by MaMa. |
| Client data (outbound, to partner) | MaMa sends client data to partners, depending on campaign business rules and processing results. MaMa has a distinct interface configured for every partner. |
| Preliminary results (inbound, from partner) | Partners send results of their respective work back to MaMa. This data is called “preliminary results”, as it requires processing and evaluation by MaMa before it can be marked as final. Process logs and partner status report are also transmitted to MaMa via this interface.  |

**Client data (outbound)**

Client data is sent to partners on a “need-to-know” basis to achieve data minimality: Every partner organization gets only the data they absolutely require to fulfill their campaign tasks.

For example, MaMa will not disclose clients’ street address to call centers (they usually get to know name, phone contact and sometimes one or two additional attributes for verification purposes.)

On the other hand, print service providers usually don’t get to know the phone numbers of clients, as the latter is not required to deliver printed letters via postal services.

##### 3.1.1 Formal Business Context

The diagram below contains a more formal version of the context diagram. It includes an `admin` interface, which was left out in the informal version above.

![MaMa Generic Business Context (informal)](images/context-and-scope/mama-3-business-context.png)

The `admin` interface enables MaMa and campaign administrators to perform all required administrative tasks needed to init, configure and operate campaigns.

##### 3.1.2 Specific Business Context: Mobile Phone Contract Modification

The following diagram details the example already shown in section 1.1.1.

![Mobile Phone Example Context](images/context-and-scope/mama-3-telco-sample-context.png)

The data flows are detailed (in excerpts!) in the following table:

| Neighbor System  | Exchanged Data | Format |
|----|----|----|
| Mandator (inbound) | Client Master Data: Name, Address, Contact, Contract, Tariff. Once for every client in the campaign, second as response to clarification requests.  | Zip-compressed CSV, via sftp (mandator uploads)  |
| Mandator (outbound) | Final results: ID, tariff and contract details for every client who accepted the contract modification proposal  | Zip-compressed CSV over sftp, MaMa uploads |
| Mandator (outbound) | Clarification request | —– “ —– |
| Print Service Provider (outbound) | Print Data: Name, Address, parts of contract and tariff.  | Zip-compressed, PGP-encrypted CSV via http upload |
| …  | …  | … |

**Mapping of Attributes to CSV-Fields**

For every instance of MaMa, the mapping of data attributes to fields/records in data transmissions has to be specified in detail. This is done by a domain specific language

#### 3.2 Technical / Deployment Context

MaMa instances are supposed to run distinct virtual machines (whereas certain \[1\] mandators or campaigns require instances to be deployed on their own physical hardware - which results in significantly higher campaign costs.)

The following diagram gives a schematic overview of the typical MaMa deployment setup.

![Typical MaMa Deployment Context](images/context-and-scope/mama-3-typical-deployment-context.png)

| Element  | Description |
|----|----|
| «Instance» MaMa | A distinct instance of MaMa, running a specific campaign (connected to a single mandator and a number of campaign-specific partner organizations) |
| InDAC Hardware | Physical server (Dell, HP or similar), located on InDAC premises. Running RHE Linux and a virtualization environment (not shown in diagram) |
| «Category» Mandator  | For every MaMa instance there is one distinct mandator. |
| «Category» Partner   | For every MaMa instance there might be several different partner organizations, each one having a distinct communication channel. |
| «Instance» Database  | Every MaMa instance has its own database instance, usually within the same virtual machine. |
| Linux VM | Virtualized (RHE) Linux environment. Configured to disallow unwanted external access (e.g. ssh only allowed from within InDAC)  |

\[1\] Some mandators with extremely high security requirements negotiated their own distinct physical hardware for their MaMa instance(s).

### NFDI4Earth

Today, there are numerous scattered and heterogeneous services supporting RDM in ESS. Some of them are project-based and do not have a long-term perspective or are not openly available to all researchers. In addition, the implementation of RDM concepts, FAIR principles and related concepts differ among researchers, institutions, and disciplines. NFDI4Earth contributes to aligning existing and emerging RDM services along FAIR and Openness principles and to working towards a unifying and long-term perspective for services. Thus, NFDI4Earth targets the consolidation and harmonization of research data-related services in ESS and linking these services into the NFDI4Earth software architecture.

The development of the NFDI4Earth architecture is supported and influenced by several external drivers. For instance, the architecture reuses / integrates well-known and accepted existing services, components, and resources from the ESS community and infrastructure providers. Moreover, the NFDI4Earth architecture benefits and contributes to the activities of the national research data infrastructure (NFDI) in case of 1) consuming / integrating NFDI basic services and 2) developing strategies for reusing / integrating services across NFDI consortia.

#### Out of scope

The following aspects are beyond the scope of the NFDI4Earth Software Architecture:

- **Guarantee for availability and functional correctness of integrated services.** NFDI4Earth cannot ensure availability and functional correctness of integrated services. However, existing information on both aspects will be made available for the users.
- **Correctness of harvested or linked (meta)data.** Harvested or linked (meta)data are provided as-is by referencing the data source and information on curation / quality assurance when available.
- **Completeness of harvested or linked (meta)data.** NFDI4Earth integrates existing services with no claim to completeness.
- **Up-to-dateness of information.** NFDI4Earth will systematically evaluate several information during the project period. Due to the amount of harvested and provided information, NFDI4Earth will apply different strategies for the different resource types and data sources, e.g., a community approach to update or to notify needs for information update for exclusively provided (within NFDI4Earth manually collected) information.
- **Compliance for specifications and standards.** NFDI4Earth will not check compliance for external sources, but will provide existing information from the providers.
- **Business and operational models and sustainability for existing (external) project-based ESS services after funding.** NFDI4Earth will not host and maintain all existing (external) ESS services after the end of the services’ project periods, but will first evaluate a proposed service against relevant functional and non-functional requirements.

### status.arc42.org

![Business context](images/context-and-scope/status-03-context.png)

| Element | Responsibility | Code |
|----|----|----|
| Plausible.io | Web analytics SaaS platform; counts visitors and pageviews. | `/internal/plausible` |
| Fly.io | Cloud platform where status.arc42.org is deployed and executed. Also queried for the current server region via its API. | `/internal/fly` |
| GitHub | Hosts every arc42 repository. Its GraphQL API returns bug and issue counts and other repository info. | `/internal/github` |
| Slack | Notification service. Sends a message to a configured channel when an availability check fails for a monitored site. | `/internal/slack` |
| Turso Database | Cloud-hosted, multi-instance SQLite database. Stores availability snapshots, daily buckets, probe-run heartbeats, and application startup times. | `/internal/database` |
| cron-job.org | External cron trigger. Calls `POST /api/probe` every 15 minutes with a bearer token, driving availability probing and keeping the Fly.io machine warm. | `/internal/api`, `/internal/probe` |

### Traffic Pursuit Unit

#### 3.1 Business Context

The following figure shows the major inputs and outputs of the Traffic Pursuit Unit — the human users as well as the technical environment (sensors, cameras, …).

![Fig. 3.1: TPU Business Context](images/context-and-scope/tpu-03_1-business-context.jpg)

#### 3.2 Technical Context

The following picture shows the complete TPU hardware.

![Fig. 3.2: TPU — The Complete Device](images/context-and-scope/tpu-03_2-complete-device.jpg)

The technical context diagram shows the channels linked to the TPU hardware (as UML stereotypes in `<<…>>`). The mapping of the logical input and output is shown as annotations on the channel to adjacent systems.

![Fig. 3.3: TPU Technical Context](images/context-and-scope/tpu-03_3-technical-context.jpg)

### UBA-SNS (Semantic Network Service)

![Context diagram](images/context-and-scope/uba-sns-context.jpg)

| Actor | Description | Interface |
|----|----|----|
| Visitor (browser) | The visitor of the public web portal https://sns.uba.de. These are anonymous visitors interested in environmental information. | HTTPS |
| Interface user | Third-party system that integrates SNS interfaces/services and retrieves structured information. The services and interfaces can be used anonymously, without registration. | HTTPS |
| Administrator (browser) | The administrator of the SNS system. This is a role with extended access rights. Administrators can, among other things:<br>• create users (e.g. for editorial work)<br>• manage system configuration (e.g. available languages)<br>• import and export data | HTTPS |
| Maintenance (browser) | User who performs editorial maintenance of the SNS data holdings (typically German Environment Agency (Umweltbundesamt, UBA) staff). SNS also enables collaboration in maintaining and publishing the data holdings through a fine-grained role system. | HTTPS |

### WirSchiffenDas

#### Business Context

The PoC implements the bounded context *Analysis* of the company’s target architecture. It is in a partnership with *Manufacturing* and is separated from SAP ERP and CRM by an anti-corruption layer. The context view shows the subsystem as a blackbox; chapter 5 opens it into six building blocks, and `IAnalysis` corresponds to the coordinator endpoint.

![Context view: subsystem Analysis as a blackbox with user, React UI and neighbouring contexts](images/context-and-scope/wirschiffendas-context-view.png)

#### Technical Context

The UI uses three REST interfaces: the config service (`GET/POST /configs`, `GET/PUT /configs/:id`), the coordinator (`POST /analysis/start`, `POST /analysis/:runId/retry/:cluster`) and its simulation proxy (`GET /simulation/statuses`, `POST /simulation/:cluster/up|down`); status, result and overall flow back as SSE via `GET /analysis/:runId/stream`. Between the services, `POST /analyze` with `AnalyzeRequest = { runId, source? }` represents the transitions of the choreography; `source` is only permitted for EMS and restricted there to Drivetrain or Mechanical. Kafka carries `analysis-status` (`{ runId, cluster, status }`, consumed by coordinator and EMS), `analysis-result` (`{ runId, cluster, results[] }`, by the coordinator) and `analysis-retry` (`{ runId, cluster }`, to the algorithm services) – each consumer with its own consumer group.
