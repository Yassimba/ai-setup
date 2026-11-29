# 7. Deployment view: real examples

> Source: the arc42 documentation (docs.arc42.org, section 7 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

Section 7 of 12 real systems, as their teams wrote it. They are whole sections, not model answers. The diagrams are part of the examples, so open them.

### biking2

![Deployment](images/deployment-view/biking-7-deployment.png)

| Node / artifact | Description |
|----|----|
| biking2 development | Where *biking2* development takes place: a standard computer with JDK 8, Maven and GPSBabel installed. |
| Uberspace host | A host on Uberspace where `biking2.jar` runs inside a Server JRE with restricted memory usage. |
| biking2.jar | A “fat jar” containing all Java dependencies and a loader, so that the jar is runnable either as a jar file or as a service script (on Linux hosts). |
| Browser | A recent browser to access the AngularJS biking2 single page application. All major browsers (Chrome, Firefox, Safari, IE / Edge) should work. |

### docToolchain v4

docToolchain v4 supports three execution environments (unchanged from v3). The key difference: without Gradle, the installation footprint is smaller and startup is faster.

#### Infrastructure Level 1: Execution Environments

![Deployment overview: local installation, Docker, SDKMAN and daCLI on the developer workstation, plus a GitHub Actions CI runner](images/deployment-view/doctoolchain-v4-deployment-overview-v4.png)

**Motivation:** Three environments remain equally supported (QS-2). Local is fastest (no container overhead). Docker guarantees reproducibility. SDKMAN integrates with JVM ecosystem tooling. daCLI runs as a separate process alongside any environment.

| Environment | v4 changes from v3 | Advantages | Typical Use |
|----|----|----|----|
| Local | No Gradle wrapper download (saves ~95s first run). No daemon. Smaller installation (no Gradle distribution). | Fastest startup (under 3s). Direct filesystem access. | Daily development, documentation preview |
| Docker | Smaller image (no Gradle). Faster container startup. | Consistent environment. No local dependencies beyond Docker. | CI/CD pipelines, team standardization |
| SDKMAN | Unchanged. | Familiar JVM tooling. Version switching. | JVM developers, multi-version testing |
| daCLI (companion) | New in v4. Not bundled — runs as a separate process. | LLM document access. Runs alongside any docToolchain environment. | LLM-assisted documentation workflows |

#### Infrastructure Level 2: CI/CD Pipeline

The CI/CD pipeline simplifies with Gradle removed:

![CI/CD pipeline: push or pull request triggers the GitHub Actions v4 pipeline, whose steps feed GitHub Release, Docker Hub, and the SDKMAN registry](images/deployment-view/doctoolchain-v4-deployment-cicd-v4.png)

**Key simplification**: No Gradle cache setup, no `./gradlew clean`, no dependency resolution step. Each `./dtcw` command is a direct script invocation with predictable timing.

### M&M Data Migration

![Deployment view: migration on two separate servers](images/deployment-view/fin-mig-07-deployment-view.png)

The entire migration takes place on a dedicated Linux server (`migration-2`), on which several parallel instances of the actual migration components (Packager and Rule Processor) run inside an EJB container.

A fast bus connects this server to the database server (`migration-1`), on which the VSAM Reader and the Segmentizer perform the initial filling of the migration database.

Surprising, but decided this way by the client: the tape drives holding the VSAM files produced by the existing mainframe are attached to server `migration-2`.

*Note:* in a real architecture documentation you should describe further performance data of the hardware here (machines, networks, bus systems and so on).

### FotoMaX

![Deployment: wizard.exe, workflow.config and partner assets deployed to the Wizard on the sales unit, which talks REST to Order Management on a Windows Server 2019 portal server; Customer, Order and Partner Management share a service bus and the Prod database on SQL Server 2019](images/deployment-view/fotomax-deployment-view.png)

For the sake of clarity, the above illustration only shows the production environment in a simplified form. This does not contain virtualization environments, development environments, staging environments, and fallback servers. A detailed overview can be found in the Infrastructure documentation of the IT department, which is responsible for operations.

The production environment is mirrored in its structure as a test environment. This has two databases, Test and Dev.

| Artifact | Description |
|----|----|
| wizard.exe | Executable file of the wizard, which is installed by a service technician on a sales unit before delivery. Updates are done by the service technician on site. |
| workflow.config | Specially adapted configuration of the workflows for the respective pitch providers. |
| Partner Assets | Logos, fonts, theme, etc. in the corporate identity of the pitch provider. |
| CustomerManagement.svc | Installation package for the Customer Management subsystem installed on the runtime server. |
| OrderManagement.svc | Installation package for the Order Management subsystem installed on the runtime server. |
| PartnerManagement.svc | Installation package for the Partner Management subsystem that is installed on the runtime server. |
| Prod DB | Production database with all customer data. It is backed up incrementally once a day; a full backup is created every Sunday. |
| Test DB | Special database with anonymized test data. This is used for acceptance tests by the departments and for quality assurance. |
| Dev DB | Developer database, which is reset irregularly and is used by the developers to implement new features. It contains only anonymized test data. |

### Heldenhelfer

#### Overall Deployment View

![Overall Deployment View](images/deployment-view/heldenhelfer-structurizr-1-Deployment-001.svg)

As a cloud provider the Open Telekom Cloud is used due to data protection reasons. In order to achieve synergies with the Smart City Hub and to reduce operation costs, the SCH cloud instance will be used. That means that the HELD application runs on the same kubernetes cluster as the SCH applications but in an other namespace. Also the Database server and the File service is used from SCH.

### HtmlSanityCheck

![HtmlSC deployment (for use with Gradle)](images/deployment-view/htmlsc-7_1-deployment.png)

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

**Example for `build.gradle`**

```

buildscript {
    repositories {
        mavenLocal()
        maven {
            url "https://plugins.gradle.org/m2/"
        }
    }
    dependencies {
        // in case of mavenLocal(), the following line is valid:
        classpath(group: 'org.aim42',

       // in case of using the official Gradle plugin repository:
       //classpath (group: 'gradle.plugin.org.aim42',
      name: 'htmlSanityCheck', version: '1.0.0-RC-3')
    }
}

plugins {
    id 'org.asciidoctor.convert' version '1.5.8'
}

// ==== path definitions =====
ext {
    srcDir = "$projectDir/src/docs/asciidoc"

// location of images used in AsciiDoc documentation
    srcImagesPath = "$srcDir/images"

// (input for htmlSanityCheck)
    htmlOutputPath = "$buildDir"

    targetImagesPath = "$buildDir/images"
}

// ==== asciidoctor ==========
apply plugin: 'org.asciidoctor.convert'

asciidoctor {
    outputDir = file(buildDir)
    sourceDir = file(srcDir)

    sources {
        include "many-errors.adoc", "no-errors.adoc"  }

    attributes = [
            doctype    : 'book',
            icons      : 'font',
            sectlink   : true,
            sectanchors: true ]

    resources {
        from(srcImagesPath) { include '**' }
        into "./images"  }
}

// ========================================================
apply plugin: 'org.aim42.htmlSanityCheck'

htmlSanityCheck {
    // ensure asciidoctor->html runs first
    // and images are copied to build directory

    dependsOn asciidoctor

    sourceDir = new File("${buildDir}/html5")

    // files to check, in Set-notation
    sourceDocuments = ["many-errors.html", "no-errors.html"]

    // fail the build if any error is encountered
    failOnErrors = false

    // set the http connection timeout to 2 secs
    httpConnectionTimeout = 2000

    ignoreLocalHost = false
    ignoreIPAddresses = false
}

defaultTasks 'htmlSanityCheck'
```

### MaMa-CRM

#### 7.1 Deployment Overview

It was a longstanding goal of MaMa to deploy and operate each MaMa campaign on a dedicated virtual machine, to clearly separate mandator specific data from other instances.

The operating-system level configuration and operation mode of these virtual machines and their host machine directly influences the level of security the campaigns have. These topics have to be subject of regular security inspections and reviews.

> Due to the sensitive nature of data handled by the original MaMa system the owner required strict nondisclosure in that aspect. Therefore we are not allowed to go into any detail of security.

![MaMa Deployment Overview](images/deployment-view/mama-7-deployment-overview.png)

| Element | Description |
|----|----|
| Campaign-i | Virtual machine for one single campaign. |
| Common Metadata Store | Used only in eHealth campaigns to synchronize generation of CIN IDs |
| Campaign Configuration Workstation | Workstation (standard PC running Java-enabled OS) used to configure campaigns. |
| CIN request | Request for Common Insurance Number |

#### 7.2 Campaign Specific Virtual Machine

For every campaign operated by InDAC there will be a single dedicated virtual machine containing a database instance and all required MaMa code (except the graphical configuration UI).

#### 7.3 Common Metadata Store (CoMeS)

The German government regulations for the eHealth card contained a very specific process to generate the “Common Insurance ID” (CID) for persons: This ID could only be generated by a single government entity (formerly the GPFunds, “Deutsche Rentenanstalt”, since 2012 the ISTG).

Requests for calculating the 10-digit CID have to be wrapped in a *request envelope* containing the following metadata:

- Unique ID of the requesting entity (usually the tax ID number of the organization/company issueing the request.) MaMa needed to use the tax ID of the InDAC data center.
- request purpose (for MaMa, a constant)
- request sequence number (RSN)

This RSN needed to be an uninterrupted sequence of numbers, as GPFunds wanted to make sure it did not miss any request. For MaMa that implied some synchronization mechanism between otherwise independend virtual machines. We decided to implement the Common Metadata Store for this reason.

For security reasons MaMa did not use a real database for this purpose, but this custom-build synchronization solution.

#### 7.4 Campaign Configuration Machine

One (or several) operator workstations (standard PC’s) will be used to configure MaMa instances after they have been physically deployed on their respective VMs.

The configuration UI is build as Eclipse RCP plugin.

### NFDI4Earth

The published PDF has no deployment view; it points instead at the consortium’s online architecture documentation, which carries it in full. This chapter reproduces that material, which is published under CC0 1.0.

#### Infrastructure Level 1

##### System distribution

Our system is distributed across various virtual machines (VMs), all located in the Lehmann-Zentrum Data Center within the so called Enterprise Cloud service structure.

The Center for Information Services and High-Performance Computing (ZIH) was established to provide a robust and reliable infrastructure for the various services and applications of the TUD Dresden University of Technology. By leveraging the established infrastructure, we benefit from the expertise and resources of the ZIH, which facilitates the maintenance and scalability of our application.

Our system is distributed across multiple VMs, following the ZIH’s guideline of **one service per VM**. This approach has several advantages:

- **Load balancing.** Distributing services across multiple VMs allows for better load balancing. If one service experiences high traffic, it will not affect the performance of the other services.
- **Fault isolation.** If one VM fails, only the service on that VM is affected. The other services continue to run on their respective VMs, minimizing the impact of the failure.
- **Test environment.** Having separate VMs for each service facilitates the management of a test environment. We can replicate the production environments on a dedicated set of VMs for testing purposes without affecting the live services.

##### Docker and Portainer

All applications are deployed as **Docker** containers, for isolation and consistency across development, testing and production; portability across platforms and cloud services; resource efficiency even on virtual machines; rapid deployment and rollback; bundled dependency management; simplified port forwarding; and persistent storage through volumes, independent of the container lifecycle.

Portainer (Community Edition) manages those containers — free, open-source, actively maintained, and above all a single interface. Portainer is deployed centrally on the support-apps VM and integrates every Docker host across all environments; each Docker host is one Portainer environment. Portainer and its agents are themselves Docker containers: the management UI runs as a container centrally, and an agent runs on each Docker host to handle communication between Portainer and that host’s Docker environment.

##### Automating deployment with Ansible

The entire deployment process is implemented in **Ansible**. Ansible features an agentless architecture, leveraging standard SSH connections for seamless setup and reduced overhead. It ensures idempotency, meaning running the same playbook multiple times achieves a consistent state without unintended changes. Using YAML for playbooks makes Ansible easy to read and write, lowering the barrier to entry and accelerating automation script development.

The original records the drawbacks as plainly as the benefits:

- **Performance overhead.** Ansible uses SSH for communication, and thus might be slower than agent-based tools when managing many machines simultaneously. This can lead to longer deployment times for extensive infrastructures.
- **Learning curve.** While Ansible is relatively easy to learn, mastering its more advanced features and best practices can take time and effort, particularly for users new to configuration management and automation.
- **Complexity in large environments.** Managing big and complex infrastructures with Ansible can become challenging, requiring careful organization of playbooks, roles, and inventories to maintain readability and manageability.

Playbooks, scripts and their documentation are centralized in a GitLab project for version control, and are accessible only to authenticated users. `host_vars` are handled so that each team member sees and manages only the secrets and credentials relevant to their role — a deliberate response to having developers and facilities spread across institutions.

##### Version control

Git is used for its distributed nature: every developer holds a complete local copy of the repository including its full history, can work offline, and can commit locally and synchronize later. Its branching and merging capabilities make it easier to manage different development streams and integrate changes from various team members.

The central instance is the **GitLab provided by RWTH Aachen** (git.rwth-aachen.de/nfdi4earth). The reason is stated as a constraint rather than a preference: as a research institution, we need to utilize platforms that are hosted within the academic and publicly funded sector rather than commercial solutions. The RWTH Aachen instance supports seamless integration with GitHub for authentication, providing a convenient login method while aligning with our requirements for an open, non-commercial environment.

##### Domains

Three distinct domain types manage and access the services:

| Domain | Role | Subdomains |
|----|----|----|
| `n4e.geo.tu-dresden.de` | Internal operational backbone within the TU Dresden network | `edutrain`, `knowledgehub`, `onestop4all`, `webapps`, `support-apps` |
| `nfdi4earth.de` | Public-facing alias, redirecting external users to the internal domain | main website, `edutrain`, `knowledgehub`, `onestop4all`, `webapps`, `support-apps` |
| `test.n4e.geo.tu-dresden.de` | Testing only, reachable inside the TU Dresden network | `edutrain`, `knowledgehub`, `onestop4all` |

SSL certificates are uniformly generated using **Sectigo**, **ACME** and **Certbot**. Since early 2023, TU Dresden has relied on Sectigo as its SSL certificate provider, acting as the Certificate Authority; ACME is the protocol for automated issuance and management; Certbot uses ACME to obtain and install certificates. Renewal is automated through `systemctl` timers and scheduled to occur **30 days before expiry**.

#### Infrastructure Level 2

Each service has dedicated VMs for its test and production instances. This separation facilitates testing new features and updates in an isolated environment before deployment to production: increased stability and reliability of the production environment, reduced risk of downtime or service disruptions, and the ability to identify and resolve issues in the test instance without affecting end-users. Two further VMs play a supporting and aggregating role.

##### OneStop4All

Built on the **Open Pioneer Trails** framework from 52°North, which uses React, Chakra UI, Vite and pnpm. Three Dockerized components:

| Component | Role |
|----|----|
| Frontend | Delivers the user interface for accessing and managing resources |
| Index | Indexes data from the Knowledge Hub into Apache Solr, facilitating efficient search operations |
| Harvester | Systematically retrieves information from the Knowledge Hub’s triple store using SPARQL queries and prepares it for the Index |

Deployed on two dedicated VMs — test and production — with Docker Compose for orchestration.

##### Knowledge Hub

Three main components: **harvesting scripts and pipelines** developed in Python, which collect and process data from various sources; **Cordra** as middleware managing ingestion and updates of the triple store; and **Jena Fuseki** as the triple store itself, for storing and querying RDF.

Deployment follows the same pattern — two VMs, Docker Compose. Source is split across the backend setup and the harvesting scripts.

**Update cycles.** The harvesting scripts run on a fixed weekly schedule, automated with Celery as the distributed task queue and RabbitMQ as the message broker between Celery workers and the queue.

![Weekly harvesting schedule: thirteen pipelines staggered from 08:00 to 17:30, most running every day of the week, with search-and-update-datahub running only on Wednesday and Thursday](images/deployment-view/nfdi4earth-07-knowledgehub-update-schedule.png)

##### EduTrain

The central portal is a Learning Management System implemented using Open edX, a robust, open-source platform designed to create, deliver, and manage online courses. Both instances — test and production — are maintained using Tutor, a command-line tool that simplifies deployment and management of Open edX. Tutor uses Docker containers to encapsulate all necessary components, including containers for the LMS, content management, database, and other services, enabling easy scaling, updates and maintenance.

Open edX requires various subdomains to differentiate and direct users to distinct functionalities such as courses, administrative tools, user profiles and interactive content. A custom theme gives EduTrain the same look as the other NFDI4Earth products and is versioned as its own GitLab project. A specialized setup embeds interactive **Jupyter notebooks** directly into courses, so learners can execute code, visualize data and explore concepts in real time without leaving the course environment.

##### Support apps and web apps

The support-apps VM exists **solely as a production instance** and deploys all services as Docker containers. Its purpose is to provide various support services that aid in overall infrastructure management and operation — it hosts the Portainer UI, the landing pages (production and staging, served by nginx from a GitLab project at `/var/www`), and **JupyterHub**, a multi-user server for Jupyter notebooks that serves notebooks to a predefined group of users, supports multiple instances, and integrates with various authentication mechanisms.

The web application service (webapps.nfdi4earth.de) hosts community solutions on an NFDI4Earth-provided virtual machine.

### status.arc42.org

This chapter was still an empty template in the original documentation; deployment is instead documented through architecture decision records. This section pulls that material together.

#### Infrastructure Level 1

```
cron-job.org (cron */15)              the 9 arc42 sites
        │                              (GitHub Pages, Netlify)
        │  POST /api/probe  ──────────────► HTTP GET
        │  (Bearer token)                      │
        ▼                                      └── compares to last known state
   status.arc42.org (fly.io)                        │
        ├── wakes & stays warm                      ├──► Turso: status_snapshot (only on change)
        ├── runs internal/probe                     ├──► Turso: status_bucket   (daily rollup)
        └── returns 200 OK                          ├──► Turso: probe_run       (heartbeat, every run)
                                                     └──► Slack: on availability failure (site down)
```

**Motivation.** The production service runs on fly.io — an affordable cloud provider chosen for its developer experience over hosting anything on-premise. `cron-job.org` was chosen over a GitHub Actions cron trigger specifically to keep the monitor independent of the systems it watches: status.arc42.org is itself one of the nine sites it monitors, so the prober cannot live inside the thing being monitored without losing that independence.

**Quality and performance.** The whole loop — waking the machine, running the probe, writing three Turso tables, alerting Slack — runs on the order of 30 seconds per 15-minute cycle, comfortably inside `cron-job.org`’s call window, at effectively €0/month in added infrastructure.

**Mapping of building blocks to infrastructure:**

| Building block | Infrastructure |
|----|----|
| `api gateway`, `domain`, `internal/probe`, all API wrappers | Go binary, deployed as a single Fly.io machine |
| Jekyll static shell | Built and published via GitHub Pages |
| `status_snapshot`, `status_bucket`, `probe_run`, and the other application tables | Turso (distributed SQLite), schema managed declaratively via Atlas |
| Availability trigger | `cron-job.org`, external to both Fly.io and GitHub |

#### Infrastructure Level 2: Local development

Local development, build, database, and deployment tasks are standardised behind a single `Makefile`, so that developers — and AI coding agents — have one self-documenting entry point (`make help`) instead of a set of remembered multi-line shell incantations, for a repository that combines a Go backend, a static Jekyll site, and both local and remote database schema targets.

### Traffic Pursuit Unit

The following picture shows the inside of the TPU hardware, an industrial rack with the main PC board and several other Printed Circuit Boards (PCBs).

![Fig. 7.1: TPU Hardware](images/deployment-view/tpu-07_1-tpu-hardware.jpg)

#### 7.1 Deployment Level 1

The following UML diagram shows this hardware structure.

![Fig. 7.2: Deployment View Level 1](images/deployment-view/tpu-07_2-deployment-level-1.jpg)

##### 1. MeasuringUnit Node

This node mainly consists of a base PCB on which the MU-CPU-Board, the GPS receiver module and the multiplexer are mounted.

**MU-CPU-Board**

- CPU: ARM processor, 200 MIPS at 180 MHz
- multiple RS232 lines with speeds up to 115 kBaud

**Keyboard Switch**

forwards the keyboard input either to the MU-CPU-Board or the PC board, depending on the operating mode of the MeasuringUnit. In stand-alone mode the user input is handled in the MeasuringUnit. In video mode it is handled by the PC board.

**GPS receiver**

transforms the GPS antenna signal into location information forwarded to the MU-CPU-Board.

- binary SiRF protocol or NMEA protocol

##### 2. PC-Board

is the central processor of the TPU, mainly controlling all video functions of the system and storing relevant results.

- CPU: Intel CPU, xx cores
- running RT Debian Linux
- multiple RS232 lines with speeds up to 115 kBaud

##### 3. Video Cards

This node contains all hardware for video processing.

#### 7.2 Deployment Level 2

##### 3.1 Video Cards (Details)

![Fig. 7.3: Video Cards](images/deployment-view/tpu-07_3-video-cards.jpg)

The video cards consist of two PCBs: one PCB contains two video inserters (UserInserter node and LegalInserter node, cf. Fig. 7.4) and the other one contains the codec (cf. Fig. 7.5).

![Fig. 7.4: Video Inserters](images/deployment-view/tpu-07_4-video-inserters.jpg)

![Fig. 7.5: Codec Board](images/deployment-view/tpu-07_5-codec-board.jpg)

### UBA-SNS (Semantic Network Service)

#### Production Environment

The operational infrastructure has been provided by the Umwelt-Info project (https://gitlab.opencode.de/umwelt-info/infrastruktur/testbetrieb) since early 2024 and is based on a single virtual machine in the agency’s own data center. The virtual machine is set up fully automated with OpenStack. Cloud services are not involved.

#### Infrastructure Level 1

![Umwelt-Info infrastructure](images/deployment-view/uba-sns-deployment-view-umweltinfo.png)

#### Infrastructure Components

##### Application Server

- **Operating system**: Ubuntu 24.04 LTS
- **Caddy reverse proxy**: latest stable version for Ubuntu 24.04
- **Docker**: latest current version
- **Gitlab (OpenCode) container registry**: Technical infrastructure for deployment. Serves as the receiving point/source for Docker containers that contain the respective specialist application.

##### Database Server

- **PostgreSQL**

##### Specialist Applications

The specialist applications UMTHES, Chronicle, and Portal are delivered by development in the form of Docker containers and run on the container platform. The containers contain all required components (e.g. the Ruby interpreter) and expose the respective application to the application server through an exposed port.

The specific Docker containers for UMTHES, Chronicle, and Portal are part of the source code (Dockerfile, docker-compose.yml) of the respective specialist application.

### WirSchiffenDas

![Deployment view: Docker Compose project with eight containers, communication paths and published ports](images/deployment-view/wirschiffendas-deployment-view.png)

Docker Compose starts eight containers: the six NestJS applications from the same multi-stage Dockerfile (`node:20` for the build, `node:20-slim` at runtime, `ARG APP`), `apache/kafka:3.9.1` as KRaft broker and `postgres:16` with the volume `wirschiffendas-configdb-data`. Published to the host are 3000 (coordinator), 3001 (config service) and, for development, 9092 (Kafka) and 5432 (PostgreSQL). Every application container has a `healthcheck` on `GET /health`; via `depends_on: service_healthy` the algorithm containers wait for Kafka, the config service for PostgreSQL, the coordinator for Kafka, config service and Fluids. Compose does not build the React UI.
