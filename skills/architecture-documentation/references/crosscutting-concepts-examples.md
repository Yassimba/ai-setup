# 8. Crosscutting Concepts: real examples

> Source: the arc42 documentation (docs.arc42.org, section 8 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

Section 8 of 12 real systems, as their teams wrote it. They are whole sections, not model answers. The diagrams are part of the examples, so open them.

### biking2

#### Domain Models

*biking2* is a data centric application, so everything is based around an entity-relationship diagram:

![ER diagram](images/crosscutting-concepts/biking-8_1-er-diagram.png)

| Table | Description |
|----|----|
| bikes | Stores the bikes. Contains dates when the bike was bought and decommissioned, an optional link, color for the charts, and also an auditing column for when a row was created. |
| milages | Stores milages for a bike (when and how much). |
| tracks | Stores GPS tracks recorded and uploaded with an optional description. For each day the track names must be unique. The columns `minlat`, `minlon`, `maxlat` and `maxlon` store the encapsulating rectangle for the track. The `type` column is constrained to “biking” and “running”. |
| assorted_trips | Stores a date and a distance on that day. Multiple distances per day are allowed. |
| locations | Stores arbitrary locations (latitude/longitude based) for a given timestamp, with an optional description. |
| biking_pictures | Stores pictures collected from *Daily Fratze* together with their original date of publication, their unique external id, and a link to the page the picture originally appeared on. |
| gallery_pictures | Stores all pictures uploaded by the user, with a description and the date the picture was taken. The `filename` column contains a single, computed filename without path information. |

Those tables are mapped to the following domain model:

![Domain model](images/crosscutting-concepts/biking-8_1-domain-model.png)

| Name | Description |
|----|----|
| BikeEntity | A bike was bought on a given date and can be decommissioned. It has a color and an optional link to an arbitrary website. It may or may not have milages recorded. |
| MilageEntity | A milage is part of a bike. For each bike, one milage per month can be recorded. The milage is the combination of its recording date, the amount and the bike. |
| TrackEntity | The representation of *tracks* contents. The type is an enumeration. Notable public operations are `getPrettyId` (computes a “pretty” id based on the instance’s id) and `getTrackFile` (generates a reference to the GPS track file in the passed data storage directory). |
| BikingPictureEntity | For handling pictures collected from *Daily Fratze*. Parses the image link on construction and retrieves the unique, external id. |
| GalleryPictureEntity | A bean for handling the pictures uploaded by the user. `prePersist` fills the `createdAt` attribute prior to inserting into the database. |
| AssortedTripEntity | Captures a distance covered on a certain date; can be used for keeping track of trips with bikes not stored in this application, for example. |
| LocationEntity | Used in the tracker module for working with real time locations. |

**Important business methods on BikeEntity**

| Name | Description |
|----|----|
| `decommission` | Decommissions a bike on a given date. |
| `addMilage` | Adds a new milage for a given date and returns it. Only added if the date is after the date the last milage was added, and the amount is greater than the last milage. |
| `getPeriods` | Gets all monthly periods in which milages have been recorded. |
| `getMilage` | Gets the total milage of this bike. |
| `getLastMilage` | Gets the last milage recorded. In most cases the same as `getMilage`. |
| `getMilageInPeriod` | Gets the milage in a given period. |
| `getMilagesInYear` | Gets all milages in a year as an array (of months). |
| `getMilageInYear` | Gets the total milage in a given year. |

#### Persistency

*biking2* uses an H2 database for storing relational data, and the file system for binary image files and large ASCII files (especially all GPS files).

During development and production the H2 database is retained and not in-memory based. The location of this file is configured through the `biking2.database-file` property, and its default value during development is `./var/dev/db/biking-dev`, relative to the working directory of the VM.

All access to the database goes through JPA using Hibernate as the provider.

The JPA `EntityManager` isn’t accessed directly, but only through the facilities offered by Spring Data JPA — that is, through repositories only.

All data stored as files is stored relative to `biking2.datastore-base-directory`, which defaults to `./var/dev`. Inside are 3 directories:

- `bikingPictures`: contains all pictures collected from *Daily Fratze*
- `galleryPictures`: contains all uploaded pictures
- `tracks`: contains uploaded GPS data and the result of converting TCX files into GPX files

#### User Interface

The default user interface for *biking2*, packaged within the final artifact, is a single page application written in JavaScript using AngularJS together with a very default Bootstrap template.

For using the real time location update interface, choose one of the many MQTT clients out there.

There is a second user interface written in Java, called bikingFX.

#### JavaScript and CSS optimization

JavaScript and CSS dependencies are managed through Maven dependencies in the form of webjars wherever possible, without the need for brew, npm, bower and the like.

Furthermore *biking2* uses wro4j, together with a small Spring Boot Starter, to optimize JavaScript and CSS web resources.

wro4j provides a model like this:

```
<groups xmlns="http://www.isdc.ro/wro">
  <!-- Dependencies for the full site -->
  <group name="biking2">
    <group-ref>osm</group-ref>

    <css minimize="false">/webjars/bootstrap/@bootstrap.version@/css/bootstrap.min.css</css>
    <css>/css/icons.css</css>
    <css>/css/stylesheet.css</css>

    <js minimize="false">/webjars/jquery/@jquery.version@/jquery.min.js</js>
    <js minimize="false">/webjars/bootstrap/@bootstrap.version@/js/bootstrap.min.js</js>
    <js minimize="false">/webjars/momentjs/@momentjs.version@/min/moment-with-locales.min.js</js>
    <js minimize="false">/webjars/angular-file-upload/@angular-file-upload.version@/angular-file-upload-html5-shim.min.js</js>
    <js minimize="false">/webjars/angularjs/@angularjs.version@/angular.min.js</js>
    <js minimize="false">/webjars/angularjs/@angularjs.version@/angular-route.min.js</js>
    <js minimize="false">/webjars/angularjs/@angularjs.version@/angular-sanitize.min.js</js>
    <js minimize="false">/webjars/angular-file-upload/@angular-file-upload.version@/angular-file-upload.min.js</js>
    <js minimize="false">/webjars/angular-ui-bootstrap/@angular-ui-bootstrap.version@/ui-bootstrap.min.js</js>
    <js minimize="false">/webjars/angular-ui-bootstrap/@angular-ui-bootstrap.version@/ui-bootstrap-tpls.min.js</js>
    <js minimize="false">/webjars/highcharts/@highcharts.version@/highcharts.js</js>
    <js minimize="false">/webjars/highcharts/@highcharts.version@/highcharts-more.js</js>
    <js minimize="false">/webjars/sockjs-client/@sockjs-client.version@/sockjs.min.js</js>
    <js minimize="false">/webjars/stomp-websocket/@stomp-websocket.version@/stomp.min.js</js>

    <js>/js/ansi_up.js</js>
    <js>/js/app.js</js>
    <js>/js/controllers.js</js>
    <js>/js/directives.js</js>
  </group>
</groups>
```

This model file is filtered by the Maven build; version placeholders are replaced, and all resources — in webjars as well as inside the filesystem — become available as `biking.css` and `biking.js`.

How those files are optimized, minimized or otherwise processed is up to wro4j’s configuration, but minification can be turned off during development.

#### Transaction Processing

*biking2* relies on Spring Boot to create all necessary beans for handling local transactions within the JPA `EntityManager`. *biking2* does not support distributed transactions.

#### Session Handling

*biking2* only provides a stateless public API; there is no session handling.

#### Security

*biking2* secures its API endpoints only via HTTP basic access authentication, and, in the case of the MQTT module, with MQTT’s default security model. Security can be increased by running the application behind an SSL proxy, or by configuring SSL support in the embedded Tomcat container.

For the kind of data managed here, it’s an agreed tradeoff to keep the application simple.

#### Safety

No part of the system has a life-endangering aspect.

#### Communications and Integration

*biking2* uses an internal Apache ActiveMQ broker on the same VM as the application, for providing STOMP channels and an MQTT transport. This broker is volatile — messages are not persisted across application restarts.

#### Plausibility and Validity Checks

Datatypes and ranges are checked via JSR-303 annotations on classes representing the domain models. Those classes are directly bound to external REST interfaces.

There are three important business checks:

1.  Bikes which have been decommissioned cannot be modified (i.e. they can have no new milages): checked in `BikesController`.
2.  For each unique month, only one milage can be added to a bike. Checked in `BikeEntity`.
3.  A new milage must be greater than the last one. Also checked inside `BikeEntity`.

#### Exception/Error Handling

Errors due to inconsistent data (with regard to the data models’ constraints), as well as failures of plausibility and validity checks, are mapped to HTTP errors. Those errors are handled by the frontend’s controller code. Technical errors (hardware, database etc.) are not handled and may lead to application failure or lost data.

#### Logging, Tracing

Spring Boot configures logging to standard out by default. The default configuration isn’t changed in that regard, so all framework logging (especially Spring and Hibernate) goes to standard out in standard format, and can be grabbed or ignored via OS specific means.

All business components use the Simple Logging Facade for Java (SLF4J). The actual configuration of logging is done through Spring Boot’s means; no special implementation is included manually — instead *biking2* depends transitively on `spring-boot-starter-logging`.

The name of each logger corresponds to the package name of the class instantiating it, so the modules are immediately recognizable in the logs.

#### Configurability

The default configuration is available in `src/main/resources/application.properties`. During development, those properties are merged with `src/main/resources/application-dev.properties`. Additional properties can be added through the system environment, or through an `application-*.properties` file in the current JVM directory.

During tests an additional `application-test.properties` can be used to add or overwrite additional properties or values.

**biking2 specific configuration properties**

| Property | Default | Description |
|----|----|----|
| `biking2.color-of-cumulative-graph` | `000000` | Color of the cumulative line graph |
| `biking2.dailyfratze-access-token` | n/a | An OAuth access token for *Daily Fratze* |
| `biking2.datastore-base-directory` | `${user.dir}/var/dev` | Directory for storing files (tracks and images) |
| `biking2.fetch-biking-picture-cron` | `0 0 */8 * * *` | A cron expression for configuring the `FetchBikingPicturesJob` |
| `biking2.home.longitude` | `6.179489185520004` | Longitude of the home coordinate |
| `biking2.home.latitude` | `50.75144902272457` | Latitude of the home coordinate |
| `biking2.connector.proxyName` | n/a | The name of a proxy, if *biking2* runs behind one |
| `biking2.connector.proxyPort` | `80` | The port of a proxy, if *biking2* runs behind one |
| `biking2.gpsBabel` | `/opt/local/bin/gpsbabel` | Fully qualified path to the *GPSBabel* binary |
| `biking2.scheduled-thread-pool-size` | `10` | Thread pool size for the job pool |
| `biking2.tracker.host` | `localhost` | The host on which the tracker (MQTT channel) should listen |
| `biking2.tracker.stompPort` | `2307` | STOMP port |
| `biking2.tracker.mqttPort` | `4711` | MQTT port |
| `biking2.tracker.username` | `${security.user.name}` | Username for the MQTT channel |
| `biking2.tracker.password` | `${security.user.password}` | Password for the MQTT channel |
| `biking2.tracker.device` | `iPhone` | Name of the OwnTracks device |

#### Internationalization

The only supported language is English. There is no hook for internationalization in the frontend, and there are no plans to create one.

#### Migration

*biking2* replaced a Ruby application based on the Sinatra framework. Data was stored in a SQLite database, which was migrated by hand to the H2 database.

#### Testability

The project contains JUnit tests in the standard location of a Maven project. At the time of writing, those tests cover more than 95% of the code. Tests must be executed during the build and should not be skipped.

#### Build Management

The application can be built with Maven without external dependencies outside Maven. `gpsbabel` must be on the path to run all tests, though.

### docToolchain v4

This chapter leads with the five mandated baseline crosscutting concepts (Threat Model, Security, Test, Observability, Error Handling), then documents the docToolchain-specific concepts (Configuration Management, Script Execution Model, LLM Integration, Content Transformation Pipeline, Custom Site Generator).

#### Threat Model (STRIDE)

docToolchain is a local CLI document generator. It reads local files, runs Groovy scripts and Groovy config, calls external REST APIs (Confluence, Jira), optionally calls LLM providers (via the daCLI ecosystem), optionally renders diagrams through a Kroki-compatible server (local Docker by default, ADR-9), and downloads Java, AsciiDoctor, templates, and themes over the network on first use. The following STRIDE analysis enumerates the concrete threats this attack surface creates. Each threat carries a stable ID (`T-NNN`) referenced by the mitigations in the Security concept below and by the risks in the Risks and Technical Debt section.

| T-ID | STRIDE Category | Threat | Affected Building Block (Ch5) |
|----|----|----|----|
| T-001 | Tampering / Spoofing | A man-in-the-middle or spoofed mirror serves a tampered AsciiDoctor install, template, theme, or JDK during `dtcw` auto-bootstrapping. The user runs attacker-controlled code without noticing. | Wrapper Layer (`dtcw`) |
| T-002 | Information Disclosure | API tokens and credentials leak into console output, build logs, or generated CI snippets — for example a stack trace that echoes `confluence.credentials`, or a token printed by a verbose script. | Groovy Scripts (`publishToConfluence.groovy`, `exportJiraIssues.groovy`) |
| T-003 | Tampering / Elevation of Privilege | A malicious `include::` directive or crafted file path performs path traversal on export, writing outside the intended `outputPath` (zip-slip / `../` escape) or reading files outside the project. | Groovy Scripts (`generateSite.groovy`, `collectIncludes.groovy`) |
| T-004 | Information Disclosure / Tampering (SSRF) | A configured `diagramServer`, `confluence.api`, or `jira.api` URL points at an internal address. docToolchain is coerced into requesting internal-only endpoints (SSRF), or diagram source text is exfiltrated to a third-party Kroki host. | Groovy Scripts + Wrapper (diagram rendering, REST clients) |
| T-005 | Elevation of Privilege | Untrusted `docToolchainConfig.groovy` or a downloaded Groovy script executes arbitrary code. Groovy config is executable code, not data — opening a hostile project and running `dtcw` runs whatever the config author wrote. | Wrapper Layer + Groovy Scripts (`ConfigSlurper` evaluation) |
| T-006 | Tampering / Elevation of Privilege | A tampered or vulnerable dependency JAR in `lib/` (ADR-7) executes with full user privileges. A poisoned transitive dependency resolved at release time ships to every user. | Groovy Scripts (`lib/*.jar` classpath) |

#### Security

Each mitigation below references the `T-IDs` it closes. Mitigations marked “already in code” exist today; the rest are decided concepts to be enforced as the v4 scripts mature.

| Mitigation | Description | Closes |
|----|----|----|
| HTTPS for all downloads and APIs | `dtcw` and the REST clients use HTTPS for JDK/AsciiDoctor/template/theme downloads and for Confluence/Jira calls. Pinned versions (ADR-6) reduce the window for a swapped artifact. | T-001, T-004 |
| Secrets via environment, never config | *Partly in code.* Credentials should be supplied through environment variables or external config rather than committed into `docToolchainConfig.groovy`. Secret-shaped values (`credential`, `token`, `secret`, `Bearer`/`Basic`, `apikey`) are masked by `DtcError.redact()` (`scripts/lib/DtcException.groovy`), and the ADR-8 handler prints guidance instead of stack traces for user-recoverable errors — both **in code and unit-tested**, applied at script-level error output (e.g. `generateHTML`). `DtcRestClient` likewise redacts its own HTTP error output (`Secrets.redact()` — tokens, `Bearer`/`Basic`, URL user-info), unit-tested. **Residual (R-008):** `redact()` is not yet wired into every `println config`/error path across all scripts. This matters mainly for the CI / public-build context below, not for the local-trust default. | T-002 |
| Zip-slip / path-traversal guard | *In code.* `downloadTemplate` and the custom site generator guard against zip-slip when unpacking archives (canonical-path containment check), and export paths are resolved against and constrained to `outputPath`. **Caveat:** `include::` resolution is *not* confined to the project tree — AsciiDoctor runs under `SafeMode.UNSAFE` with `allow-uri-read` (`generateHTML.groovy`), by design, so a document can include files outside the tree or over HTTP. That is consistent with the local-trust model (the project’s own `docToolchainConfig.groovy` already executes arbitrary Groovy, T-005) and is an **accepted risk** for local rendering. | T-003 |
| Local-default diagram rendering | *Planned — not yet in code.* The intended control (default `diagramServer = 'docker'` keeping diagram source on the machine, plus a per-run warning whenever an external URL is configured — ADR-9, QS-16) does **not exist yet** (R-007). Today diagrams render via the embedded `asciidoctor-diagram`, and `DiagramToolHints.groovy` actively points users at the public `kroki.io` *without* a warning. Goal \#1 (no implicit cloud processing) holds today only because the default path is local — not because the control is enforced. | T-004 |
| Treat config and scripts as trusted code | Documentation states plainly that `docToolchainConfig.groovy` and project scripts are executed, not parsed — users must trust a project before running `dtcw` in it, exactly as with any build tool. CodeNarc static analysis (ADR-11) and gitleaks pre-commit hooks reduce the chance of introducing unsafe patterns. | T-005 |
| Dependency CVE scanning | Trivy scans `lib/*.jar` for known CVEs on every PR and weekly (ADR-11), with results in the GitHub Security tab. Release-time dependency resolution is reproducible and pinned (ADR-7). | T-006 |

##### Trust model and accepted risks

docToolchain’s primary use case is *a developer rendering their own trusted documentation locally*. In that model the user already runs their own code: `docToolchainConfig.groovy` is Groovy that executes (T-005), so `SafeMode.UNSAFE`, `allow-uri-read`, arbitrary `include::`, and config-supplied URLs grant an attacker nothing beyond what running one’s own project already grants. These are therefore **accepted risks by design**, not defects: download checksum/signature pinning, SSRF via config URLs, `SafeMode.UNSAFE` as the default, and code execution via config/scripts. They are recorded here for honesty; no mitigation is planned for the local case.

The one context where this model breaks is **CI / public-PR builds**: build logs can be public, and a pull request can introduce a malicious `include::https://…[]` or a credential-shaped value. There the gaps above become real-ish. The honest posture is **CI hardening, not “the tool is insecure”**: redact secret-shaped config keys before any `println config` / error output (R-008), and consider a non-`UNSAFE` safe mode for rendering untrusted PRs. The mitigations marked *planned* in the table above (T-002, T-004) are the ones that close this CI gap.

#### Test

Testing follows a pyramid, broad at the base:

- **Unit (Spock)** — the largest layer. Spock specifications in `core/` cover the Atlassian client/converter logic, configuration handling, and HTML transformation. These trace to the business rules they enforce (e.g. idempotent Confluence publishing — QS-4 — is unit-tested via MD5 hash comparison).
- **Wrapper (BATS)** — `test/*.bats` exercise `dtcw` across local/Docker/SDKMAN environments (QS-2, QS-6). They trace to the cross-platform and installability use cases.
- **Integration** — end-to-end `./dtcw local generateHTML` / `generatePDF` / `generateSite` runs verify the full pipeline against real AsciiDoctor (QS-8). Environment-dependent tests skip gracefully (QS-7).

CodeNarc static analysis (ADR-11) sits alongside the pyramid as a non-execution gate. Property-based tests are deferred until the v4 Groovy scripts carry business logic (ADR-11).

#### Observability

docToolchain is a short-lived CLI process, so observability is console- and artifact-based rather than service telemetry:

- **Console output** — progress and warnings stream to stdout/stderr. The privacy warning (QS-16) and actionable error guidance (ADR-8) are the primary user-facing signals.
- **Build artifacts** — generated HTML/PDF/microsite under `build/`, plus the HTML sanity-check report, are the durable evidence of a run.
- **Exit codes** — differentiated exit codes (0 success, 1 user-fixable, 2 config, 3 API/network, 99 bug) make runs observable to CI/CD without log scraping (ADR-8, QS-5).
- **LLM trace / cost (planned)** — for LLM-assisted workflows via the ecosystem, an optional `llm-trace` and per-run token/cost summary are envisioned so LLM interactions are auditable. Not yet implemented.

#### Error Handling

Error handling is governed by ADR-8 (Actionable Error Guidance). Every user-recoverable error is thrown as a `DtcException` (or `DtcConfigException` / `DtcApiException`) carrying a mandatory `guidance` field — what the user should *do*, not what went wrong. A top-level handler maps each exception type to a differentiated exit code and prints only the guidance message; stack traces appear only for genuine bugs (exit code 99).

This is a recovery-first, fail-fast strategy: there is no silent `println`-and-continue. Network and API failures surface as `DtcApiException` with a remediation step (e.g. “check `confluence.credentials`”).

#### Configuration Management

Unchanged from v3 in principle, simplified in implementation.

| Layer | Source | Precedence |
|----|----|----|
| Project configuration | `docToolchainConfig.groovy` — Groovy DSL parsed by `ConfigSlurper`. Contains all task-specific settings. (`Config.groovy` is the template, not a separate config file.) | Primary. Project-specific settings. |
| CLI overrides | Environment variables (`DTC_CONFIG_FILE`, `DTC_HEADLESS`) and script arguments. | Highest. Per-invocation customization. |

`gradle.properties` is removed with Gradle. Build-time settings that were in `gradle.properties` (e.g., JVM memory, version) move to `dtcw` defaults or `docToolchainConfig.groovy`.

**LLM-first principle (QS-15):** The config file contains **only deviations from defaults**. All defaults are defined in code and documented in a machine-readable reference. This enables LLMs to read a config, understand what the user has customized, and make targeted changes — without hallucinating or duplicating default values. A minimal config for a project that only generates HTML might be just:

```
inputFiles = [
    [file: 'arc42/arc42.adoc', formats: ['html','pdf']],
]
```

Everything else (outputPath, inputPath, imageDirs, etc.) comes from sensible defaults in the scripts.

#### Script Execution Model

v4 replaces Gradle’s task model with direct script invocation:

1.  User runs `./dtcw <taskName>` (e.g., `./dtcw generateHTML`)
2.  `dtcw` constructs the classpath from the `lib/` directory (or resolves via Grape)
3.  `dtcw` invokes `java -cp <classpath> groovy.ui.GroovyMain scripts/<taskName>.groovy`
4.  The script loads configuration, executes its logic, writes output, and exits
5.  No daemon persists between invocations

Tasks are independent. There are no implicit dependencies. Users call them in the order they need: `./dtcw generateHTML` then `./dtcw publishToConfluence`. This matches real-world usage patterns.

#### Authentication Mechanisms

The concrete authentication details behind the Security concept above (mitigation for T-002). Unchanged from v3:

- **Basic Auth**: Username + API token, encoded as Base64 for `Authorization` header.
- **Bearer Token**: OAuth or personal access token.
- Credentials should be supplied via environment variables or external config rather than committed into config files.
- *Planned (R-008):* properties containing `credential`, `token`, or `secret` are to be masked in output. **No redaction is implemented yet** — do not rely on masking today, especially in CI logs.
- User-Agent header identifies docToolchain version for API calls.

#### Headless / CI Mode

Unchanged from v3:

- `dtcw` detects headless mode via `DTC_HEADLESS` environment variable or absence of a TTY.
- All interactive prompts suppressed; defaults auto-accepted.
- Critical for GitHub Actions, Jenkins, and other CI/CD platforms.

#### LLM Integration Architecture

New in v4. docToolchain supports LLMs through an ecosystem of companion tools:

**daCLI (MCP Server)** provides 10 tools for structured document access:

- `get_structure(max_depth)` — Hierarchical table of contents
- `get_section(path)` — Read section content by path
- `search(query)` — Full-text search with relevance scoring
- `update_section(path, content, expected_hash)` — Modify with optimistic locking
- `insert_content(path, position, content)` — Insert before/after/append
- `get_elements(type, section)` — Extract code blocks, tables, diagrams
- `get_metadata()` — Project-wide statistics
- `get_dependencies()` — Include tree
- `get_sections_at_level(level)` — Sections by depth
- `validate_structure()` — Structural integrity checks

**Semantic Anchors** are well-defined terms, methodologies, and frameworks that serve as precise reference points when communicating with LLMs. Rather than lengthy instructions, a single anchor like “arc42”, “SOLID Principles”, or “Socratic Method” activates a rich body of interconnected knowledge in the LLM. Quality criteria for anchors: Precise, Rich, Consistent, Attributable.

**Semantic Contracts** bundle multiple anchors into reusable working agreements, defined in `CLAUDE.md` files:

- “Specification = Use Cases with Activity Diagrams + Gherkin acceptance criteria”
- “Architecture Documentation = arc42 + C4 diagrams + ADRs with Pugh Matrix”
- “Writing Style = Plain English according to Strunk & White”

These contracts ensure that LLMs apply consistent conventions across a project without repeating detailed instructions in every prompt.

**LLM-Prompts** provide reusable interaction patterns:

- arc42 Chapter Generator — step-by-step architecture documentation
- Architecture Decision Record — structured decisions with Pugh Matrix
- Quality Scenarios Builder — testable quality requirements
- Risk Assessment, Stakeholder Analysis, Context Diagram Generator, etc.

**Bausteinsicht** provides architecture-as-code:

- JSONC models that LLMs read/write natively
- Bidirectional draw.io sync — model changes update diagrams and vice versa
- CLI with `--format json` for programmatic access

#### Content Transformation Pipeline

Unchanged from v3 for Confluence publishing:

1.  AsciiDoctor generates HTML5 from AsciiDoc sources
2.  jsoup parses HTML into DOM tree
3.  HtmlTransformer rewrites DOM for Confluence compatibility
4.  LinkTransformer rewrites cross-references
5.  CodeBlockTransformer formats code blocks as Confluence macros

#### Custom Site Generator: MicrositeBaker (replacing jBake)

New in v4. The site generator (`MicrositeBaker`, `scripts/lib/MicrositeBaker.groovy`, driven by `generateSite.groovy`) is a Groovy class implementing:

1.  **Content scanning**: Recursively scan `src/docs/` for `.adoc` files
2.  **Metadata extraction**: Parse jBake-compatible headers (`:jbake-title:`, `:jbake-type:`, `:jbake-menu:`, `:jbake-order:`)
3.  **In-memory model**: Build content model (pages, menu structure, tags) — no database
4.  **AsciiDoc rendering**: Call AsciiDoctor CLI (external tool, ADR-6) for each page
5.  **Template application**: Apply Groovy SimpleTemplate templates (reused from v3’s `src/site/templates/`)
6.  **Static output**: Write HTML + assets to `build/microsite/output/`
7.  **Modern theme**: Clean, responsive design with dark mode and search (Phase 1)

### M&M Data Migration

#### 8.1 Persistence

Data storage in the new system is handled by a Java framework based on J2EE — more precisely, on bean-managed persistence. The mapping of the object structure onto the relational database is taken over completely by the framework.

For the migration components themselves, persistence thereby becomes almost transparent: once an object graph has been built up in memory, it can be stored in one go.

##### Persistence of Intermediate Formats and Error Cases

The input data, in sequential VSAM format, is written directly into the migration database via SQL. All error records likewise reach the error database via SQL.

#### 8.2 Process Control

The coordination and control of all migration processes is carried out by one central building block, the `MigrationController`.

All processing is record by record. The person file is processed record by record, all the associated account information is assigned to those records, and the resulting data packages are then migrated together.

For cost reasons, no commercial workflow engine should be used.

#### 8.3 Exception and Error Handling

Because of the client’s high correctness requirements, all exceptions — that is, all records that cannot be migrated — are stored in an error table.

After the migration, every error record has to be migrated manually by clerks, and only about 200 person-days of effort are available for this. A clerk can migrate 25 persons per day on average, so the error table may contain at most 5,000 records. \[1\]

\[1\] The original text gives this as “5000 (= 20 \* 25)”. With 200 person-days at 25 persons per day the figure would be 5,000 = 200 × 25; the “20” appears to be a typo in the source. The limit of 5,000 records is what matters.

### FotoMaX

#### Exception & Error Handling

This chapter describes what “errors” are, and how they should be handled.

##### Types of “errors”

Different types of errors can occur within software, therefore not everything that is commonly referred to as an error is also an error in the sense of software development.

We can distinguish between the following scenarios:

- Not visible to the user
  - Can be resolved by the software itself
  - Cannot be resolved by the software itself
- Visible to the user
  - Can be resolved by the user
  - Cannot be resolved by the user

This distinction shows that, depending on the situation, handling of unexpected behavior can be passed on to a higher escalation level, which may then contribute to a resolution of the situation. For example, if a file cannot be opened by the software, it makes no sense to crash the entire application with an exception. An appropriate error description should be presented to the user instead, letting them intervene. The user can then decide how to handle the situation and, if necessary, refrain from loading the file at all.

###### Exceptional Situations vs. “Exceptions”

Exceptions are the usual means of choice in .NET to indicate errors. They have the advantage that they can be checked and logged using appropriate analysis tools. In addition, they automatically contain various environmental information such as a stack trace, the time of occurrence and others. The disadvantage is that they are not necessarily known to the caller. Thus, they may be overlooked, not handled and in the last instance close the entire application. In addition, the information that exceptions contain is not necessarily helpful for the user since it is very technical.

Note: Exceptions should be reserved for exceptional situations or pure programming errors. If an action fails due to a foreseeable event, then that event should be handled appropriately, and no exception should be thrown.

A good example of an exceptional situation can be found in switch case statements, where the list of possible values might change over time. As a result, it is possible that case statements no longer cover all possible combinations. To detect such a problem at an early stage, a corresponding exception can be thrown in the default branch.

```
decimal calculatedPrice;

switch (customer.Status)
{
  case CustomerStatus.Normal:
    calculatedPrice = CalculatePrice(order);
    break;
  case CustomerStatus.VIP:
    calculatedPrice = CalculateSpecialPrice(order);
    break;
  default:
    throw new InvalidEnumArgumentException($"Unknown customer status!");
}
```

###### Not Exceptional

Exceptions are intended for exceptional situations, but how do you deal with non-exceptional situations? A result object is provided for this purpose. This contains both technical error descriptions and error descriptions that a user can follow. The result object can therefore also be used to inform users about a problem situation and, if necessary, to prompt them to take countermeasures.

In the following example, this is illustrated by first checking whether the correct data has been transferred or not in the case of a division. If not, this is communicated to the user so that they can correct their input if necessary.

```
public Result<float> Divide(int dividend, int divisor)
{
    if(divisor == 0)
    {
         return Result.Failed<float>("The divisor was zero thus division was not possible.", "Please change the input.");
    }

    return Result.Success<float>(dividend / divisor);
}
```

The example is deliberately simplistic and may lead to discussions. Whether a result object should be used or not is in fact very much a contextual decision. Within components it is quite possible to return concrete data types, as long as no errors can occur at all, or an error is so severe that it must lead to an exception.

##### Handling Errors

There are several ways to handle errors. In the following section, we will briefly discuss these to give you a better sense of what to think about in each case.

###### Ignore

If possible, error conditions should not occur in the first place. If an error is so unlikely that concrete handling seems too costly, then it should at least be logged. However, this should be discussed with the product owner and quality assurance.

###### Retry

Based on the context, it can be quite helpful to simply try an action again if it does not succeed instead of throwing an exception immediately. However, this should be discussed with the product owner and quality assurance.

###### Logging

Logging is a very extensive topic and has therefore been moved to a separate chapter (→ Logging).

###### User Interactions

In case of an error, interaction with the user is possible in two ways.

- **Notifications** - information for the user without direct influence on the processing. Example: “System configuration faulty, Sales Unit is shutting down!”
- **Confirmation** - Information for the user, which requires an input from them, whereby they can influence the processing. Example: “File could not be read. Should it be tried again? Yes/No”

###### Special case: Final Exception Handler

It may happen that exceptions are not caught. In that case they end up in the final exception handler. This logs the error and shuts down the application in a structured way. Such errors should not occur in a production environment!

#### Logging

##### Why should you log?

When searching for the causes of errors, it is very helpful to know how the software behaves in its real environment. This is particularly important in the context of the wizard, since the sales units represent closed systems that are difficult to access from the outside. Remote debugging or similar is not possible at the current time. The production logs are therefore the only way to obtain information about the use and status of the sales unit.

##### How should you log?

The ILogger interface is used for logging in the portal and in the wizard. This is provided centrally and can be requested by any class via its constructor.

![The ILogger interface: two Log methods taking a LogLevel, an area and a message, one of them also an exception; it depends on Session and on the LogLevel enum](images/crosscutting-concepts/fotomax-logger.png)

**Log Level**

| Level | Meaning |
|----|----|
| Fatal | A Fatal log entry is written whenever the stability of the entire software is negatively affected. For example, a Fatal Log should always be written by the Final Exception Handler if exceptions occur that were not handled. |
| Error | Error log entries indicate that something has happened that should not have happened, without automatically affecting the stability of the software. The most common case for error logs are caught exceptions that could be handled. |
| Warning | Warnings are not necessarily errors, but indicate that something is wrong. They can occur, for example, if the connection to the printer is lost. In such a case, the code writes a warning and tries to reconnect after a few seconds. If it cannot establish a connection after several further attempts, it logs an error instead of a warning. If the error persists for a long time, it would result in a Fatal log entry. |
| Information | Information can basically be anything that is useful to understand the relationships in the software. This is not error information since that is already covered by other log levels. |
| Debug | Debug logs are used when debugging by developers. This log level is not available in the production environment and is only used in the test environments. |

##### What should you log?

In addition to the log level and possible exceptions, the context in which the information occurred and when the log was written must also be logged. The more meaningful the logs, the easier it is to analyze them later.

##### What should not be logged?

Logged data must not allow any conclusions to be drawn about individuals, including contact details. Furthermore, it is not permitted to write account details or similar sensitive information in the log. In order to allow better traceability through the different layers or services, a unique session ID is automatically assigned to each order transaction, and this is automatically part of each log message.

#### Domain Model

The domain model is a domain-oriented data model that helps both in the design of interfaces and in the communication between the various project participants. The following domain model describes the considerations in the context of the business processes of the FotoMaX company.

> The following domain model is highly simplified and serves the purpose of a practical training. Therefore, it does not claim to be factually correct in its entirety. For example, large parts of *Customer Management* and *Partner Management* are missing. The domain *Operations* will only be found in this chapter and in no other, as it would have greatly complicated all other examples.

![Domain model in four areas: Customer Management (Customer, Invoice), Order Management (Order, Image, Print Job), Partner Management (Partner, Print Partner, Sales Partner, ingoing and outgoing invoices) and Operations (Technician, Maintenance Job, Sales Unit)](images/crosscutting-concepts/fotomax-domainmodel.png)

| Entity | Description |
|----|----|
| Customer | Customer who initiates an order and provides images. Both activities can be done via a website, app or a sales unit. |
| Invoice | End customer invoice that settles the amount due resulting from an order. In the standalone case there is no connection to the customer. |
| Order | Order that is triggered by a Customer. If it was booked through a Sales Unit, a connection to the Sales Partner that enabled the order is established through that Sales Unit. |
| Image | Image provided by the customer. If provided via app or website, an order does not necessarily have to be triggered. Images can be printed multiple times and therefore belong to multiple Print Jobs. There are local print jobs (standalone) and remote print jobs (connected). |
| Print Job | Contains images that are forwarded together with various parameters to a print partner for the actual printing. An order on a sales unit automatically leads to the creation of a print job. |
| Partner | Prints print jobs and invoices the related services as Incoming Invoice. |
| Print Partner | Prints print jobs and invoices the related services as Incoming Invoice. |
| Sales Partner | Establishes sales units. In the connected case, receives a commission for each order placed, which is paid as an Incoming Invoice. In standalone mode, a monthly fee is issued as an outgoing invoice. |
| Incoming Invoice | An invoice issued by a partner and to be paid by FotoMaX. |
| Outgoing Invoice | An invoice issued by FotoMaX to a partner. |
| Sales Unit | A sales unit that is set up at a sales partner and triggers orders. |
| Maintenance Job | A maintenance order to a technician for one or more sales units. |
| Service Technician | Service technician who accepts and processes maintenance orders for sales units. |

### Heldenhelfer

#### Logging Concept

Within the HELD system, a common format for log-messages shall be established, combined with a common convention of choosing the appropriate log-destination. The common format can be different on each environment. On the LOCAL environments there are a simple text format ideally because it’s good human readable.

On the cloud environments a json format shall be preferred. The logs are scraped by prometheus and are shown on grafana. The json format improves the filtering and searching of log entries.

The following example shows a json log entry:

```
{
  "event": "Successfully executed use case to created club.",
  "url": "http://hero-portal-backend-service.hero-staging.svc.cluster.local:8000/api/clubs",
  "method": "POST",
  "request_id": "b80febfd-3a45-466f-b4fc-e33571df0595",
  "headers": {
    "url": "URL('http://hero-portal-backend-service.hero-staging.svc.cluster.local:8000/api/clubs')",
    "x-request-id": "(none)",
    "x-real-ip": "(none)",
    "x-forwarded-for": "(none)",
    "user-agent": "node",
    "referer": "(none)",
    "sec-ch-ua-platform": "(none)",
    "sec-ch-ua-mobile": "(none)",
    "sec-ch-ua": "(none)"
  },
  "level": "debug",
  "timestamp": "2024-03-19T06:46:40.095377Z",
  "filename": "create_club.py",
  "lineno": 134
}
```

Here the information are separated in different object. Another helpful part of the message is the request id. Every time a new request comes a request id will be generated. This Id will then be added on each log entry which is caused by this request. Therefore a filtering after special requests are possible.

#### REST Security

Every private REST endpoint shall be secured by a Bearer Token. That means that every request must have an `Authorization`-Header with a JWT Token. The service then has to check the signature of the JWT Token against the public key of the keycloak realm. After the user is authenticated the included roles can be validated for authorization.

### HtmlSanityCheck

_arc42 on this example: Showing two crosscutting concepts useful for HTML Sanity Checking._

#### 8.1 Domain Model

![HTML Checking Domain Model](images/crosscutting-concepts/htmlsc-8_1_HTML_checking_domain.png)

Properties of the implementation classes are private, as we manipulate these via getter/setter methods.

| Term | Description |
|:---|:---|
| Anchor | Html element to create -\>Links. Contains link-target in the form `<a href="link-target">` |
| Cross Reference | Link from one part of the document to another part within the same document. Special form of -\>Internal Link, with a -\>Link Target in the same document. |
| External Link | Link to another page or resource at another domain. |
| Finding | Description of a problem found by one -\>Checker within the -\>Html Page. |
| Html Element | HTML pages (documents) are made up by HTML elements .e.g., `<a href="link target">`, `<img src="image.png">` and others. |
| Html Page | A single chunk of HTML, mostly regarded as a single file. Shall comply to standard HTML syntax. Minimal requirement: Our HTML parser can successfully parse this page. Contains -\>Html Elements. Synonym: *Html Document*. |
| id | Identifier for a specific part of a document, e.g. `<h2 id="#someHeader">`.Often used to describe -\>Link Targets. |
| Internal Link | Link to another section of the same page or to another page of the same domain. Also called -\>Cross Reference or *Local Link*. |
| Link | Any a reference in the -\>Html Page that lets you display or activate another part of this document (-\>Internal Link) or another document, image or resource (can be either -\>Internal (local) or -\>External Link). Every link leads from the *Link Source* to the *Link Target*. |
| Link Target | Target of any -\>Link, e.g. heading or any other a part of -\>Html Documents, any internal or external resource (identified by URI). Expressed by -\>id. |
| Local Resource | Local file, either other Html files or other types (e.g. pdf, docx) |
| Run Result | The overall results of checking a number of pages (at least one page). |
| Single Page Result | A collection of all checks of a single -\>Html Page. |
| URI | Universal Resource Identifier. Defined in RFC-2396, the ultimate source of truth concerning link syntax and semantic. |

#### 8.2 Structure of HTML Links

HtmlSC performs various checks on HTML links (hyperlinks), which usually follow the URI syntax specified by RFC-2396. URIs are generally used to link to arbitrary resources (documents, files or parts within documents).

Their general structure is depicted in the following figure - you also find a unit test below.

![Figure: Generic URI structure](images/crosscutting-concepts/htmlsc-8-uri-generic-example.png)

**Test showing generic URI syntax**

```
@Test
public void testGenericURISyntax() {
    // based upon an example from the Oracle(tm) Java tutorial:
    // https://docs.oracle.com/javase/tutorial/networking/urls/urlInfo.html
    def aURL = new URL(
        "https://example.com:42/docs/tutorial/index.html?name=aim42#INTRO");
    aURL.with {
        assert getProtocol() == "http"
        assert getAuthority() == "example.com:42"
        assert getHost() == "example.com"
        assert getPort() == 42
        assert getPath() == "/docs/tutorial/index.html"
        assert getQuery() == "name=aim42"
        assert getRef() == "INTRO"
    }
}
```

#### 8.3 Multiple Checking algorithms

HtmlSC uses the template-method-pattern to enable flexible checking algorithms:

> > “The Template Method defines a *skeleton of an algorithm* in an operation, and defers some steps to subclasses”.

We achieve that by defining the skeleton of the checking algorithm in one operation (`performCheck`), deferring the specific checking algorithm steps to subclasses. The invariant steps are implemented in the abstract base class, while the variant checking algorithms have to be provided by the subclasses.

**Template method for performing a single type of checks**

```
/**
  * Prerequisite: pageToCheck has been successfully parsed,
  * prior to constructing this Checker instance.
**/
public CheckingResultsCollector performCheck() {
    // assert prerequisite
    assert pageToCheck != null
    initResults()
    return check() // subclass executes the actual checking algorithm
}
```

![Template Method (excerpt)](images/crosscutting-concepts/htmlsc-8_2-template-method.png)

| Component | Description |
|----|:---|
| Checker | *abstract* base class, containing the template method `check()` plus the public method `performCheck()` |
| `ImageFileExistChecker` | checks if referenced local image files exist |
| `InternalLinksChecker` | checks if cross references (links referenced within the page) exist |
| `DuplicateIdChecker` | checks if any id has multiple definitions |

#### 8.4 Reporting

HtmlSC supports the following output (== reporting) formats and destinations:

- formats (HTML and text) and
- destinations (file and console)

The reporting subsystem uses the template method pattern to allow different output formats (e.g. Console and HTML). The overall structure of reports is always the same.

The (generic and abstract) reporting is implemented in the abstract Reporter class as follows:

**Report findings using TemplateMethod pattern**

```
/**
 * main entry point for reporting - to be called when a report is requested
 * Uses template-method to delegate concrete implementations to subclasses
*/
    public void reportFindings() {
        initReport()            // (1)
        reportOverallSummary()  // (2)
        reportAllPages()        // (3)
        closeReport()           // (4)
    }

    private void reportAllPages() {
        pageResults.each { pageResult ->
            reportPageSummary( pageResult )                    // (5)
            pageResult.singleCheckResults.each { resultForOneCheck ->
               reportSingleCheckSummary( resultForOneCheck )  // (6)
               reportSingleCheckDetails( resultForOneCheck )  // (7)  
               reportPageFooter()                             
        }
    }
```

1.  initialize the report, e.g. create and open the file, copy css-, javascript and image files.

2.  create the overall summary, with the overall success percentage and a list of all checked pages with their success rate.

3.  iterate over all pages

4.  write report footer - in HTML report also create back-to-top-link

5.  for a single page, report the number of checks and problems plus the success rate

6.  for every singleCheck on that page, report a summary and

7.  all detailed findings for a singleCheck.

8.  for every checked page, create a footer, page break or similar to graphically distinguish pages between each other.

The sample report below illustrates this.

![Sample report showing run/page/check hierarchy of results](images/crosscutting-concepts/htmlsc-8-reporting-hierarchy.png)

### MaMa-CRM

#### 8.1 Generated Persistence based upon Domain Model

MaMa uses a code generator to generate all (!!) required persistence code from a UML entity model. The overall concept of this generation is depicted in the following diagram. Generic and campaign-specific parts are stereotyped in this diagram. The «campaign-specific» Data Management component is automatically created and packaged by the build process.

![Overview of Code Generation](images/crosscutting-concepts/mama-8-code-generation-overview.png)

| Element | Applicability | Description |
|----|----|----|
| Core Domain Model | «generic» | UML model containing the generic classes and relations every MaMa instance needs.  |
| Core Domain Data Management | «campaign-specific» | Handwritten code, some Hibernate stuff, some generic finder and repository methods.  |
| Specific Domain Model | «campaign-specific» | UML model enhancing the Core Domain Model.  |
| Data Management | «campaign-specific» | Java jar archive generated by the code generator specifically for a campaign. Name and ID of campaign is contained in metadata, so different instances of this element are distinguishable, e.g. for audit or revision purposes. |
| Code Generator  | «generic»  | not shown in diagram. |

This concept relies on the following prerequisites:

##### Prerequisites:

- Every MaMa instance will handle data related to individual people - called *clients* in MaMa domain terminology.

- All clients will have a small number of common attributes.

- For all productive campaigns MaMa needs to handle an arbitrary number of additional attributes.

- Every mandator will *add* several campaign-specific attributes to the client, and/or will add campaign specific types (like insurance-contract or mobile-phone-contract)

- Once configured prior to campaign start, these campaign specific data structures will rarely change \[1\]

##### 8.1.1 Generic Domain Model (“MaMa-Core-Domain”)

![MaMa Generic Domain Model](images/crosscutting-concepts/mama-8-generic-domain.png)

| Element | Description |
|----|----|
| Client | Abstract class, representing a person plus corresponding contact information. |
| Contact | Contact information that will be used for contacting the client instances during campaign execution. |
| Next Action | Generic class describing campaign activities. Central to the concept of campaign process control and business rule execution |

##### 8.1.2 Example for a Campaign Specific Domain Model

Specific campaign models always contain a (physical) copy of the complete core domain. The abstract Client class always need to be subclassed, and might be 1:n associated with additional classes.

![Specific Comain Model (for hypothetic insurance campaign)](images/crosscutting-concepts/mama-8-specific-domain.png)

##### 8.1.3 Generator Details

- MaMa uses OpenArchitectureWare to generate the complete persistence code.
- Generation relies on the open source Hibernate O/R mapping and persistence framework.
- The generator generated the following elements:
  - DDL code to create database, schema, tables and indices.
  - Hibernate mapping files
  - Campaign specific implementations of `findClientByXY`, `findNextActivity` and similar methods
  - A number of campaign- and configuration specific methods for reporting and monitoring
- m:n associations are not supported
- modifications of data structures are not possible when campaigns are already active.

Due to nondisclosure agreements with InDAC we cannot show example source code for the persistence concept.

**Alternatives**

- Initially MaMa had started with AndroMDA code generation framework, but that open source project lost popularity, could not deliver the required support and ceased working with newer Maven releases - so MaMa switched to OAW.
- MaMa uses the commercial MagicDraw UML (in version 9.0) modeling tool, which can in principle generate code based upon models, but proved to be too inflexible for the desired Hibernate integration. The contracting entity (InDAC) refused to upgrade to newer versions or alternative tools.

#### 8.3 Configurable File Filters

Every file read during import from an external source needs to be transformed via configurable filters. We most often have two kinds of filters, encryption and compression.

The names and required parameter settings for every filter is managed as part of the activity configuration within a campaign.

##### Encryption filters

Encryption filters are compliant to the Java Cryptography Architecture (JCA), interfaces.

We urge mandators and partners to use crypto providers from the BouncyCastle portfolio. Encryption and decryption filters need credentials or certificates as part of their configuration.

> Due to the sensitive nature of data handled by the original MaMa system the owner required strict nondisclosure in that aspect. Therefore we are not allowed to go into any detail of security.

##### Compression filter

MaMa supports only losless compression algorithms, Compression can be configured to be either DEFLATE (as used in zip or gzip) or varieties of Lempel-Ziv compression. Compression filters have no parameters.

#### 8.4 Rule Engine for Process and Flow Control

##### 8.4.2 Drools as Rule Engine

MaMa uses the open source rule engine Drools for definition, implementation and execution of business rules. Rules are defined as text files, which is interpreted at runtime by the rule engine. This enables modification and maintenance of rules without recompilation and redeployment of the whole system.

On the other hand, faulty rules can seriously hamper an active campaign – therefore modification of business rules shall always be thoroughly tested!

Rules always have a simple “when `<A>` then `<B>`” format, where `<A>` and `<B>` are Java expressions.

\[1\] In several years of MaMa operation, data structures within an active campaign always remained fix, therefore MaMa did never need any data migration utilities…

### NFDI4Earth

Not written yet, but scoped. The PDF omits the section; the online architecture documentation holds the place and names what will go in it:

> This section will be updated at a later stage including
>
> - Developer’s guide
> - Certificate strategy
> - CI/CD implementation
> - Identity management

Two of those four are already partly covered elsewhere: the certificate strategy (Sectigo, ACME, Certbot, renewal 30 days before expiry) is written up in section 7, and identity management appears in section 4 as the IAM4NFDI integration using the NFDI-AAI AcademicID solution.

The concepts that already cut across every service, stated elsewhere in the document:

- **FAIR principles and Openness** — the mission in section 1 and constraint 7 in section 2.
- **Metadata as RDF, served over a SPARQL API**, with the NFDI4Earth Ontology as the shared schema — section 5.
- **Loose coupling over well-defined interfaces**, so that any single service can be replaced — constraint 12.
- **Free and Open Source Software and open standards** for every component — constraints 9 and 10.
- **One service per VM, everything in Docker, deployed by Ansible** — the operational conventions in section 7.

Each service additionally lists the concept paper or deliverable it was designed against, in the table at the end of section 4.

### status.arc42.org

This chapter was still an empty template in the original documentation. The concepts below are the ones that recur across status.arc42.org’s building blocks, each originally documented as its own architecture decision record.

#### Logging

A single global `zerolog` logger, imported by every package. Chosen after plain `fmt.Print*` calls turned out not to work properly once the service ran inside Fly.io’s cloud runtime.

#### Caching and rate limiting

External calls to Plausible and GitHub are both cached and rate-limited, because neither result changes quickly and both APIs are comparatively expensive to call:

- Plausible results are cached and re-fetched at most every 20 minutes.
- GitHub results (issues, bugs, PRs) are cached and re-fetched at most every 3 minutes, since they change faster.

Rate-limiting state — the last-call time per API — is stored in Turso rather than in memory, because the Fly.io machine can be stopped and restarted between calls; an in-memory value would silently reset and defeat the rate limit. Caching itself uses `zcache`, an actively maintained fork of the now-unmaintained `go-cache`.

#### Secrets

API tokens and secrets are passed as environment variables, sourced from a non-versioned shell script for local development, and configured directly on the deployment platform (Fly.io, GitHub Actions) in production. A server-based secret store (such as Keycloak) was rejected as unnecessary complexity for this system’s size.

#### Number formatting

Visitor and pageview counts are large enough (e.g. 805455) to be hard to read at a glance. The application formats them with locale separators (`805.455`) using Go’s `golang.org/x/text/message` package, which means every count is carried as both a raw `int` and a pre-formatted string.

### Traffic Pursuit Unit

#### 8.1 Domain Entity Model

![Fig. 8.1: Domain Entity Model](images/crosscutting-concepts/tpu-08_1-domain-entity-model.jpg)

| Term | Definition |
|----|----|
| Frame Interval | the smallest period for data sampled by the TPU. It corresponds to the duration of one video frame, which is 40 milliseconds for a frequency of 25 video frames per second. |
| Distance Per Frame | the distance (in millimeters) travelled during one frame |
| Distance Per Second | the distance (in millimeters) travelled during one second |
| Pursuit Step | the measured and calculated data for one second within a pursuit. It consists of pursuit duration, distance, current speed, current maximum violation. |
| Pursuit Step File | a file containing all pursuit steps |
| Pursuit File | a file containing the video, the pursuit step file and the printout for one pursuit |
| Pursuit Protocol | second-by-second logging of the driven speed + pursuit summary |
| Sector | a part of a complete pursuit |
| Video Frame | one picture within a video stream. Usually we have 25 frames per second. |

#### 8.2 Event Handling

##### Motivation

In a system with several components generating a variety of events, that should be handled by appropriate event handlers, we face the following problems:

1.  In a robust and flexible architecture, components that generate events should be kept free of any knowledge about the handling of these events (separation of concerns). So they are not able to deliver the events they produce to the right destinations. An appropriate event propagation concept is needed.
2.  An event handler in general does not want to be prepared to handle a newly arriving event while just handling one event. Especially if the handling of the current event may result in a change of state leading to a different handling of successive events.

Within the TPU many different events are generated, partly as a result of measurements on a periodic time base and partly asynchronously like user input or special system events (e.g. disk space warning). These events are generated from different building blocks and are managed in a central event queue for sequential delivery on one single thread. On that thread the events are delivered to event handlers, which are organized in a stack. The first queued event is offered to the topmost event handler on the stack. The handler can decide to consume it, or return the same or a different event for delivery to the event handler located on the previous stack position.

##### Solution

![Fig. 8.2: Event Handling Scenario](images/crosscutting-concepts/tpu-08_2-event-handling.jpg)

### UBA-SNS (Semantic Network Service)

#### Services

The web services of SNS provide semantic support for the applications of providers of environmental information (for example, environmental portals). All services have a graphical user interface as well as an API for integration into specialist applications.

The services include:

- **Search**: search the data holdings using search terms
- **SimilarTerms**: output of similar concepts for a search input
- **AutoClassify**: automatic keyword assignment for documents using the SNS vocabulary
- **Anniversary**: output of events “today, X years ago”

The technical interface descriptions are publicly available at the following link: https://sns.uba.de/de/api

##### Search

Search makes it possible to find matching technical terms or environmental events using search terms and search spaces. In UMTHES, information about alternative labels for the found technical term as well as its relationships to other technical terms in the SNS vocabulary is also available. Definitions for determining the meaning of the technical terms are also available as additional information in most cases.

The service is available at the following URLs:

- https://sns.uba.de/umthes/de/search.html
- https://sns.uba.de/chronik/de/search.html

Known integrations:

- InGrid: https://dev.informationgrid.eu/umweltchronik

##### SimilarTerms

This is a service for finding semantically “similar” words for an entered search term. For example, for a search for “Biosprit”, SimilarTerms returns the similar concepts “Biokraftstoff”, “Ökosprit”, and “Kraftstoff aus Biomasse”, among others.

The service is available at the following URL: https://sns.uba.de/umthes/de/similar.html

![SimilarTerms service](images/crosscutting-concepts/uba-sns-sns-services-similar.jpg)

###### Use Case

The SimilarTerms service can also be used to improve search in specialist applications. For example, a search with the string “Biosprit” could also take into account the concepts “Biokraftstoff” and “Ökosprit” mentioned above. This would enhance the search result.

##### AutoClassify

AutoClassify is a service for the automatic keyword assignment of documents. The service breaks an input text down into its components, uses these to search the UMTHES vocabulary, and then returns matching concepts (keywords) including a score as a response.

AutoClassify supports the analysis of entered free text, but it is also possible to enter just a URL. When analyzing a URL, AutoClassify attempts to extract the main text body of the web page (that is, without page navigation, advertising, and so on) and then performs the text analysis.

The service is available at the following URL: https://sns.uba.de/umthes/de/classification.html

![AutoClassify service](images/crosscutting-concepts/uba-sns-sns-services-autoclassify.jpg)

##### Anniversary

This service outputs environmental events that occurred “x years ago” on a freely selectable date (if no date is entered, the current date is used).

The service is available at the following URL: https://sns.uba.de/chronik/de/anniversary.html

![Anniversary service](images/crosscutting-concepts/uba-sns-sns-services-anniversary.jpg)

#### iQvoc

iQvoc is an open source tool developed by INNOQ for managing vocabularies (classifications, thesauri, and so on) that combines ease of use with Semantic Web standards.

iQvoc supports a wide range of functions that cover all aspects of this management:

- Import/export of existing vocabularies in SKOS format
- Multilingual display and navigation in any common web browser
- Editorial functions for registered users on the web
- Use of the vocabulary in the Linked Data network

iQvoc relies on current technologies and a modular architecture and can be easily extended. iQvoc is available as open source under the Apache 2.0 license.

**Import/export of existing vocabularies in SKOS format**

The Simple Knowledge Organization System (SKOS) is a widely used RDF schema for representing vocabularies such as glossaries, classifications, taxonomies, and thesauri, and is supported by most specialized applications. iQvoc fully supports SKOS, including collections and mapping properties. An extension of iQvoc for the SKOS Extension for Labels (SKOS-XL) is also available.

**Multilingual display and navigation in the web browser**

iQvoc supports both multilingual vocabularies and a multilingual user interface. The two can be combined as needed. In the vocabulary, multilingualism applies to all text elements, that is, labels, definitions, and all forms of notes.

Navigation is intuitive through direct links and expandable hierarchical displays. This works in all common browsers. The appearance can be easily and extensively customized thanks to the modern, modular HTML architecture.

**Editorial functions for registered users on the web**

iQvoc is the perfect tool for a geographically distributed editorial team. Everyone works on the same data basis on the web. The editorial team includes the roles editor, publisher, administrator, and guest. The workflow begins with checking out (or newly creating) individual concepts. All changes are initially hidden from the outside and locked against concurrent editing. Editing can, however, be handed over to other editorial team members. A formal consistency check supports quality. The publisher can approve, discard, or return changes for further editing. A dashboard shows the editorial team the current editing status at any time.

**Use of the vocabulary in the Linked Data network**

iQvoc supports Linked Data technology, including content negotiation. Depending on the requested MIME type, the same concept URI returns HTML, RDF/XML, NTriples, or Turtle syntax. In combination with a triple store, a SPARQL endpoint also becomes available.

##### Role System

The role system of iQvoc includes guests, readers, editors, match editors, publishers, and administrators:

| Role | Description |
|----|----|
| Guest | Use the API, read content |
| Reader / registered user without permissions | View unpublished content |
| Editor | Data maintenance, new versions, submit for review |
| Publisher | Publish changes, propose changes |
| Administrator | Unlock concepts, user administration, data import and export, system configuration |

A normal visitor to the site is a guest. After logging in, they can become a reader, who may only read and has no other permissions. An editor is responsible for maintaining the vocabulary and can therefore edit it. A match editor can only edit concepts, while the publisher is responsible for checking and publishing the changes made. The administrator is responsible for configuring and managing the system, but also has all the rights of the other roles.

The editing workflow starts with creating or checking out individual concepts. All changes are invisible to the public at this stage and are visible only to editors, publishers, and administrators. When editing, the concept is also assigned to the editor and locked for everyone else, so that no editing conflicts can occur. Editing can, however, also be handed over to another editor. A consistency check ensures the quality of the data record. Publishers can publish changes as well as discard them or recommend them for further editing. In addition, the editorial team can get an overview of all concepts currently being edited on a dashboard. In brief summary, the workflow can be visualized as follows:

![iQvoc editorial workflow](images/crosscutting-concepts/uba-sns-iqvoc-workflow.png)

##### Extensions

The complete iQvoc/UMT architecture is based on “Rails Engines”, which make it possible to assemble an application from several sub-applications. A Rails Engine can be thought of as a miniature application that provides additional functionality for the main application. In this respect, it is also similar to a plugin.

There are currently various extensions to the functions of iQvoc, generally publicly available. These are implemented in the form of Rails Engines. The extensions include:

| Name | Description | URL |
|----|----|----|
| iqvoc_skosxl | Extends iQvoc with an independent label entity and implements the W3C SKOS-XL standard. This makes labels uniquely identifiable and also makes it possible to represent relationships between different labels (for example, translation relationships). | <https://github.com/innoq/iqvoc_skosxl> |
| iqvoc_compound_forms | Extends iqvoc_skosxl with the part-whole relationship on a label basis (for example, the label “Abbau von natürlichen Ressourcen” consists of the label “Abbau” and the label “Natürliche Ressource”). This extension is also significant for automatic keyword assignment by AutoClassify. | <https://github.com/innoq/iqvoc_compound_forms> |
| iqvoc_inflectionals | Makes it possible to define alternative spellings and inflections of labels (for example, for Baum: Bäume, (des) Baumes). This extension also supports the generation of German and English spellings based on ending codes. | <https://github.com/innoq/iqvoc_inflectionsl> |
| iqvoc_similar_terms | This extension implements the service for returning similar concepts for a search term. | <https://github.com/innoq/iqvoc_similiar_terms> |
| iqvoc_autoclassify | This extension implements the keyword assignment service of UMTHES. The extension returns a list of concepts from the UMTHES vocabulary, including a score, matching an input text (text, URL). | <https://github.com/innoq/iqvoc_autoclassify> |

In addition to the Rails Engine extensions, there are two RDF extensions that are essential for iQvoc:

| Name | Description | URL |
|----|----|----|
| iq_triplestorage | Allows interaction with RDF triple and quad stores in Ruby. | <https://github.com/innoq/iq_triplestorage> |
| iq_rdf | Makes it possible to render RDF with the Ruby on Rails framework | <https://github.com/innoq/iq_rdf/> |

##### Development

###### Repositories

Unlike the source code of the specialist applications, the extensions already mentioned are available under OSS and are therefore also used by other developers. For this reason, the extensions must not contain application-specific code (for example, for UMTHES); instead, the class must be extended in the respective specialist application. At the same time, general functionality should not be implemented in the specialist applications, but should be made available to the general public through the OSS repositories.

This is illustrated by way of example using `concept.rb`. The most basic `iqvoc/app/models/concept/base.rb` is located in iQvoc, but is extended there directly by the SKOS concept class. iQvoc-SKOS-XL then extends the concept class in turn to incorporate the changes needed for SKOS-XL, before the concept is finally defined in UMTHES. Alternatively, however, a class can also be written completely from scratch, as UMTHES does with `iqvoc_umt/app/models/umt_ability.rb` instead of extending `iqvoc/app/models/ability.rb`. In that case, however, the iQvoc config entry must also be adjusted.

###### Settings

Because iQvoc is a generic thesaurus framework that can be assembled from extensions, development differs from classic Ruby on Rails applications. In principle, every iQvoc class can be individually extended or overridden. The configuration for this is found under `config/initializers/iqvoc.rb`. The extended classes must be entered there so that they are also used by iQvoc. The possible settings can be found in `iqvoc/lib/iqvoc.rb` or in the classes referenced there, such as `iqvoc/lib/iqvoc/configuration/core.rb`. In UMTHES, the specific settings are set in `iqvoc_umt/config/initializers/iqvoc.rb`.

```
Iqvoc.config do |cfg|
  cfg.register_settings({
    # ...
    'available_languages' => ['de', 'en'],
    'languages.pref_labeling' => ['de'],
    'languages.notes' => ['de', 'en'],
    # ...
  })
end
```

Here, the languages in which the system and its entities are available are initially defined. These settings can be overridden through the web interface under System. Changes are stored in the database table `configuration_settings`, which takes precedence over the configuration file.

If a standard iQvoc file needs to be extended, as in the case of `Concept::UMT::Base`, for example to add a validation, the file can either be copied from iQvoc or extended, but it must also be entered in `iqvoc.rb` with `Iqvoc::Concept.base_class_name = 'Concept::UMT::Base'`. Instead of the concrete class, the code therefore uses `Iqvoc::Concept.base_class` to call methods on the concepts, so that not all class names need to be changed when extending. This works analogously for all other classes, for example for the label or ability class.

Furthermore, `Iqvoc::Entity.view_sections` (for example, Concept/XLLabel) can be used to define the tabs displayed in the respective entity views. `Iqvoc.searchable_class_names` defines the entities usable in search. Because this can sometimes make it unclear where a piece of information is rendered, the path to the view file is rendered into the page source in an environment started in development mode:

```
<!-- Partial: /Users/dev/.rbenv/versions/2.5.5/lib/ruby/gems/2.5.0/bundler/gems/sns_theme-5087ffabdcf0/app/views/layouts/_navigation.html.erb -->
```

In general, the rendered partials are defined dynamically in the respective model classes, demonstrated here by way of example using `app/models/concept/base.rb` from iQvoc:

```
# app/models/concept/base.rb
def self.inline_partial_name
  'partials/concept/inline_base'
end

def self.new_link_partial_name
  'partials/concept/new_link_base'
end

def self.edit_link_partial_name
  'partials/concept/edit_link_base'
end

def self.dashboard_path
  'dashboard_path'
end
```

These methods can then simply be overridden in an extension class.

#### Style Guide

SNS consists of three completely autonomous applications. The visual appearance of the applications is largely identical, so that switching between the applications does not feel like a visual break to users. This is achieved through a unified style guide, which is developed in isolation and used by every application.

The source code of the UBA style guide used by SNS is available here: <https://github.com/innoq/uba-bootstrap-theme>

Technically, the style guide is based on Bootstrap 5. The style guide is referenced by every application as an NPM dependency in the `package.json` file. The respective application pulls in the central assets (stylesheets, JavaScript, images, and fonts) at build time during deployment. It is therefore possible for the applications to be based on different versions of the central style guide. In addition to the central assets, the applications also define specific stylesheets and JavaScript functions.

When updating the Bootstrap version used, the central style guide must be updated first. Afterward, the HTML markup of all iQvoc applications may need to be adjusted to the new version.

#### Semantic Web Basics

##### Semantic Web

The internet is ubiquitous today and can no longer be imagined away from everyday life. The World Wide Web (WWW) has transformed entire industries and created new business models. This makes the web a symbol of the development from an industrial society to an information society.

The internet is, for the most part, created for humans. The content of web pages can indeed be captured by machines (for example, by search engines), but genuinely capturing context and understanding meaning is only possible to a limited extent for machines. A network understandable to both humans and machines, in which goods and services can be brokered and questions understood and automatically answered, is referred to as the next stage in the evolution of the internet.

Two approaches exist for this. The first approach is based on methods of artificial intelligence that aim to transfer human cognitive perception to machines.

An orthogonal approach is that of the Semantic Web. Here, the goal is to provide content for optimized processing by machines. This implies a formal annotation of knowledge. The Semantic Web requires shifting the distributed network from the presentation layer to the data layer. Accordingly, content must in the future be linked with each other at the data layer to ensure optimized information processing.

The Semantic Web is a very large field of topics and ranges from subjects such as Linked Open Data to questions of artificial intelligence.

##### Linked Open Data (LOD)

Linked Open Data is a community effort to publish large data sets. Linked Open Data defines rules and best practices for publishing data on the basis of web standards and relating it to other data using semantic technologies. The term “open” has two meanings in this context: on one hand, data should be freely accessible, and on the other hand, it should be published exclusively through open standards. Linked Open Data dates back to 2006. In that year, Tim Berners-Lee published the article *Design Issues: Linked Data*. The following basic principles emerge from this article:

1.  Use URIs to identify things
2.  Use HTTP URIs so that these things can be accessed
3.  URIs should point to useful information, provided using the RDF and SPARQL standards
4.  Use references to other URIs, so that further knowledge becomes reachable

Linked Open Data is designed for the use of open standards and builds on the technical architecture of the internet. The first principle states that only URIs are used to identify resources. This is understood to include, in addition to web resources and real objects such as people, abstract things such as relationships and descriptions of and between objects.

The second principle describes the resolution of URIs via the Hypertext Transfer Protocol (HTTP). This allows concepts to be referenced across physical boundaries. In addition to humans, machines such as web crawlers can also be addressees. For this, the HTTP specification includes a technical implementation with content negotiation. Depending on the requesting client, a web server can respond with an HTML representation optimized for humans or a machine-readable RDF representation.

The third principle defines the use of standardized data formats. While HTML is the preferred data format for documents readable by humans, this principle describes the use of RDF. RDF allows the formal annotation of any content and supports automatic processing by machines.

The fourth principle describes the use of hyperlinks to connect data. In the Linked Data context, these hyperlinks are called RDF links. Compared to classic hyperlinks, these RDF links have, in addition to the reference, a typed, semantic meaning. For example, an RDF link between a person and a string can describe that the following string is an email address.

##### Resource Description Framework (RDF)

###### Model

The Resource Description Framework (RDF) is a graph-oriented data model for describing arbitrary things in the form of resources. RDF provides a formal language for exchanging knowledge and information. Things or resources are identified by a Uniform Resource Identifier (URI) and described using properties and concrete values. Every RDF statement is modeled in the form of a triple and consists of a subject, predicate, and object.

![RDF model](images/crosscutting-concepts/uba-sns-rdf-model.png)

Subject, predicate, and object are referenced by URIs. The object can optionally also be represented by a string literal with an optional data type. The predicate describes the semantic relationship between subject and object.

RDF follows a data-driven approach, meaning no classes are needed to form instances. This approach makes RDF very flexible. RDF consists of the RDF model and the concrete syntax for serialization. The RDF model comprises the set of all triples, consisting of subjects, predicates, and objects, and spans the graph. However, RDF alone cannot express semantics, since it only establishes relationships between things. The semantic description of objects and relationships is done through ontologies. In use, ontologies take on the role of a vocabulary. In the RDF context, a vocabulary refers to a set of identifiers for individuals, relationships, and classes.

###### Serialization

RDF graphs can be serialized into several data formats. The following section addresses common RDF serializations such as RDF/XML and the Terse RDF Query Language (Turtle).

The concrete syntax will be explained using the following example.

![RDF serialization example](images/crosscutting-concepts/uba-sns-rdf-serialialisierung-example.png)

The example shows the modeling of the person Max Mustermann using the Friend of a Friend (FOAF) vocabulary. In addition to first and last name, an email address is also modeled. The ovals in this graphical notation describe other resources. Rectangles visualize string literals.

###### RDF/XML

A widely used type of RDF serialization is RDF/XML. This serialization format uses the Extensible Markup Language (XML) as a meta-language. The encoding of triples is hierarchical. Due to the flexibility of the XML meta-language, RDF graphs can be serialized into RDF/XML in various ways. An advantage of this serialization is the wide distribution and acceptance of XML. Corresponding libraries for XML processing exist for nearly every programming language. In contrast to more modern serialization formats, RDF/XML is harder for humans to read.

The example given above would be serialized in RDF/XML as follows:

```
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:foaf="http://xmlns.com/foaf/0.1/" xmlns="http://www.example.org/max/contact.rdf#">
  <foaf:Person rdf:about="http://www.example.org/max/contact.rdf#maxmustermann">
    <foaf:mbox rdf:resource="mailto:max.mustermann@example.org"/>
    <foaf:family_name>Mustermann</foaf:family_name>
    <foaf:givenname>Max</foaf:givenname>
  </foaf:Person>
</rdf:RDF>
```

Within the root node, namespaces are replaced by prefixes. Prefixes allow a more compact syntax and contribute to readability. All triples that use a FOAF class as the subject are grouped hierarchically within a FOAF Person element.

###### Terse RDF Query Language (Turtle)

Turtle is an alternative RDF syntax that emphasizes readability. Turtle originates from a simplification of Notation3 (N3), proposed by Tim Berners-Lee in 1998.

N3 also writes triples one after another in any order and contains operators for more complex expressions such as paths and rules. The N-Triples and Turtle formats developed from N3. N-Triples dispense with the more complex expressions of the N3 syntax mentioned above and are limited to describing RDF graphs. The N-Triples serialization was subsequently extended with a shorthand notation, leading to the Turtle syntax that is widely used today.

The example given above is represented in Turtle as follows:

```
@prefix foaf: <http://xmlns.com/foaf/0.1/> .
@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
@prefix : <http://www.example.org/max/contact.rdf#> .

:maxmustermann a foaf:Person ;
  foaf:givenname "Max" ;
  foaf:family_name "Mustermann" ;
  foaf:mbox <mailto:max.mustermann@example.org> .
```

In lines 1-3, prefixes for a more compact notation are defined, analogous to the XML serialization. The period ends the sequence of an RDF triple. The Turtle serialization includes several shorthand notations. For example, an `a` used instead of a predicate abbreviates the commonly used `rdf:type`. The semicolon means that the following predicate/object combinations refer to the same subject. The predicate/object combinations in lines 6-8 therefore all refer to the subject `:maxmustermann` from line 5.

##### Simple Knowledge Organization System (SKOS)

The Simple Knowledge Organization System (SKOS) is a W3C standard for knowledge representation. SKOS provides a formal language, based on RDFS and OWL, for defining vocabularies, taxonomies, and thesauri.

While knowledge representation within a Knowledge Organization System (KOS) has been practiced for some time, processing and exchange within computer networks are not yet commonplace. SKOS was developed for this purpose. SKOS is based on the fundamental ideas of the Semantic Web and was intended, from then on, to support the modeling of reusable knowledge representations over the internet. Another criterion in the development of SKOS was easy transformation from another thesaurus standard.

The SKOS specification defines semantic relationships for defining hierarchies, associations, and links. The figure visualizes the semantic relationships of the specification:

![SKOS semantic relationships](images/crosscutting-concepts/uba-sns-skos-semantic-relation.png)

Directed arrows symbolize the `rdfs:subPropertyOf` relationship. At the top level, `skos:broaderTransitive`, `skos:narrowerTransitive`, `skos:mappingRelation`, and `skos:related` are defined as subtypes of `skos:semanticRelation`. The relationship between `skos:broaderTransitive` and `skos:narrowerTransitive` represents `owl:inverseOf` from the OWL specification. This relationship describes the opposite semantic meaning between the elements. Knowledge of the meaning of such relationships can be used to form inferences.

For this document, the semantic relationships `skos:broaderTransitive` and `skos:narrowerTransitive`, as well as their respective directly assigned subtype, are relevant. `skos:narrower` is used to model specific types of entities (for example, laptop `skos:narrower` computer). The `skos:broader` relationship describes the opposite relationship (computer `skos:broader` laptop).

#### Requirements for an Operations Provider

##### Architecture and Scaling

The SNS applications should be deployed and operated on a dedicated virtual or physical machine. All three applications run as Docker containers on a container platform. Data storage must be implemented in a logically separate, dedicated database (the databases can be operated on a shared database host).

A web server acts as a reverse proxy in front of the applications, handling the distribution to the respective application. Each application is run by a variable number of Passenger worker processes (Passenger is a Ruby application server).

![SNS architecture](images/crosscutting-concepts/uba-sns-sns-architektur.png)

###### Software

- **Operating system**: As the server operating system, we recommend the current version of Ubuntu in the LTS (Long Term Support) release.
- **Ruby**: Ruby (MRI) in the current version (at least 3.0)
- **Database**: The SNS system requires different database management systems. The environmental thesaurus and the Environmental Chronicle are based on PostgreSQL.

###### Hardware

The hardware requirements apply per machine/VM:

- **CPU**: 8 cores, 64-bit
- **RAM**: at least 16 GB RAM
- **Disk storage**: at least 80 GB, preferably SSDs

###### Monitoring

All instances should be automatically monitored by the provider. This includes standard metrics such as CPU, RAM, and I/O utilization, as well as maintaining application-critical processes. These include:

- Web server
- Application server
- Database server

###### Backup

A daily automatic backup of the system and application databases must be performed. Developers must be given the ability to independently manage and request backup processes (manual triggering, restoring, and so on), or to do so on a ticket basis.

###### Deployment and Maintenance

For the deployment of application sources as well as maintenance tasks, developers must be provided with full SSH access through a separate user; root privileges are not required for this. Developers must have the ability to independently:

- restart the web server and Docker containers
- run jobs in the context of the application directory
- connect to the database console as the respective application user

In addition to normal read, write, and delete operations, the database user also requires permissions to perform schema changes.

##### Requirements for the Maintenance/Further Development Provider

A new SNS provider, to be selected by UBA, is provided with both the current source code of SNS and SNS documentation. Introductory workshop(s) may also be possible or necessary.

###### Technologies

###### Must-have

- Many years of experience in software development and maintenance
- Git and GitHub
- SQL, PostgreSQL, and ActiveRecord
- Ruby on Rails
- Web technologies, in particular HTML and CSS
- JavaScript
- Rails hosting/deployment

###### Should-have

- RDF
- Semantic Web standards
- SKOS (https://www.w3.org/TR/skos-primer/)
- Rails Engines
- Linked Data

###### Nice-to-have

- Thesaurus/vocabulary management systems
- iQvoc (http://iqvoc.net/)

### WirSchiffenDas

#### Circuit Breaker

The shared Opossum implementation offers the decorator `@CircuitBreaker(name, fallbackMethod)` for the service clients and the factory `createCircuitBreaker(...)` for the `ClusterGateway`, which knows `ConfigClient` and `FluidsClient` only via `IConfigLookup` and `IAnalyze` respectively; the fallback publishes `failed`, but no synthetic results.

#### Status Telemetry via Kafka

`KafkaClient` implements `IEventPublisher` and encapsulates the three topics: the algorithm services produce status and results, the coordinator consumes both for its read model, EMS the upstream status.

#### Server-Sent Events

`AnalysisService` holds a process-local `ReplaySubject(50)` per `runId` and forwards status, result and overall as SSE; after the overall the UI closes the stream.

#### Invalidation of Outdated EMS Runs

Every EMS run has a monotonically increasing `version`: failure or retry of an upstream increments it and invalidates the running attempt, which then discards its result.

#### Failure Simulation

`POST /simulation/:cluster/down|up` sets the state of a service whose `/analyze` then responds with 503 – a PoC variant of the Test Harness pattern according to Nygard (chapter 5). In production the trigger is a real failure; the breakers behave the same.

#### Interfaces as Contracts (Provided/Required)

The contracts are separated from the components and live in `@shared/contracts`; the rest of the library (`http`, `kafka`, `circuit-breaker`, `simulation`, …) is infrastructure. Required interfaces are injected as an abstraction: services and `ClusterGateway` depend via `@Inject(TOKEN)` on the contract, not on a client class. The `@Module` is the assembler that binds each token to an implementation – tokens instead of abstract classes, because TypeScript interfaces do not exist at runtime and Fluids needs two bindings of the same `IAnalyze`. Provided interfaces are enforced by `implements` on the controller; every service publishes them as OpenAPI 3 under `/api-docs-json` (UI under `/api-docs`), the exported documents are in `docs/api/`. The Kafka topics are typed via `TopicContracts`, so that a message can only be published on its topic. Limitation: the TypeScript contract is bound to language and monorepo (TS-1); only the generated OpenAPI document is independent of the component.
