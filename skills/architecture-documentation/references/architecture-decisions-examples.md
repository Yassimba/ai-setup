# 9. Architecture Decisions: real examples

> Source: the arc42 documentation (docs.arc42.org, section 9 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

Section 9 of 11 real systems, as their teams wrote it. They are whole sections, not model answers. The diagrams are part of the examples, so open them.

### biking2

Use GPSBabel for converting TCX into GPX format  
**Problem:** popular JavaScript mapping frameworks provide easy ways to include geometries from GPX data on maps. Most Garmin devices, however, record track data in TCX format, so a way to convert TCX to GPX was needed. Both formats are relatively simple and, in the case of GPX, well documented.

**Constraints:** conversion needs to handle TCX files with single tracks, laps and additional points without problem. The focus of this project was on developing a modern application backend for an AngularJS SPA, not on parsing GPX data.

**Assumptions:** using an external, non-Java based tool makes it harder for people who just want to try out this application. Although well documented, both file types can contain varieties of information (routes, tracks, waypoints), which makes them hard to parse.

**Considered alternatives:** writing a custom converter, or using the existing swiss army knife for GPS data, GPSBabel — “GPSBabel converts waypoints, tracks, and routes between popular GPS receivers such as Garmin or Magellan and mapping programs like Google Earth or Basecamp. \[…\] It has been downloaded and used tens of millions of times since it was first created in 2001, so it’s stable and trusted.”

**Decision:** *biking2* uses GPSBabel for the heavy lifting of GPS related data. The project’s README states that GPSBabel must be installed. GPSBabel can be installed on Windows with an installer, and on most Linux systems through the official package manager. Under OS X it is available via MacPorts or Homebrew.

Use local file storage for image and track data  
**Problem:** *biking2* needs to store “large” objects: image data (biking and gallery pictures) as well as track data.

**Considered alternatives:** cloud storage like S3, or the local file system.

**Decision:** local file system, to avoid spending much effort evaluating cloud services. If *biking2* should ever need to run in a cloud based setup, an abstraction over the local filesystem currently used would need to be created.

Use a database centric approach  
**Problem:** *biking2* was not conceived as database centric in the beginning. Hibernate entities had been modelled, and the database was set up with Hibernate’s automatic DDL. Analytic functions were not used; computation was done in memory instead.

**Considered alternatives:** a database centric approach, as described in “Live with your SQL-fetish and choose the right tool for the job”.

**Decision:** in late 2019, that decision was implemented. Flyway was introduced to create tables and other migrations via SQL scripts. Based on a database that is actually under our control, a jOOQ schema is generated, on which all SQL generation for computing statistics is done.

### docToolchain v4

All architecture decisions are evaluated against the quality scenarios defined in the Quality Requirements section. docToolchain v4 represents a fundamental shift: from a Gradle-based build tool to an LLM-native docs-as-code platform. v3 is the current production version.

The ADRs themselves live in the register at `src/docs/arc42/adrs/` and are included below. Statuses follow Nygard values (Proposed / Accepted / Superseded / Deprecated). `Accepted (inferred)` marks decisions whose rationale was reconstructed from the codebase (carried forward from v3).

| ADR | Title | Status |
|----|----|----|
| ADR-1 | Use Groovy as Primary Scripting Language | Accepted (inferred) |
| ADR-2 | Separate Core Logic from Gradle | Superseded by ADR-3 |
| ADR-3 | Remove Gradle — Direct Groovy Script Execution | Accepted (for v4) |
| ADR-4 | Replace jBake for Static Site Generation | Accepted (for v4) |
| ADR-5 | LLM-Native Architecture | Accepted (for v4) |
| ADR-6 | AsciiDoctor as External Tool with Versioned Auto-Installation | Accepted (for v4) — revised (AsciidoctorJ embedded) |
| ADR-7 | `lib/` Directory for Remaining Java Dependencies | Accepted (for v4) |
| ADR-8 | Actionable Error Guidance | Accepted (for v4) — carrier pending (R-004) |
| ADR-9 | Server-Based Diagram Rendering via Kroki-Compatible API | Accepted (for v4) — not yet implemented (R-007) |
| ADR-10 | Risk-Based Quality Assurance (Vibe-Coding Risk Radar) | Accepted |
| ADR-11 | Tier 2 Mitigation Implementation | Accepted |
| ADR-12 | Tasks Are Self-Contained Groovy Scripts — No Compiled Core Module at Runtime | Accepted (port pending) |
| ADR-13 | `dtcw4` → `dtcw` Wrapper Delegation | Accepted (inferred) |
| ADR-14 | Task Discovery via `// @task` Marker | Accepted (inferred) |
| ADR-15 | Structural Diagrams as Architecture-as-Code (Bausteinsicht model, PlantUML render) | Accepted (for v4) — export wiring deferred |
| ADR-16 | Project-Local Tasks — Custom Tasks and Monkey-Patching | Accepted (for v4) |
| ADR-17 | `dtc.scriptsHome` — Resolve `lib/` Helpers from the Installation | Accepted (for v4) |
| ADR-18 | v4 Task Dispatch Moves into a Groovy Launcher | Accepted (for v4) |
| ADR-TBD-1 | Confluence API Version Strategy | Proposed |
| ADR-TBD-2 | Jira Cloud vs. Server Client Architecture | Proposed |

#### ADR-1: Use Groovy as Primary Scripting Language

- **Status**: Accepted (inferred) — carried forward from v3, rationale reconstructed from the codebase
- **Context**: docToolchain uses scripts in multiple languages. The team needed a consistent primary language for maintainability.
- **Decision**: Use Groovy for all scripting tasks. Exception: Visual Basic for Windows COM automation (Enterprise Architect, PowerPoint export) where no Java library exists.
- **Alternatives considered**:

| Criterion | Groovy | Kotlin (script) | Plain Java |
|----|----|----|----|
| No compilation step (QS-11) | +1 (runs as script) | 0 (kotlinc startup is slow) | –1 (requires compile) |
| Java interop / ecosystem reuse | +1 (seamless) | +1 (seamless) | +1 (native) |
| Contributor friendliness (QS-1) | +1 (forgiving, dynamic) | 0 (stricter, less known here) | –1 (verbose, ceremony) |
| Config DSL (`ConfigSlurper`) | +1 (built-in) | –1 (no equivalent) | –1 (none) |
| Existing codebase fit | +1 (already Groovy) | –1 (full rewrite) | 0 (partial) |
| **Total** | **+5** | **–1** | **–3** |

- **Quality Tradeoffs**:
  - Supports **QS-1 (Extensibility)**: Contributors need only one language to extend the system.
  - Supports **QS-2 (Portability)**: Groovy runs on the JVM, same bytecode on all platforms.
  - Supports **QS-11 (Script-first)**: Groovy scripts run without compilation.
  - Compromises **QS-2 (Portability)** partially: VBScript exceptions limit some features to Windows.

#### ADR-2: Separate Core Logic from Gradle — SUPERSEDED

- **Status**: Superseded by ADR-3
- **Context**: ADR-2 proposed isolating business logic into a compiled `core/` submodule (Shadow JAR) to decouple from Gradle.
- **Superseded because**: v4 removes Gradle entirely (ADR-3) and reverts to scripts as the primary code organization. Compiled code requires a build step that slows the edit-run cycle. Scripts are easier to adapt and maintain, especially for community contributors. The problem ADR-2 tried to solve (Gradle coupling) is better addressed by removing Gradle, not by adding a compilation layer.

#### ADR-3: Remove Gradle — Direct Groovy Script Execution

- **Status**: Accepted (for v4)
- **Context**: Gradle has been the task orchestration framework since docToolchain’s inception. Over time it has caused significant problems:
  - Slow startup (~95 seconds first run, 10-15 seconds subsequent runs)
  - Complex configuration hard for contributors to understand
  - Tight coupling between business logic and build system
  - Gradle daemon management issues (zombie processes, port conflicts)
  - Dependency resolution overhead for simple documentation tasks
- **Decision**: Remove Gradle entirely. The `dtcw` wrapper invokes Groovy scripts directly via the `java`/`groovy` runtime. AsciiDoctor is an external CLI tool, auto-installed by dtcw (ADR-6). Task orchestration is handled by simple script conventions, not a build framework.
- **Alternatives considered**:

| Criterion | Keep Gradle | dtcw + Groovy direct | Switch to Maven | Custom task runner |
|----|----|----|----|----|
| Startup time | –1 | +1 | 0 | +1 |
| Contributor friendliness | –1 | +1 | 0 | 0 |
| Ecosystem compatibility | +1 | 0 | +1 | –1 |
| Maintenance burden | –1 | +1 | 0 | 0 |
| LLM-friendliness | –1 | +1 | –1 | +1 |
| **Total** | **–3** | **+4** | **0** | **+1** |

- **Quality Tradeoffs**:
  - Supports **QS-9 (Fast startup)**: No Gradle wrapper, no daemon, no dependency resolution. Startup under 3 seconds.
  - Supports **QS-11 (Script-first)**: Scripts are the primary code artifacts, no compilation needed.
  - Supports **QS-1 (Extensibility)**: Adding a feature requires no build system knowledge.
  - Supports **QS-3 (Usability)**: Simpler mental model for contributors.
  - Risk on **QS-14 (v3 compatibility)**: v3 projects using `./gradlew` directly will need to switch to `./dtcw`. The `dtcw` interface remains stable.
- **Consequences**: `build.gradle`, `settings.gradle`, `gradle.properties`, `libs.versions.toml`, and the `gradle/` wrapper directory are removed. The `core/` module is dissolved back into scripts. Dependencies are managed as JARs in a `lib/` directory or downloaded on demand. This decision creates risk *R-002 (v3 migration path)* — Gradle-based workflows break — and *R-003 (script loading and classpath conflicts)* now that Gradle no longer resolves dependencies; both are tracked in the Risks and Technical Debt section.

#### ADR-4: Replace jBake for Static Site Generation

- **Status**: Accepted (for v4) — implemented in v4.0 as `MicrositeBaker` (`scripts/lib/MicrositeBaker.groovy`, see Chapter 8)
- **Context**: jBake is the current static site generator for docToolchain’s microsite feature. Critical problems:
  - **Unmaintained**: Governance crisis (Issue \#785). PRs not reviewed. v2.7.0 not published to Maven Central.
  - **Apple Silicon**: Does not run on modern Macs without workarounds (OrientDB JNI issue \#709). Fix exists but is not released.
  - **Java 21 incompatible**: Bundled Groovy too old for JDK 21 class files (Issue \#797).
  - **Heavy**: OrientDB adds 38MB of JARs for a database that could be an in-memory list.
  - **Best available fork**: rschwietzke/jbake removes OrientDB + upgrades to Java 21 (PR \#800), but is stuck waiting for review.
- **Decision**: Build a custom Groovy-based static site generator using Groovy SimpleTemplate. The core requirement is: AsciiDoc files + templates -\> static HTML site with navigation, search, and theming.
- **Alternatives considered**:

| Criterion | jBake Fork (rschwietzke) | Custom Groovy SSG |
|----|----|----|
| Groovy template reuse | +1 | +1 |
| Stack consistency | 0 (external Java project) | +1 (own code) |
| Maintenance control | 0 (dependent on fork maintainer) | +1 (full control) |
| Apple Silicon | +1 (fork removes OrientDB) | +1 |
| Implementation effort | +1 (fork exists, PR \#800) | –1 (must be developed) |
| Dependency footprint | –1 (jBake + ~15 JARs) | +1 (no additional JARs) |
| Future-proofing (Phase 2 LLM UI) | –1 (jBake rendering pipeline limits control) | +1 (full control over HTML output) |
| Gradle independence | –1 (needs custom runner or jBake Java API) | +1 (pure Groovy script) |
| **Total** | **0** | **+5** |

> **Note:** With AsciiDoctor externalized (ADR-6), the custom SSG only needs to handle template rendering and content model — AsciiDoc processing is done by the external AsciiDoctor CLI. This reduces the estimated effort to ~300 LOC of new code. Metadata parsing (~50 LOC) and menu builder (167 LOC) are reused from v3’s `generateSite.gradle` and `menu.groovy`.

- **Quality Tradeoffs**:
  - Supports **QS-10 (Apple Silicon)**: No OrientDB, no JNI issues.
  - Supports **QS-13 (Modern UI)**: Full control over output HTML enables modern theme.
  - Supports **QS-11 (Script-first)**: Generator is a Groovy script, not a compiled plugin.
  - Risk on **QS-8 (Performance)**: Must match jBake generation speed (~5s for typical sites).
  - Risk on **QS-14 (v3 compatibility)**: Must support jBake metadata headers (`:jbake-title:`, `:jbake-type:`) for backward compatibility.
- **Consequences**: Existing 23 Groovy SimpleTemplate files can be reused with minimal changes. The custom SSG parses AsciiDoc metadata (`:jbake-*:` attributes) itself — a simple regex pass over file headers (~20 LOC, reused from v3’s `generateSite.gradle`). AsciiDoctor CLI handles HTML rendering (ADR-6). No database — in-memory content model. Modern UI theme replaces Docsy (Phase 1: modern look; Phase 2: LLM-augmented UI in future version). This decision creates risk *R-001 (custom site generator maturity)* — feature-parity and regression risk — tracked in the Risks and Technical Debt section.

#### ADR-5: LLM-Native Architecture

- **Status**: Accepted (for v4)
- **Context**: The GenAI era changes how documentation is created and consumed. Traditional export scripts (EA, PPT, Visio, Excel) address a workflow where humans manually extract data from tools. LLMs can handle these transformations directly. Meanwhile, LLMs need structured document access (daCLI) and benefit from Skills, Prompts, and Semantic Anchors.
- **Decision**: Shift docToolchain’s strategic focus toward LLM-native tooling:
  - **daCLI integration**: MCP server for structured document access (10 tools, already operational)
  - **Semantic Anchors and Contracts**: Precise reference terms (anchors like “arc42”, “SOLID”, “Docs-as-Code”) and bundled working agreements (contracts in `CLAUDE.md`) that enable consistent LLM collaboration without verbose instructions
  - **Skills and Prompts**: Reusable LLM interaction patterns for documentation tasks (arc42 generation, ADR creation, quality scenario extraction — see LLM-Prompts repository)
  - **Bausteinsicht integration**: Architecture-as-code with JSONC models and bidirectional draw.io sync — LLMs read/write JSONC natively
- **Quality Tradeoffs**:
  - Supports **QS-12 (LLM Friendliness)**: Structured document access via MCP. Semantic Anchors and Contracts enable precise, consistent LLM communication.
  - Supports **QS-1 (Extensibility)**: New capabilities can be added as Prompts/Skills without code changes.
  - Supports **QS-3 (Usability)**: LLMs lower the barrier to creating quality architecture documentation.
- **Consequences**: Existing scripts remain available but strategic investment shifts to MCP tools, Prompts, and Semantic Anchors. The docToolchain ecosystem becomes: docToolchain (generation) + daCLI (LLM access) + Bausteinsicht (architecture diagrams) + LLM-Prompts (interaction patterns). Traditional scripts are maintained but not the primary growth area.

#### ADR-6: AsciiDoctor as External Tool with Versioned Auto-Installation

- **Status**: Accepted (for v4) — **revised**: the analysis below favoured the external CLI, but v4 as built **embeds AsciidoctorJ in-process** (the external-CLI option was *not* adopted). See the *Revision* note after the matrix; the footprint consequences are reflected in ADR-7 and Chapter 11.
- **Context**: In v3, AsciiDoctor is embedded as `asciidoctorj` — a Java wrapper that bundles JRuby (~30 MB). Together with transitive dependencies, this adds ~25 JARs and ~45 MB to the classpath. JRuby initialization adds 2-3 seconds to every startup. AsciiDoctor also exists as a standalone CLI tool installable via `gem`, `brew`, or `apt`.
- **Decision**: Use AsciiDoctor as an external tool, auto-installed by `dtcw` in a pinned version. This follows the same pattern as Java auto-installation. AsciiDoctor CLI supports batch processing (`asciidoctor *.adoc`), so 50 files are handled in one process invocation.
- **Alternatives considered**:

| Criterion | Library (asciidoctorj) | External Tool | Both (fallback) |
|----|----|----|----|
| Startup overhead (QS-9) | 0 (2-3s JRuby init) | +1 (no JRuby) | +1 |
| Throughput 50 pages (QS-9) | 0 | 0 (batch mode) | 0 |
| First-run experience (QS-3) | +1 (bundled) | 0 (auto-installed by dtcw) | 0 |
| Distribution size (QS-6) | –1 (+45 MB) | +1 (0 MB) | 0 |
| Offline capability (QS-2) | +1 (always available) | 0 (offline after install) | +1 |
| Determinism (QS-4) | +1 (exact JAR version) | 0 (dtcw pins version) | 0 |
| Docker compatibility (QS-2) | 0 | 0 | 0 |
| Apple Silicon (QS-10) | 0 | 0 | 0 |
| Solution complexity | 0 | 0 | –1 (two code paths) |
| **Total** | **+2** | **+2** | **+1** |

At equal score, **QS-9 (Startup + Throughput) is Quality Goal \#1** and breaks the tie in favor of the external tool. The –1 for First-Run and Determinism in the raw external-tool score are eliminated by `dtcw` auto-installing a pinned version.

> **Revision — embedded AsciidoctorJ was chosen, not the external CLI**
>
> v4 as built **embeds AsciidoctorJ in-process** (`generateHTML.groovy` imports `org.asciidoctor.Asciidoctor` and calls `Asciidoctor.Factory.create()`; `lib/` ships `asciidoctorj-*.jar` and `jruby-*.jar`). The external-CLI decision above was reversed during implementation because the *Library* column wins on the criteria that turned out to matter most in practice:
>
> - **First-run / determinism (QS-3/QS-4):** no `gem`/Ruby toolchain to install or pin per machine — the exact renderer ships in `lib/`.
> - **Apple Silicon / portability (QS-10):** a single bundled JVM artifact, no native gem builds.
> - **Bundled diagram support:** AsciidoctorJ carries `asciidoctor-diagram`, so diagrams render without a separate tool (see ADR-9).
>
> The cost is the footprint and startup the matrix scored against the Library: JRuby adds ~1-2s to first render, and the `asciidoctorj`/`jruby` JARs stay in `lib/` (~49 MB). That cost is recorded honestly in **ADR-7** (real footprint: 177 JARs / ~126 MB) and as technical debt in **Chapter 11**. Re-externalising AsciiDoctor to reclaim the footprint remains an option for a future version.

- **Quality Tradeoffs**:
  - Supports **QS-9 (Startup + Throughput)**: No JRuby overhead. Batch processing for multiple files.
  - Supports **QS-6 (Installability)**: Distribution 45 MB smaller. AsciiDoctor installed automatically on first use.
  - Neutral on **QS-4 (Determinism)**: `dtcw` pins the AsciiDoctor version (e.g., `gem install asciidoctor:2.0.23`).
  - Neutral on **QS-3 (First-Run)**: Auto-installation is transparent — same UX as Java auto-install.
- **Consequences** (as built, per the *Revision* above): scripts call the **AsciidoctorJ Java API** in-process — there is no external `asciidoctor` CLI step in `dtcw`. The `asciidoctorj`, `asciidoctorj-diagram`, `asciidoctorj-pdf`, and JRuby JARs are **retained** in `lib/` (the original plan to remove them was not carried out). This keeps v4 self-contained at the cost of footprint and JRuby startup — the real `lib/` footprint is **177 JARs / ~126 MB** (ADR-7), tracked as technical debt in the Risks and Technical Debt section.

#### ADR-7: lib/ Directory for Remaining Java Dependencies

- **Status**: Accepted (for v4)
- **Context**: AsciiDoctor is embedded as AsciidoctorJ (ADR-6, revised), so the Java dependencies that ship in `lib/` are:
  - AsciidoctorJ + `asciidoctor-diagram` + JRuby (~49 MB) — in-process rendering
  - Groovy runtime (~15 JARs, ~10 MB)
  - jsoup 1.18.1 (1 JAR, 0.5 MB) — HTML parsing for Confluence publishing
  - Apache HttpClient 5.3 (~5 JARs, ~2 MB) — REST API calls to Confluence/Jira
  - Apache POI 5.3.0 (~10 JARs, ~10 MB) — Excel export (only needed for exportExcel)
  - plus transitive dependencies of all of the above
  - **Actual total: 177 JARs, ~126 MB** (`ls lib/*.jar | wc -l` = 177; `du -sh lib/` = 126M). The early estimate of ~30 JARs / 23 MB assumed AsciiDoctor would be externalized; embedding it (ADR-6, revised) is the dominant contributor.
- **Decision**: Ship all JARs in a `lib/` directory. `dtcw` sets the classpath via `java -cp lib/*`. No runtime resolution, no Grape, no downloads.
- **Rationale**: A bundled `lib/` gives zero resolution overhead (supports QS-9), full offline capability, and determinism — every user gets the exact same JARs. The simplest possible solution. The trade-off is size: the real footprint is ~126 MB (not the 23 MB first estimated), driven by embedding AsciidoctorJ/JRuby (ADR-6, revised) — recorded as technical debt in Chapter 11.
- **Alternatives considered**:

| Criterion | Bundled `lib/` | Grape (`@Grab`) | Maven resolve at runtime |
|----|----|----|----|
| Startup overhead (QS-9) | +1 (one classpath glob) | 0 (cache hit fast, first run slow) | –1 (resolution every run) |
| Offline capability (QS-2) | +1 (no network) | 0 (offline after first grab) | –1 (needs network) |
| Determinism (QS-4) | +1 (pinned at release) | 0 (cache can drift) | –1 (resolves latest unless locked) |
| Distribution size (QS-6) | 0 (+23 MB) | +1 (download on demand) | +1 (download on demand) |
| Simplicity / debuggability | +1 (just files) | 0 (Grape config) | –1 (resolver config) |
| **Total** | **+4** | **+1** | **–3** |

- **Quality Tradeoffs**:
  - Supports **QS-9 (Startup + Throughput)**: Zero dependency resolution overhead. Classpath construction is one glob: `lib/*`.
  - Supports **QS-4 (Determinism)**: Exact JARs pinned at release time.
  - Supports **QS-2 (Offline)**: Works without internet after installation.
  - Risk on **QS-6 (Distribution size)**: the real footprint is ~126 MB — *larger* than v3’s Gradle distribution (~50 MB), because AsciidoctorJ/JRuby are embedded rather than externalized. Making the POI and AsciidoctorJ JARs optional/lazy is a tracked future optimization (Chapter 11 debt).
- **Consequences**: Release process must resolve all transitive dependencies and package them into `lib/` (177 JARs today). A simple shell script or one-time Gradle/Maven call at release time handles this. The ~126 MB footprint is the main downside; POI and AsciidoctorJ/JRuby JARs could be made optional/lazy in a future optimization (load only when the task needs them) — tracked as technical debt in the Risks and Technical Debt section. This decision creates risk *R-005 (release-time dependency resolution)* — a tampered or vulnerable JAR (threat T-006) would reach every user — and contributes to *R-003 (script loading and classpath conflicts)*; both are tracked in the Risks and Technical Debt section.
  - Affects **QS-2 (Portability)**: All options work cross-platform. Docker image can pre-bundle JARs.
  - Affects **QS-3 (Usability)**: lib/ is simplest to understand. Grape is most Groovy-idiomatic.
  - Affects **QS-6 (Installability)**: Download-on-demand keeps the initial download small.

#### ADR-8: Actionable Error Guidance

- **Status**: Accepted (for v4) — **carrier implemented; rollout in progress**. The hierarchy and top-level handler below exist in `scripts/lib/DtcException.groovy` (`DtcError.report()` maps each type to a differentiated exit code; `DtcError.redact()` masks secret-shaped values), unit-tested in `DtcExceptionSpec`. Seven tasks are migrated (`generateHTML`, `generatePDF`, `publishToConfluence`, `copyThemes`, `lintAsciiDoc`, `generateCICD`, `downloadTemplate`): they throw `DtcConfigException`/`DtcApiException`/`DtcException` with guidance and route everything through a single top-level handler (differentiated exit codes 0/1/2/3). The remaining task scripts still use `System.exit` + `println` and are migrated incrementally (risk **R-004**). `redact()` also delivers the T-002 secret-redaction mitigation for script-level error output, and `DtcRestClient` redacts its own HTTP error output via the same logic (Chapter 8).

- **Context**: v3 error handling is inconsistent: `RuntimeException` in core, `GradleException` in scripts, `println` + silent continuation in some scripts. With Gradle removed, `GradleException` is gone. More importantly, the fundamental problem is not *how* errors are thrown, but *what* the user sees. v3 shows stack traces and technical error messages. Users cannot determine what to do next.

  Real example from v3: PDF generation fails with a cryptic `IOException: Access denied` when the output PDF is still open in Adobe Acrobat. Users who know the tool recognize this — new users are stuck.

- **Decision**: Every user-recoverable error must include an **actionable remediation step** — not what went wrong, but what the user should do to fix it. Implemented as a lightweight exception hierarchy with mandatory guidance messages (`scripts/lib/DtcException.groovy`):

  ```
  // Shared helper (lib/DtcException.groovy, ~25 LOC)
  class DtcException extends RuntimeException {
      String guidance  // What the user should do
      int exitCode
      DtcException(String guidance, int exitCode = 1, Throwable cause = null) {
          super(guidance, cause)
          this.guidance = guidance
          this.exitCode = exitCode
      }
  }
  class DtcConfigException extends DtcException {
      DtcConfigException(String guidance) { super(guidance, 2) }
  }
  class DtcApiException extends DtcException {
      DtcApiException(String guidance) { super(guidance, 3) }
  }

  // Usage in scripts:
  if (!outputFile.canWrite()) {
      throw new DtcException(
          "Die Datei ${outputFile.name} ist gesperrt. " +
          "Bitte schließe sie in deinem PDF-Viewer und führe den Befehl erneut aus."
      )
  }

  if (!configFile.exists()) {
      throw new DtcConfigException(
          "Config-Datei '${configFile.name}' nicht gefunden. " +
          "Erstelle sie mit: ./dtcw4 downloadTemplate"
      )
  }

  if (response.statusCode == 401) {
      throw new DtcApiException(
          "Confluence-Authentifizierung fehlgeschlagen. " +
          "Prüfe confluence.api/credentials in docToolchainConfig.groovy bzw. die passenden Umgebungsvariablen."
      )
  }

  // Top-level runner (in dtcw wrapper or bootstrap script):
  try { script.run() }
  catch (DtcConfigException e) { System.err.println("⚙ ${e.guidance}"); System.exit(2) }
  catch (DtcApiException e)    { System.err.println("🌐 ${e.guidance}"); System.exit(3) }
  catch (DtcException e)       { System.err.println("→ ${e.guidance}"); System.exit(1) }
  catch (Exception e)          { System.err.println("BUG: ${e.message}"); e.printStackTrace(System.err); System.exit(99) }
  ```

  Exit codes: 0 = success, 1 = user-fixable error, 2 = config error, 3 = API/network error, 99 = bug.

  Stack traces are shown **only** for exit code 99 (bugs). All other errors show only the guidance message.

- **Alternatives considered**:

| Criterion | A: Exit + stderr (plain) | B: Exception hierarchy with guidance | C: Return codes |
|----|----|----|----|
| Actionable guidance (QS-15) | 0 (message is free-form, no structure enforces guidance) | +1 (guidance field is mandatory in constructor) | 0 (message is free-form) |
| No silent failures (QS-4) | +1 (try/catch enforces handling) | +1 | –1 (easy to forget check) |
| Differentiated exit codes (QS-5) | 0 (only 0/1) | +1 (0/1/2/3/99) | +1 |
| Compatibility with existing code | 0 | +1 (existing exceptions wrapped) | –1 (rewrite needed) |
| Script-first simplicity (QS-11) | +1 (no imports) | 0 (one import) | 0 (new pattern) |
| **Total** | **+2** | **+4** | **–1** |

- **Quality Tradeoffs**:
  - Supports **QS-17 (Actionable Guidance)**: The `guidance` field in `DtcException` enforces that every thrown error contains a user-actionable message. This is not optional — it’s the constructor parameter.
  - Supports **QS-4 (Reliability)**: No more silent `println` + continue. Every error is thrown and caught at the top level.
  - Supports **QS-5 (CI/CD)**: Differentiated exit codes (2=config, 3=API, 99=bug) enable targeted CI/CD responses.
  - Neutral on **QS-11 (Script-first)**: One import per script (`import DtcException`). ~25 LOC in a shared file.
- **Consequences**: Every script must use `DtcException` (or subclass) instead of `println` for errors. Existing `RequestFailedException` is replaced by `DtcApiException`. A catalog of common error scenarios with guidance messages should be maintained (see examples in Risks section). The guidance messages should be in English (matching the codebase language), with the tone of a helpful colleague, not a system log. This decision *mitigates* risk *R-004 (residual inconsistent error handling)* in the Risks and Technical Debt section: until every script adopts `DtcException`, the mixed-error-handling risk remains tracked.

#### ADR-9: Server-Based Diagram Rendering via Kroki-Compatible API

- **Status**: Accepted (for v4) — **decided; not yet implemented**. The `diagramServer` config key, the auto-started local Kroki container, and the QS-16 external-URL warning described below do **not** exist in code yet (risk **R-007**). Today diagrams render through the embedded `asciidoctor-diagram` (AsciidoctorJ, ADR-6 revised), and `DiagramToolHints.groovy` points users at the public `kroki.io` *with no warning* — which is exactly the privacy gap this ADR closes. Goal \#1 (no implicit cloud processing) is therefore met today only because the default render path happens to be local, not because the documented control is enforced.

- **Context**: With AsciiDoctor embedded (ADR-6, revised), diagram rendering (PlantUML, Mermaid, GraphViz, Ditaa, C4, BPMN) requires either locally installed tools or a diagram server. Local tools mean installing PlantUML (Java), Graphviz (C binary), Mermaid (Node.js) — different package managers per OS, per tool. A diagram server reduces this to one URL.

  Kroki provides a unified HTTP API for 20+ diagram formats. Crucially, Kroki is **compatible with GitLab’s built-in PlantUML server API**. Large enterprises running GitLab already have a PlantUML server — replacing it with Kroki gives them all diagram formats for free. This makes enterprise adoption frictionless.

- **Decision**: Use a **Kroki-compatible diagram server** as the rendering strategy. The user configures one URL — everything else follows. The default is `docker` (a local Kroki container), which keeps all diagram source on the machine and satisfies quality goal \#1 (no implicit cloud processing). Users may opt in to the public `https://kroki.io/` service or, for enterprises, point to their own Kroki or GitLab PlantUML server.

  Configuration (one line in `docToolchainConfig.groovy`):

  ```
  // Option 1: dtcw starts a local Kroki Docker container automatically
  diagramServer = 'docker'

  // Option 2: Public Kroki service
  diagramServer = 'https://kroki.io/'

  // Option 3: Enterprise server (GitLab PlantUML / self-hosted Kroki)
  diagramServer = 'https://gitlab.company.com/kroki/'
  ```

  When `diagramServer = 'docker'` (default), dtcw checks if Docker is available, starts `yuzutech/kroki` as a container on port 8000, and sets the URL to `http://localhost:8000/`. The container persists between runs — dtcw only starts it if not already running.

  **Privacy rule (QS-16):** When `diagramServer` points to an external URL (anything other than `docker` or `localhost`), docToolchain prints a warning on every run:

  ```
  ⚠ Diagramm-Quelltexte werden an kroki.io gesendet.
    Für lokale Verarbeitung setze diagramServer = 'docker' in docToolchainConfig.groovy.
  ```

  No data leaves the machine without the user’s explicit, informed configuration. The default `docker` mode processes everything locally.

  `asciidoctor-diagram` receives the resolved URL via `:diagram-server-url:` and `:diagram-server-type: kroki_io` attributes.

- **Alternatives considered**:

| Criterion | Local tools (dtcw installs) | Diagram server (Kroki URL) | Kroki bundled in Docker |
|----|----|----|----|
| Usability / Zero-config (QS-3) | –1 (multiple tools to install per OS) | +1 (one URL) | +1 (just works) |
| LLM-managed config (QS-15) | –1 (LLM must know per-OS install commands) | +1 (one config key: `diagramServer`) | +1 (no config needed) |
| Enterprise adoption | 0 | +1 (reuse GitLab PlantUML/Kroki server) | –1 (conflicts with enterprise infra) |
| Format breadth (Mermaid, BPMN, C4…) | –1 (each format = separate install) | +1 (20+ formats via one service) | +1 |
| Portability / Apple Silicon (QS-10) | –1 (Graphviz ARM builds vary) | +1 (server-side, platform-irrelevant) | +1 |
| Offline capability (QS-2) | +1 (local binaries) | 0 (needs network to server) | +1 (embedded) |
| Distribution size | +1 (no overhead) | +1 (no overhead) | –1 (+200 MB image) |
| Actionable guidance (QS-16) | 0 (which tool? which OS? which version?) | +1 (“Set diagramServer in config”) | +1 |
| **Total** | **–2** | **+7** | **+4** |

- **Quality Tradeoffs**:
  - Supports **QS-15 (LLM-managed Config)**: One config key (`diagramServer`). An LLM understands “set the diagram server URL” — no per-OS tool installation knowledge needed.
  - Supports **QS-3 (Usability)**: One URL instead of installing PlantUML + Graphviz + Mermaid + Node.js.
  - Supports **QS-10 (Apple Silicon)**: Rendering happens server-side — no local native binaries.
  - Supports **QS-17 (Actionable Guidance)**: If diagram rendering fails, the message is: “Setze `diagramServer = 'https://kroki.io/'` in docToolchainConfig.groovy” — not “install PlantUML from https://… and add it to PATH”.
  - Risk on **QS-2 (Offline)**: Requires network access to diagram server. Mitigation: enterprises run Kroki locally. For fully offline scenarios, local PlantUML remains an option via `asciidoctor-diagram` without server config.
- **Consequences**: `docker` (a local Kroki container) is the default diagram server, so no diagram data leaves the machine unless the user explicitly configures an external URL (QS-16). `asciidoctor-diagram` configuration attributes are set automatically based on the `diagramServer` config key. Enterprise users point to their GitLab PlantUML server or self-hosted Kroki. The docToolchain Docker image does NOT bundle Kroki — it connects to the configured server. A `docker-compose.yml` example is provided for users who want to run Kroki locally alongside docToolchain.

#### ADR-10: Risk-Based Quality Assurance (Vibe-Coding Risk Radar)

- **Status**: Accepted

- **Context**: docToolchain v4 uses AI-assisted development (Claude Code). AI-generated code carries risks that depend on code type, language safety, deployment context, data sensitivity, and blast radius. Without a systematic framework, mitigation measures are applied inconsistently — some areas are over-tested while critical gaps remain.

  The Vibe-Coding Risk Radar provides a dimension-based risk assessment model that maps code to one of four tiers, each with cumulative mitigation requirements.

- **Decision**: Adopt the Vibe-Coding Risk Radar as the quality assurance framework. The risk assessment is documented in `CLAUDE.md` (machine-readable for AI agents) and reviewed when the codebase changes significantly.

**Assessment result (2026-03-30):**

| Dimension | Score | Level | Evidence |
|----|----|----|----|
| Code Type | 2 | Business Logic | Doku-Generierung + REST-Client für Jira/Confluence (read/publish, kein eigener API-Server) |
| Language | 2 | Dynamically typed | 81 .groovy, 32 .gradle files |
| Deployment | 1 | Internal tool | Open-Source CLI, lokal oder in CI/CD, kein Server/Service |
| Data Sensitivity | 1 | Internal business data | Verarbeitet Dokumentation, Credentials nur durchgereicht |
| Blast Radius | 1 | Performance / DoS | Kaputte Doku oder fehlerhafte Confluence-Seiten, Quellen in Git |

**Tier 2 — Extended Assurance** (determined by Code Type + Language = 2).

Required mitigations for Tier 2 (cumulative with Tier 1):

| Measure | Status | Details |
|----|----|----|
| Linter & Formatter | ✅ | shellcheck in CI |
| Type Checking | ❌ | Groovy is dynamically typed, no static analysis configured |
| Pre-Commit Hooks | ❌ | Not configured |
| Dependency Check | ❌ | No audit step in CI |
| CI Build & Tests | ✅ | GitHub Actions (build, test, shellcheck, BATS) |
| SAST | ✅ | CodeQL |
| AI Code Review | ✅ | Claude Code reviews on PRs |
| Property-Based Tests | ❌ | Not configured |
| SonarQube Quality Gate | ✅ | SonarCloud as external PR check |
| Sampling Review | ✅ | PR-based review process |

5/10 mitigations present. Pending: type checking, pre-commit hooks, dependency audit, property-based tests.

- **Alternatives considered**:

| Criterion | No framework | Risk Radar | Full formal review |
|----|----|----|----|
| Consistency of QA measures | –1 (ad-hoc) | +1 (systematic per dimension) | +1 |
| Overhead | +1 (none) | 0 (one-time assessment + updates) | –1 (heavy process) |
| AI-agent awareness | –1 (no machine-readable risk info) | +1 (in CLAUDE.md) | 0 |
| Proportionality to risk | –1 (same effort for UI and crypto) | +1 (tier-based) | –1 (over-invests on low risk) |
| Community contributor friendliness | +1 (no barriers) | 0 (clear expectations) | –1 (discouraging) |
| **Total** | **–1** | **+3** | **–1** |

- **Quality Tradeoffs**:
  - Supports **QS-4 (Reliability)**: Systematic mitigation coverage reduces defect risk.
  - Supports **QS-11 (Script-first)**: Tier 2 does not require compilation or formal verification — compatible with script-based development.
  - Supports **QS-12 (LLM Friendliness)**: Risk assessment in CLAUDE.md gives AI agents awareness of which code areas require extra caution.
  - Neutral on **QS-1 (Extensibility)**: Contributors need to add `// @task` markers and follow conventions, but no additional tooling burden.
- **Consequences**: The risk assessment in CLAUDE.md must be updated when new modules are added or when the deployment context changes. Pending mitigations (type checking, pre-commit hooks, dependency audit, property-based tests) should be addressed incrementally. The tier may change if docToolchain adds authentication features or processes sensitive data.

#### ADR-11: Tier 2 Mitigation Implementation

- **Status**: Accepted
- **Context**: ADR-10 assessed docToolchain as Tier 2 (Extended Assurance) with only 5 of 10 required mitigations in place. Four gaps needed to be closed: pre-commit hooks, dependency checking, type checking/static analysis, and AI code review. Property-based tests were identified as the tenth measure but deferred.
- **Decision**: Implement the four missing mitigations using free, open-source tools that work independently of Gradle (preparing for the v4 transition per ADR-3).

**Implemented measures:**

| Measure | Tool | Rationale |
|----|----|----|
| Pre-Commit Hooks | pre-commit framework with bash-syntax, shellcheck, asciidoc-linter, gitleaks | Catches issues locally before CI. Gitleaks prevents accidental credential commits. asciidoc-linter ensures documentation quality at the source. |
| Dependency Check | Trivy (aquasecurity/trivy-action) | Scans `lib/*.jar` for known CVEs. Works without Gradle — scans the filesystem directly. Runs on PRs and weekly (Monday 06:00 UTC). Results uploaded to GitHub Security tab via SARIF. |
| Type Checking / Static Analysis | CodeNarc (standalone CLI, no Gradle plugin) | Standard Groovy linter. Checks basic rules, exception handling, unused imports. Runs standalone via downloaded JARs — no Gradle dependency. Matches Groovy 3.0.13 (same version as docToolchain). |
| AI Code Review | GitHub Copilot Code Review | Enabled on the default branch. Automated reviewer on PRs. Complements manual reviews and SonarCloud. |

**Deferred measure:**

Property-Based Tests — deferred until v4 Groovy scripts are production-ready. The v4 functions currently live in `dtcw` (shell) where property-based testing is impractical. When Groovy scripts handle business logic, jqwik or Spock data-driven tests will be added.

- **Alternatives considered**:

| Criterion | Gradle-integrated tools | Standalone tools | No additional tooling |
|----|----|----|----|
| Gradle independence (ADR-3) | –1 (ties us to Gradle) | +1 (works after Gradle removal) | +1 |
| Setup complexity | +1 (plugins are easy) | 0 (JARs must be downloaded) | +1 |
| CI transparency | 0 (hidden in Gradle output) | +1 (dedicated workflows, clear logs) | –1 |
| Maintenance after v4 migration | –1 (must be rewritten) | +1 (unchanged) | +1 |
| Coverage of mitigation requirements | +1 | +1 | –1 (gaps remain) |
| **Total** | **0** | **+4** | **+1** |

- **Quality Tradeoffs**:
  - Supports **QS-4 (Reliability)**: 9/10 mitigations cover automated gates and extended assurance comprehensively.
  - Supports **QS-9 (Fast startup)**: All tools run standalone — no Gradle overhead in CI for these checks.
  - Supports **QS-11 (Script-first)**: CodeNarc analyzes scripts directly without requiring compilation.
  - Neutral on **QS-14 (v3 compatibility)**: Tools analyze the codebase as-is, no changes to runtime behavior.
- **Consequences**: All CI workflows are independent of Gradle and will survive the v4 migration unchanged. The `pre-commit` framework must be installed in the devcontainer (added to `post-create.sh`). CodeNarc downloads JARs from Maven Central at CI runtime (~12 MB). Trivy scans require `./gradlew packageLibs` to populate `build/lib/` — after v4 migration this will be replaced by whatever populates `lib/`.

#### ADR-12: Tasks Are Self-Contained Groovy Scripts — No Compiled Core Module at Runtime

- **Status**: Accepted (port of `publishToConfluence` pending)
- **Context**: ADR-3 decided to remove Gradle and stated as a consequence that “the `core/` module is dissolved back into scripts.” Eleven of the twelve v4 tasks honour this — they are standalone `scripts/*.groovy` files that use only the `scripts/lib/` helpers and third-party JARs. **One task does not**: `scripts/publishToConfluence.groovy:10` imports `org.docToolchain.tasks.Asciidoc2ConfluenceTask`, an 823-LOC class in the compiled `core/` module that pulls in six further core classes. Because `packageLibs` does not ship the core module’s own JAR, that class is not on the task classpath and `publishToConfluence` fails to load at all (#1626). The compiled core module therefore survives solely for this one task, contradicting ADR-3 and keeping a build-and-package step alive that the rest of v4 has shed.
- **Decision**: Make “a task is a self-contained Groovy script with no compiled `core/` dependency” an explicit, enforced architectural rule. Port `Asciidoc2ConfluenceTask` (and the core classes it needs) into a standalone `scripts/publishToConfluence.groovy` built on the `lib/` helpers (`DtcRestClient`, `DtcConfig`). Once that is the last consumer, drop the compiled `core/` module from the runtime classpath entirely.
- **Alternatives considered**:

| Criterion | Keep compiled core JAR | Port to Groovy script | Hybrid (core for this task only) |
|----|----|----|----|
| Consistency with ADR-1/ADR-3 (script-per-task) | –1 | +1 | –1 |
| Runtime/build simplicity (no core module to package) | 0 | +1 | –1 |
| Type safety & testability (existing Spock tests) | +1 | –1 | +1 |
| Contributor friendliness (no compile step) | –1 | +1 | 0 |
| Cleanly removes the dead-task root cause | –1 | +1 | 0 |
| **Total** | **–2** | **+3** | **–1** |

- **Quality Tradeoffs**:
  - Supports **QS-11 (Script-first)**: every task becomes a plain script artifact; no compilation, no `core/` build.
  - Supports **QS-1 (Extensibility)** and **QS-3 (Usability)**: one uniform task model — contributors learn a single pattern.
  - Supports **QS-9 (Fast startup)** and footprint goals: the `core/` module and its build output leave the runtime.
  - Cost on **type safety / testability**: porting an 823-LOC typed class to an untyped Groovy script gives up compile-time checking and the existing Spock unit tests. This is the standard v4 tradeoff (dynamically-typed, script-first) and must be offset by service-level tests around the new script.
- **Consequences**: `publishToConfluence` is rewritten as a standalone script; the `core/tasks/Asciidoc2ConfluenceTask` logic and its required helpers move into `scripts/`/`scripts/lib/`. After the port, the compiled `core/` module is dropped from the packaged classpath, completing ADR-3’s “core dissolved into scripts.” This decision creates risk *R-006 (publishToConfluence port regression)* — re-implementing the most complex task (page tree, attachments, new-editor handling, rate limiting) risks behavioural regressions in Confluence publishing — tracked in the Risks and Technical Debt section. Until the port lands, `publishToConfluence` remains non-functional (#1626); the ADR Status stays “Accepted (port pending)” and flips to “Accepted” when the script ships and the core module is removed.

#### ADR-13: `dtcw4` → `dtcw` Wrapper Delegation

- **Status**: Accepted (inferred) — reconstructed from `dtcw4` and `dtcw`; no prior written decision.
- **Context**: v4 is distributed as a git checkout that must be built (`packageLibs`) before use, and it coexists on developer machines with v3. A project needs *some* entry point checked into its repository, but that entry point should not pin a project to one machine’s installation, nor require every project to carry the full wrapper logic. Two concerns pull apart: the **per-project bootstrap** (what lives in the repo) and the **installed runtime** (what actually runs tasks).
- **Decision**: Ship only a thin `dtcw4` bootstrap in the project directory. It performs v4-specific installation — clone `main-4.x`, run `packageLibs` — into `~/.doctoolchain/docToolchain-<version>/`, then **delegates all task execution** to the installed `dtcw` there (`dtcw4` lines 5-9). The installed `dtcw` owns environment detection, classpath construction from `lib/`, and task dispatch. Only `dtcw4` needs to live in a project; upgrading the runtime does not touch the project.
- **Alternatives considered**:

| Criterion | A: One fat wrapper in project | B: Thin `dtcw4` + delegate (chosen) | C: Global install only, no project wrapper |
|----|----|----|----|
| Per-project footprint | –1 (full wrapper copied into every repo) | +1 (one small bootstrap file) | +1 (nothing in repo) |
| Version isolation (v3/v4 coexist) | 0 (project pins its copy) | +1 (runtime installed per version under `~/.doctoolchain`) | 0 (one global version wins) |
| First-run install UX | 0 (wrapper must still install) | +1 (bootstrap installs then delegates) | –1 (user must pre-install manually) |
| Maintenance (one place to fix wrapper logic) | –1 (logic duplicated across projects) | +1 (logic lives in the installed `dtcw`) | +1 |
| **Total** | **–2** | **+4** | **+1** |

- **Consequences**: A project commits one small `dtcw4` file. The heavy wrapper logic lives once in the installed `dtcw`, so fixes ship with a runtime upgrade rather than requiring every project to re-copy a wrapper. The delegation seam means task-execution behaviour is identical whether invoked via `dtcw4` or the installed `dtcw` directly. The bootstrap depends on `git` and network access on first install; this is the same install-time dependency already accepted for Java/AsciiDoctor provisioning and is not separately risk-tracked.

#### ADR-14: Task Discovery via `// @task` Marker

- **Status**: Accepted (inferred) — reconstructed from `dtcw`; no prior written decision.
- **Context**: v4 tasks are plain Groovy files in `scripts/`. That same directory also holds *non-task* code: `scripts/lib/` helpers (`DtcConfig.groovy`, `MicrositeBaker.groovy`, `DtcRestClient.groovy`, …) that are loaded by tasks but must never be invoked as tasks themselves. The wrapper needs a reliable way to answer two questions — “which scripts may a user run?” (for `dtcw tasks`) and “is this name a real task?” (for `dtcw <name>`) — without a central registry that every new task has to be added to.
- **Decision**: A script is a runnable task **iff** it carries the line marker `// @task` within its first 5 lines. `dtcw` discovers tasks by scanning `scripts/*.groovy` and grepping the file head for that marker (`dtcw` lines 685 and 702); listing and validation use the same check. Adding a task is therefore a one-file operation: drop a `scripts/<name>.groovy` with `// @task` near the top — no edit to any registry, build file, or the wrapper.
- **Alternatives considered**:

| Criterion | A: Central task registry/list | B: `// @task` marker (chosen) | C: Every `scripts/*.groovy` is a task |
|----|----|----|----|
| Adding a task (no central edit) | –1 (must edit a registry too) | +1 (drop one marked file) | +1 (drop one file) |
| Excludes `lib/` helpers from being run | +1 (only listed names run) | +1 (helpers lack the marker / live in `lib/`) | –1 (helpers would be runnable, dangerous) |
| Self-documenting / greppable | 0 (registry is separate from code) | +1 (marker sits in the script it describes) | 0 |
| Implementation simplicity (wrapper) | 0 (parse a registry) | +1 (one `grep` over the file head) | +1 |
| **Total** | **–1** | **+4** | **+1** |

- **Consequences**: The marker is the single source of truth for “is this a task”, so the task list never drifts from the files on disk. Helper code stays safe simply by living in `scripts/lib/` and omitting the marker. The cost is a convention contributors must know: a new task silently fails to appear if the `// @task` line is missing or pushed past the first 5 lines — a documentation/onboarding concern rather than a runtime risk. The marker is intentionally a comment, so it costs nothing at execution time and survives any Groovy tooling that ignores comments.

#### ADR-15: Structural Diagrams as Architecture-as-Code (Bausteinsicht model, PlantUML render)

- **Status**: Accepted (for v4) — **model authored; inline C4-PlantUML kept as the rendered artifact; export wiring deferred**. The spike (#1641) confirmed that Bausteinsicht has **no PlantUML exporter**, so the hoped-for `model → PlantUML → microsite` round-trip does not exist yet. The Level-1 model lives at `src/docs/arc42/models/level1-container.jsonc`; it is authored against the published Bausteinsicht JSON schema and the `online-shop` reference example and parses as JSONC, but has not yet been validated by the Bausteinsicht binary (not available in the docs build environment) — a `bausteinsicht sync` validation pass is the open follow-up.

- **Context**: The arc42 Chapter 5 building-block views are hand-written C4-PlantUML embedded directly in `05_building_block_view.adoc` (`level1-container-v4`, `level3-atlassian-v4`). They satisfy the Semantic Contract (PlantUML + C4-PlantUML stdlib `!include <C4/...>`), but every structural change means editing PlantUML by hand and there is no single, tool-readable source of truth. `Bausteinsicht` — our own Go architecture-as-code tool (JSONC model, bidirectional draw.io sync) — exists precisely for this, and the cross-repo relationship states *“Bausteinsicht generates architecture diagrams consumable by docToolchain.”* We do not currently eat our own dog food for docToolchain’s own architecture docs.

  The spike evaluated consuming a Bausteinsicht export as an AsciiDoc include. Finding: Bausteinsicht’s structural exports are **draw.io (native)**, **PNG/SVG via the draw.io CLI**, and **Mermaid C4** — there is **no PlantUML output**. Mermaid is explicitly forbidden by the Semantic Contract (“Diagrams are PlantUML, not Mermaid”). PNG/SVG requires the draw.io CLI (a headless Electron binary; cf. Bausteinsicht issue \#385) and replaces a text-rendered diagram with a committed binary, breaking the docs-as-code “diagram is reviewable text” property and the existing Kroki/`asciidoctor-diagram` render path (ADR-9, ADR-6 revised).

- **Decision**: Maintain the **structural (C4 building-block) views as a versioned Bausteinsicht JSONC model** — the single, machine-readable, LLM-editable source of truth — **but keep the inline C4-PlantUML block as the rendered artifact** in the microsite for now. Start with the Level-1 container view; keep Level-3 (`level3-atlassian-v4`) inline-only until the model proves itself. Wire an automatic render path only once a clean text-based export exists (a Bausteinsicht PlantUML exporter — to be requested upstream — or an accepted draw.io-CLI image step). Until then, the model and the inline PlantUML are kept in sync by hand (tracked as technical debt in the Risks and Technical Debt section).

- **Alternatives considered**:

| Criterion | A: Hand-written PlantUML only (status quo) | B: Model + PNG via draw.io CLI | C: Model as SoT + PlantUML render (chosen) |
|----|----|----|----|
| Machine-readable single source of truth for structure (QS-12) | –1 | +1 | +1 |
| Author can edit diagrams via draw.io (no PlantUML skill needed) | –1 | +1 | +1 |
| Renders as reviewable text, no binary artifact in git (docs-as-code) | +1 | –1 | +1 |
| Semantic-Contract render output (PlantUML + C4, not Mermaid/binary) (QS-13) | +1 | 0 | +1 |
| Build simplicity — no draw.io CLI / Electron dependency | +1 | –1 | +1 |
| No manual model↔render synchronisation | +1 | +1 | –1 |
| **Total** | **+2** | **+1** | **+4** |

- **Quality Tradeoffs**:
  - Supports **QS-12 (LLM friendliness)**: the architecture is now a machine-readable JSONC model an LLM or tool can read, diff, and edit — not prose embedded in PlantUML.
  - Supports **QS-13 (modern UI / rendered output)**: the microsite keeps rendering hand-tuned C4-PlantUML through the existing pipeline, so diagram quality and layout are unchanged (no auto-layout regression, no binary image).
  - Preserves the docs-as-code property: the rendered diagram stays reviewable text in git; no Electron/draw.io-CLI dependency enters the build.
  - Cost — **manual synchronisation**: until an export path is wired, the JSONC model and the inline PlantUML must be edited together, and they can drift. This is the one criterion option C loses on and is recorded as technical debt (below).
- **Consequences**: `src/docs/arc42/models/level1-container.jsonc` becomes the source of truth for the Level-1 container view; `05_building_block_view.adoc` carries a NOTE linking the inline `level1-container-v4` block to that model and to this ADR. The decision creates a **technical-debt** item — *“Hand-synchronised Bausteinsicht model and inline PlantUML”* — recorded in the Risks and Technical Debt section (11.2) against the Chapter 5 building-block view documentation; it is **explicitly accepted as low-cost** (one Level-1 view, changed rarely) rather than tracked as an `R-NNN` risk. The debt retires when either (a) Bausteinsicht ships a PlantUML/C4-PlantUML exporter — to be requested upstream — and `generateSite` consumes it as a generated include kept inside the rendered doc tree (a file-outside-tree include is fatal), or (b) the team accepts a draw.io-CLI PNG/SVG step in the build. Level-3 stays inline-only; rolling the model out to Level-3 is a follow-up gated on the same export path. Open follow-up: validate the model with `bausteinsicht sync` once the binary is available in the build environment, and add the `bausteinsicht` ecosystem tool note in Chapter 5 (already present).

#### ADR-16: Project-Local Tasks — Custom Tasks and Monkey-Patching via a Project `scripts/` Directory

- **Status**: Accepted (for v4)

- **Context**: v4 tasks are self-contained Groovy scripts (ADR-12) discovered by the `// @task` marker (ADR-14), but `dtcw` only ever resolves them from the *installed* runtime (`~/.doctoolchain/docToolchain-<version>/scripts/`). A project therefore could not (a) add its **own** task without forking docToolchain, nor (b) **modify** a shipped task short of editing the shared installation — which every other project on the machine then inherits. The v3 mechanism for this (`scripts/customTasks.gradle`, the `customTasks = [...]` config list, and a Gradle `createTask`) is Gradle-bound and dead under the Gradle-free v4 runtime (ADR-3). Quality goal QS-1 (“a contributor adds a task as one script, no build-system knowledge”) is only half met: it holds for docToolchain’s own repo, not for a *consuming* project. Two distinct user needs share one root cause — `dtcw` does not look in the project:

  1.  **Custom tasks** — a user drops a new task into their project and runs it.
  2.  **Monkey-patching** — a user copies an installed task into their project, edits it, and has their version run instead of the shipped one.

- **Decision**: `dtcw` resolves a task from a **project-local scripts directory first, then the installation**. The directory defaults to `scripts/` under the project root and is overridable via `DTC_PROJECT_SCRIPTS_DIR`. The same ADR-14 rule applies: a file is a task **iff** it is a `*.groovy` with `// @task` in its first 5 lines — so discovery is uniform across installed and project tasks, with no registry and no config edit (extending QS-1 to consuming projects).
  - A project task whose name does **not** match an installed task is a **custom task** (need 1).
  - A project task whose name **matches** an installed task **overrides** it — monkey-patching (need 2). `dtcw` prints a `Note:` to stderr on every override run, so a shadowed task is never silent (transparency; relevant to T-005).
  - Two helper tasks make the workflow one command: `createTask <name>` scaffolds a marked skeleton in the project, and `copyTask <name>` copies an installed script into the project for editing.

- **Alternatives considered**:

| Criterion | A: Config list (`customTasks=[…]`, v3-style) | B: Project `scripts/` + `// @task` auto-discovery (chosen) | C: Edit the shared installation directly |
|----|----|----|----|
| Adding a task (no central edit) — QS-1 | –1 (must list every file in config) | +1 (drop one marked file, like installed tasks) | 0 (no project file, but edits global state) |
| Consistency with ADR-14 (one discovery rule) | –1 (second, different mechanism) | +1 (same `// @task` rule everywhere) | +1 (it *is* the installation) |
| Override isolation (per project, not global) | 0 (no override story) | +1 (override lives in the project repo) | –1 (every project on the box inherits the edit) |
| Transparency of an override (no silent shadowing) — T-005 | 0 | +1 (`Note:` printed on each override run) | –1 (invisible global change) |
| Reproducibility (override travels with the repo) | 0 | +1 (committed alongside the docs) | –1 (lives outside version control) |
| **Total** | **–2** | **+5** | **–2** |

- **Quality Tradeoffs**:
  - Supports **QS-1 (Extensibility)**: a consuming project adds a task exactly the way docToolchain’s own repo does — one marked script, no build-system knowledge, appears in `./dtcw tasks`.
  - Supports **QS-11 (Script-first)** and **QS-3 (Usability)**: one uniform task model; `createTask`/`copyTask` keep the first step to a single command.
  - Cost on **predictability**: a project file can now silently change what `generateHTML` does. Mitigated by the mandatory override `Note:` and by the override being flagged in `./dtcw tasks`.
- **Consequences**: `dtcw` gains a project-first resolution step in `assert_v4_task_exists`, `list_v4_tasks`, and `build_command`; the listing flags overrides and groups custom tasks. Project tasks are executable Groovy authored by the project — the **same local-trust assumption already accepted for `docToolchainConfig.groovy`** (threat **T-005**, see the Cross-cutting Concepts section): opening and running `dtcw` in a project already runs that project’s Groovy, so project tasks add no new trust class, only more surface within it. The override `Note:` keeps shadowing visible. This decision depends on ADR-17 so that a copied or custom script can still load the bundled `lib/` helpers from the installation. No new Chapter 11 risk is created; the consequence is recorded as accepted under the existing T-005 local-trust model. The Windows wrappers (`dtcw.ps1`/`dtcw.bat`) do not yet carry the v4 path at all (Chapter 11 technical debt), so project-task resolution lands in the Bash `dtcw` first; Windows parity rides on the existing “no v4 Windows wrapper path” debt item.

#### ADR-17: `dtc.scriptsHome` — Resolve `lib/` Helpers and Resources from the Installation, Not the Script Location

- **Status**: Accepted (for v4)

- **Context**: Every v4 task script loads its shared helpers relative to *its own* file location: `def scriptDir = new File(getClass().protectionDomain.codeSource.location.toURI()).parentFile` and then `new File(scriptDir, 'lib/DtcConfig.groovy')`. Three scripts likewise derive `dtcHome = scriptDir.parentFile` to find bundled resources (themes, landing page). This works only because installed scripts sit next to `lib/`. ADR-16 lets a script run from the *project* `scripts/` directory, where there is no `lib/` and no bundled resources — so a copied (monkey-patched) or custom script would fail to load `DtcConfig`/`DtcException` and break at startup. The helpers and resources it needs live in the installation, not the project.

- **Decision**: `dtcw` passes the installed scripts directory to every run as a system property: `-Ddtc.scriptsHome="${dtc_home}/scripts"` (and `/opt/docToolchain/scripts` inside the Docker image). Scripts resolve their helper/resource base from that property, falling back to the on-disk script location when it is absent:

  ```
  def scriptDir = System.getProperty('dtc.scriptsHome')
      ? new File(System.getProperty('dtc.scriptsHome'))
      : new File(getClass().protectionDomain.codeSource.location.toURI()).parentFile
  ```

  For an installed script `dtc.scriptsHome` equals its own directory, so behaviour is unchanged; for a project script it points back at the installation, so `lib/` and bundled resources resolve correctly regardless of where the script file lives.

- **Alternatives considered**:

| Criterion | A: Copy `lib/` into the project too | B: `dtc.scriptsHome` system property (chosen) | C: Put `lib/` on the classpath and load helpers by class name |
|----|----|----|----|
| Project-script startup works (ADR-16) — QS-1 | +1 (lib present locally) | +1 (resolves from install) | +1 |
| Footprint / no duplication (QS-6) | –1 (copies ~MBs of helpers per project) | +1 (single installed copy) | +1 |
| Determinism — copy can’t drift from the runtime (QS-4) | –1 (project lib goes stale on upgrade) | +1 (always the installed helpers) | +1 |
| Change size / risk across existing scripts | +1 (no script change) | 0 (one mechanical line per script) | –1 (rework every helper-loading site + packaging) |
| Backward compatibility (installed scripts unchanged) | +1 | +1 (property defaults to own dir) | 0 |
| **Total** | **+1** | **+4** | **+2** |

- **Quality Tradeoffs**:
  - Supports **QS-1 (Extensibility)**: custom and copied scripts load the same bundled helpers as installed tasks — the project extension point is fully functional, not a stub.
  - Supports **QS-4 (Determinism)** and **QS-6 (Footprint)**: helpers exist once, in the installation; a project copy can never drift from the runtime and adds no per-project megabytes.
  - Cost: a one-line convention every helper-loading script must follow; a script that hard-codes `scriptDir` from its own location instead of honouring `dtc.scriptsHome` silently breaks when run as a project override. Documented as the canonical idiom and demonstrated by the `createTask` skeleton.
- **Consequences**: The `scriptDir`/`dtcHome` definition is updated to the property-first form across the v4 scripts that load `lib/` or bundled resources, and `dtcw` exports `dtc.scriptsHome` on every v4 invocation (local and Docker). This unblocks ADR-16: monkey-patched and custom scripts run against the installed helpers. It also contributes to **R-003 (script loading / classpath)** — helper resolution now hinges on a correctly-set property — mitigated by the safe fallback to the script’s own directory when the property is unset (e.g. direct `groovy` invocation outside `dtcw`).

#### ADR-18: v4 Task Dispatch Moves into a Groovy Launcher — Bash Wrapper Reduced to JVM Bootstrap

- **Status**: Accepted (for v4)
- **Context**: v4 task *dispatch* logic currently lives in the Bash wrapper `dtcw`: task discovery (`list_v4_tasks`), validation (`assert_v4_task_exists`), and selection/invocation (the v4 branch of `build_command`), including the project-first resolution and override notes added for ADR-16. `dtcw4` only bootstraps and `exec`s the installed `dtcw` (ADR-13). Two forces make Bash the wrong long-term home for this logic:
  - **No cross-platform single source.** The v4 `GroovyMain` path exists only in the Bash `dtcw`; `dtcw.ps1`/`dtcw.bat` carry no v4 path at all (tracked as technical debt in the Risks and Technical Debt section). Every piece of dispatch logic added in Bash must eventually be re-implemented twice more, in two more untyped shell dialects — exactly the drift the `// @task` marker (ADR-14) was meant to avoid for the task list.
  - **Untestable, against the v4 grain.** Dispatch logic in Bash is exercised only by bats integration tests; it cannot be unit-tested. v4’s direction is script-first Groovy with logic out of the wrapper/build layer (ADR-3, ADR-5, ADR-12). Discovery, project-vs-install resolution, and override signalling are business logic, not JVM bootstrapping.
- **Decision**: Extract v4 task discovery, resolution, and invocation into a single **Groovy launcher** (e.g. `scripts/Launcher.groovy`) executed inside the JVM the wrapper already starts. The platform wrappers (`dtcw`, `dtcw.ps1`, `dtcw.bat`) are reduced to what only they can do — detect the environment, locate Java, build the `lib/*` classpath, and hand **all** arguments to the launcher with the existing system properties (`docDir`, `dtc.scriptsHome`, `DTC_PROJECT_SCRIPTS_DIR`, …). The launcher owns: scanning the project and installed scripts directories, the `// @task` marker check, project-first selection with override/custom notes (ADR-16), unknown-task guidance, and dispatch to the chosen task script. This is the structural move; behaviour is preserved (the bats acceptance tests from ADR-16 stay green and are joined by Spock unit tests around the launcher).
- **Alternatives considered**:

| Criterion | A: Keep dispatch in each wrapper (Bash + PS + BAT) | B: Groovy launcher, wrappers bootstrap only (chosen) | C: Compiled Java launcher in `lib/` |
|----|----|----|----|
| Single source across platforms (kills the Windows-parity debt) — QS-2 | –1 (logic hand-ported into three shells) | +1 (one launcher for all wrappers) | +1 |
| Testability (Spock unit tests vs bats/manual) | –1 | +1 | +1 |
| Script-first, no compile step (ADR-3/ADR-12) | 0 | +1 | –1 (reintroduces a build artifact) |
| Startup overhead (QS-9) | +1 (no extra step) | 0 (runs in the JVM already started for the task) | +1 |
| Change size / risk | 0 | 0 | –1 (build + packaging return) |
| **Total** | **–1** | **+3** | **+1** |

- **Quality Tradeoffs**:
  - Supports **QS-2 (Portability)** and retires the *“No v4 Windows wrapper path”* technical debt: one launcher gives `dtcw.ps1`/`dtcw.bat` the v4 path for free.
  - Supports **QS-1 (Extensibility)**, **QS-11 (Script-first)**, **QS-5 (Testability/maintainability)**: dispatch becomes Groovy, unit-tested, and consistent with how tasks themselves are written.
  - Neutral on **QS-9 (Fast startup)**: discovery moves into the JVM that is started for the task anyway — no second process.
  - Cost: a one-time refactor and the discipline of keeping the wrappers thin. Bash keeps only environment/JVM bootstrapping.
- **Consequences**: The v4 dispatch in `dtcw` (the ADR-16 resolution, listing, and notes) has moved into `scripts/Launcher.groovy`, with the pure logic in `scripts/lib/TaskLauncher.groovy` (IOSP: Operation vs Integration) and unit tests in `scripts/lib/TaskLauncherTest.groovy`. The Bash wrapper now only validates the task-name format, enforces the docker relative-path constraint, and invokes `groovy.ui.GroovyMain .../Launcher.groovy <task> <args>`. The launcher runs the resolved task script in the same JVM via `GroovyShell`; `dtc.scriptsHome` (ADR-17) lets that script load its `lib/` helpers regardless of where it lives. ADR-16’s user-visible behaviour is preserved; the bats suite now asserts the wrapper *delegates* (java is mocked there), while discovery/resolution/listing are covered by `TaskLauncherTest`. This decision **does not change** ADR-13 (thin `dtcw4` → installed wrapper) or ADR-17 (`dtc.scriptsHome`), which already live in Groovy. A consequence is that `dtcw tasks` and unknown-task errors now start the JVM (no separate process — the launcher runs in the JVM started for the task); acceptable since QS-9 targets task runs, not listing. Wiring `dtcw.ps1`/`dtcw.bat` to the same launcher — closing the *“No v4 Windows wrapper path”* debt in the Risks and Technical Debt section — is the remaining follow-up.

#### ADR-TBD-1: Confluence API Version Strategy

- **Status**: Proposed (deferred — decide when Confluence publishing is reworked)
- **Context**: Two parallel Confluence client implementations (V1 for Server, V2 for Cloud). Lower priority in the LLM era — documentation increasingly consumed via daCLI/MCP rather than pushed to Confluence.

#### ADR-TBD-2: Jira Cloud vs. Server Client Architecture

- **Status**: Proposed (deferred — decide when Jira integration is reworked)
- **Context**: Only `JiraServerClient` exists. Lower priority — LLMs can query Jira directly via MCP tools, reducing the need for batch export scripts.

### M&M Data Migration

The original documentation records these decisions in a table with a *decided by* column but no dates. “PM” stands for the project manager.

Describe the migration logic in Java, NOT in a simplified natural language
*(decided by: PM)*  
After several attempts, among them purpose-built rule languages written with Lex and Yacc, the development team judged that expressing business rules in such a rule language would not have been significantly simpler than programming them in Java.

No commercial rule interpreter
*(decided by: PM)*  
After a few attempts with commercial rule engines, the project team decided against using such a component. See the decision on the rule language above. *Note: from today’s point of view (that is, posthumously…) I would reconsider this decision, and would in particular check open-source rule frameworks such as JBoss Drools for their suitability.*

Pipes-and-filters architecture
*(decided by: architect, developers)*  
This simplifies parallelizing the actual migration rules in the Rule Processor. No GUI of any kind is needed.

Dual server
*(decided by: the client)*  
Because of the high performance requirements, the database and the migration logic run on two separate server machines. The machine later used by the new account system serves as the database server.

Process the business rules in the Rule Processor
in several parallel processes inside the J2EE application server
*(decided by: PM, customer)*  
A requirement from the customer. Processing all the existing persons purely sequentially would not have been possible within the available runtime of 24 hours.

### FotoMaX

Fundamental decisions should not be made based on gut feeling, but as empirically as possible. This chapter collects all the relevant information for design decisions.

#### ADR 001 - Base Technology Selection

> This documentation is primarily intended to show what an Architecture Decision Record can look like. This does not mean that such a simple description is sufficient for such a serious and long-term decision as in the present case. Especially in this case, a deep analysis is of course worthwhile, and the analysis results should then also be filed at this point!

##### Context

The basic technology of a software determines not only which APIs are available for development, but also which ecosystem will have an influence on the software in the long term. This ecosystem includes both free and proprietary libraries and frameworks. The selected technology also determines future viability, licensing costs and maintenance efforts.

In order to prevent technological fragmentation as much as possible, FotoMaX must have a base technology that can be used in the long term on the sales units, the portal, and possibly also on the end users’ (mobile) devices. In addition, it must be stable and cost-effective to avoid unexpectedly high costs of maintenance, operation, and licensing.

In the course of setting up a new customer portal, a decision must be made about which basic technology should be used.

##### State

Accepted.

##### Decision

Date of adoption of the resolution: 15.06.2015

A decision was made in favor of .NET and the Microsoft ecosystem as the basis for software development at FotoMaX. .NET has been actively maintained by Microsoft for many years, and it allows the development of rich clients as needed for the sales units, websites, and mobile applications.

In addition, the decision makes it possible to continue maintaining the existing source code for the sales units without having to develop it from scratch. It is also possible to migrate the portal to the Azure Cloud with comparatively little effort.

##### Consequences

Higher licensing costs are generally to be expected when using .NET and Microsoft technologies as opposed to other technologies. These include the costs for development environments, database servers and operating systems. However, economies of scale can be exploited here by standardizing corporate IT.

#### ADR 002 - Base Architecture of the Wizard

##### Context

The architecture review of May 12, 2019, determined that the architecture of the Wizard is too difficult to maintain. Therefore, an alternative architecture is to be developed. The following architecture samples have been compared to the quality requirements to enable a selection. Please note: The evaluation was made based on an existing and complex software structure, which excludes a completely new development.

> The following comparison is to be understood as an example of how architecture patterns can be compared with the aid of a decision matrix. The evaluation does not claim to be complete or correct!

The following architecture patterns were compared:

|   |   |
|----|----|
| **Monolith** | is an architecture pattern where the software system can only function as a whole during development and runtime. Separations between the (technical) concerns must be enforced organizationally, as they are separated to a limited extent (all code is developed in the same repository). This means less organizational effort for changes but increases organizational effort for maintenance. |
| **Modulith** | is a special type of monolith where essential parts are physically separated from each other by either being developed in multiple code repositories and/or the software is split into multiple parts at compile time but executed and deployed as a whole. This definition follows a hybrid of the terms “allocation monolith” and “run time monolith,” which are also commonly used. The modulith helps reduce maintenance costs compared to a monolith, but benefits from the runtime advantages of monoliths due to less complex runtime environments compared to service-oriented solutions. Moduliths are often an important step in migrating from monoliths to service-oriented architectures because they help to partition the monolith. |
| **SOA** | According to Wikipedia, “The term SOA has slightly different meanings. The first meaning is quite broad, describing it as a software design that divides functions into distinct units that developers make accessible over a network so that users can combine and reuse them when building applications. The other meaning describes it in more detail, following specific protocols and responsibilities.” This comparison is based on the broader definition. |
| **Microservices** | can be considered as a specific type of SOA. The distinctive feature of microservices is that they are decoupled top-down using specific protocols, represent specific business units, and can be deployed independently of each other. SOA, in contrast, tends to be interpreted as having only a collection of features as separate functionality. |

**Analyzability**

| Monolith | Modulith | SOA    | Microservices |
|----------|----------|--------|---------------|
| Poor     | Good     | Medium | Medium        |

For monoliths, the entire structure needs to be understood as it may not be decoupled. SOA and Microservices become complicated when the whole picture needs to be understood. This can be done with special tools, but is more difficult than with moduliths, where the software exists as a whole.

**Appropriateness**

| Monolith       | Modulith       | SOA            | Microservices  |
|----------------|----------------|----------------|----------------|
| Not applicable | Not applicable | Not applicable | Not applicable |

This quality attribute must be addressed by specific implementation details that are not part of the architecture pattern.

**Authenticity**

| Monolith       | Modulith       | SOA            | Microservices  |
|----------------|----------------|----------------|----------------|
| Not applicable | Not applicable | Not applicable | Not applicable |

This quality attribute must be addressed by specific implementation details that are not part of the architecture pattern.

**Completeness**

| Monolith       | Modulith       | SOA            | Microservices  |
|----------------|----------------|----------------|----------------|
| Not applicable | Not applicable | Not applicable | Not applicable |

This quality attribute must be addressed by specific implementation details that are not part of the architecture pattern.

**Confidentiality**

| Monolith | Modulith | SOA    | Microservices |
|----------|----------|--------|---------------|
| Good     | Good     | Medium | Medium        |

This quality attribute must be addressed by specific implementation details that are not part of the architecture pattern. However, services need to be secured more at runtime because they are deployed independently and separated from each other. This means a larger attack surface.

**Fault Tolerance**

| Monolith | Modulith | SOA  | Microservices |
|----------|----------|------|---------------|
| Poor     | Medium   | Good | Good          |

Because components in service-oriented architectures are physically separated from each other, faults can have less impact. Moduliths can compensate for faults somewhat better than monoliths, but are ultimately similarly vulnerable.

**Installability**

| Monolith | Modulith | SOA    | Microservices |
|----------|----------|--------|---------------|
| Good     | Good     | Medium | Poor          |

Moduliths work as “deployment monoliths” and thus have the same advantage. The infrastructure for installing microservices is more difficult to set up than the infrastructure for just a few services.

**Integrity**

| Monolith | Modulith | SOA    | Microservices |
|----------|----------|--------|---------------|
| Good     | Good     | Medium | Medium        |

This quality attribute must be addressed by specific implementation details that are not part of the architecture pattern. However, services simply need to be secured more at runtime because they are provided separately. This means a larger attack surface.

**Interoperability**

| Monolith | Modulith | SOA  | Microservices |
|----------|----------|------|---------------|
| Poor     | Medium   | Good | Good          |

Services use open interfaces that facilitate connecting external services. The Modulith is better prepared for such connections because it can be equipped with the appropriate adapters more quickly than is the case with the Monolith.

**Maturity**

| Monolith | Modulith | SOA  | Microservices |
|----------|----------|------|---------------|
| Good     | Good     | Good | Good          |

When used correctly, all architectural patterns can ensure the proper functioning of the software system.

**Modifiability**

| Monolith | Modulith | SOA  | Microservices |
|----------|----------|------|---------------|
| Poor     | Medium   | Good | Good          |

Monoliths are difficult to modify because their internal structure is less likely to be decoupled and therefore changes to one part can affect other parts. Microservices, on the other hand, operate as independently as possible.

**Modularity**

| Monolith | Modulith | SOA    | Microservices |
|----------|----------|--------|---------------|
| Poor     | Good     | Medium | Good          |

Microservices are the most modular systems possible. SOA depends on the number and size of services. Moduliths are built with modularity in mind.

**Recoverability**

| Monolith | Modulith | SOA  | Microservices |
|----------|----------|------|---------------|
| Poor     | Medium   | Good | Good          |

Monoliths only work as a whole, so errors are more likely to affect the entire system. Moduliths have a greater chance of looking at individual components separately than monoliths do. Service-oriented architectures are associated with a whole range of tools that can be used to restore the status of individual services as quickly as possible.

**Testability**

| Monolith | Modulith | SOA    | Microservices |
|----------|----------|--------|---------------|
| Poor     | Good     | Medium | Medium        |

Moduliths are great to test because they can run as a whole but also divided in their modules. Services based architectures are sometimes hard to test as a whole and monoliths cannot be decomposed.

**Time behavior**

| Monolith | Modulith | SOA  | Microservices |
|----------|----------|------|---------------|
| Good     | Medium   | Poor | Poor          |

Performance is lost with each layer of abstraction. Service-based systems have many more abstraction layers than software systems running in the same process.

**User error protection**

| Monolith       | Modulith       | SOA            | Microservices  |
|----------------|----------------|----------------|----------------|
| Not applicable | Not applicable | Not applicable | Not applicable |

This quality attribute must be addressed by specific implementation details that are not part of the architecture pattern.

Evaluation is based on ISO 25010.

##### Decision

Accepted - 20.05.2019

The future Wizard will be implemented as a Modulith. This allows the best backwards compatibility and a smooth migration of the existing system. The actual advantages of service-oriented architectures and microservices cannot be exploited in the case of the deployment scenario.

##### Consequences

An infrastructure must be created in order to be able to implement the Wizard as a modulith. A migration strategy is then required to break the Wizard down into modules and integrate them into the framework application in a loosely coupled manner.

#### ADR 003 - Strategic decomposition of the wizard

> This chapter is meant to show a more complex ADR as an example on how these can be used to justify design decisions and strategies.

##### Context

Part of the further development of the Wizard is its decomposition into workflow modules and service modules. This document describes which grouping and priority should be taken into account in the decomposition. This is being coordinated with various stakeholders. It should also be noted that this decomposition is currently still very rough and is primarily intended as a preparation for creating a minimally modular application. In a further restructuring step, a functional decomposition can be performed on the basis of the target architecture.

![Risk against expected effort: codecs and image algorithms (S, small risk), hardware connection (M, small), general workflow logic (between M and L, medium), partner assets (XL, high), specific workflows (XL, highest)](images/architecture-decisions/fotomax-decomposition.png)

| Designation | Description | Efforts | Risks |
|----|----|----|----|
| Codecs & Image Algorithms | Codecs and image algorithms are used to read photos of various types and to prepare them for printing. Furthermore, they are used to apply filters or distortion effects to image contents. | The effort for extraction is comparatively low, since algorithms and codecs are used primarily, but do not have any external dependencies themselves. | The risk of extraction is comparatively low, since the use of the algorithms can be traced very well in the code, and the interfaces are very clear. |
| Hardware connection | This contains all driver information and dialogs that technicians come into contact with during commissioning and/or maintenance of sales units. | The hardware connection area is manageable. However, the dialogs are very rigid and not prepared for use in environments like the frame application. | Since dialogs are primarily seen by technicians, the risk is comparatively low. However, it can happen that technicians are hindered in their work in case of errors. |
| Workflow Engine | This group describes all the logic that is used for the general implementation of dynamic workflows and navigation. It is not (!) about the actual workflows, but only about their infrastructure. | The code has to be rewritten as much as possible because such a procedure was not foreseen when the existing application was designed. | The biggest risks come from the fact that the workflow engine has to be freely configurable and must not have any dependencies to the concrete workflows at individual partners. Since it is a central control element, errors here may have an impact all the way to the end customer. |
| Partner Assets | Logos, Themes, Workflow configurations etc. for different partners | Due to the large number of partners and their respective customizations, the effort required to extract the code is very difficult to estimate. For some partners, special adaptations were made to the Sales Unit, which must also be reflected in a restructured version. | Due to the large amount of code, the many possible combinations, and the pervasiveness of the application (some assets are hardcoded), the risk of overlooking things that then become apparent as errors directly to the customer or partner is very high. |
| Special Workflows | Dialogs, workflows, product descriptions, etc., the use of which can be configured via the partner assets. | The same applies here as with the partner assets, only in an increased form. | The same applies here as with the partner assets, only in an increased form. |

##### Decision

Accepted 27.11.2019

Due to the low effort and low risk of the conversion measures, it was decided to first outsource the codecs and the image algorithms to a separate service module. Although this does not serve the goal of a functional modularization of the wizard, it does allow the migration to be run through once with a low investment before more complex and riskier conversion measures are undertaken.

After the migration of the codecs and the image algorithms, the implementation of the general workflow logic as an independent module will be pushed forward. Again, this does not serve the long-term goal of functional modularization, but it does allow such a central and important component to be decoupled and easily testable from the outset.

Based on the resulting structures, the areas of partner assets and specific workflows can then be implemented.

##### Consequences

While the initial modules will most likely not yet conform to the long-term architecture, they will be designed to be easily adaptable. Once the workflow logic has been implemented, further analysis of the legacy code and more detailed planning of the migration will need to take place in consultation with the various stakeholders.

#### ADR 004 - Application framework

> This chapter shows how decision matrices can be used to formalize the comparison of different solution alternatives.

##### Context

The basic architecture requires an application framework with which modular applications can be created. As part of this, the following evaluation was carried out in October 2020. This comparison was performed to the best of the team’s knowledge and belief by first establishing and ranking the evaluation criteria. Then the frameworks were analyzed by different people, presented to the team, and evaluated in terms of their suitability (Score). The procedure was deliberately designed in this way because it is a very important and long-term decision that should be made as objectively as possible.

Rank:

- 3 – perfect
- 2 – good
- 1 – at least not bad
- 0 – bad

The total score of an alternative is calculated by multiplying the score of each alternative by the prioritization of each criterion and then adding them up.

| Criterion | Description | Rank | PRISM WPF | PRISM WPF notes | Catel | Catel notes |
|----|----|----|----|----|----|----|
| **Score** |   |   | **86** |   | **55** |   |
| **Documentation** | How much information is available? How well is it written? Is it up-to-date? | 3 | 3 | excellently documented | 2 | partial (Stack Overflow); many base classes; property bag (Undo/Redo available); one-man show but fast reaction; huge community |
| **GitHub Activity** | How fast are issues handled? How many issues can be found? How many people work on it? | 1 | 2 | 1 week ago, Issues taken care of | 3 | 1 day ago, Issues taken care of |
| **GitHub fame** | How many people are interested in the framework? | 1 | 2 | 4.2k stars, 1.2k forks | 1 | 574 stars, 129 forks |
| **View Handling** | Is it possible to switch between views? | 3 | 3 | wire view/viewModel declaratively in XAML (DI is possible) | 1 | no special info found |
| **Messaging** | Does it have a message bus? | 2 | 3 | EventAggregator; messaging to the UI from background threads is possible | 3 | via static Message Mediator |
| **Bootstrapping** | Does it control how the application is started? Is the startup structured? | 2 | 3 | integral part | 0 | no, manual registration at IoC Container |
| **Module Handling** | Is it possible to create modules and load them dynamically? | 2 | 3 | yes, lots of different ways | 1 | it seems so (lack of documentation), it is not as good as Prism |
| **UI Styling** | Is it possible to create and manage themes? | 1 | 0 | not part of Prism | 0 | not part of Catel |
| **.NET 5 compatibility** |   | 3 | 3 | yes | 2 | .NET Core 3.1 |
| **Data Validation** | Are there helpers to validate user input? Are there helpers to show validation errors? | 2 | 1 | not part of Prism but WPF makes it possible | 3 | yes |
| **Costs (including learning costs)** | Are there licence fees? How long might it take to learn? | 2 | 2 | moderate because of excellent documentation | 2 | huge learning cost because of lacking documentation |
| **Relevance** | How often is it used? How many questions can be found on Stack Overflow? How easy is it to find information about? | 2 | 2 | 950 downloads per day | 0 | not measurable |
| **Sustainability** | How long does it exist? Are there signs that it will be closed down in the future? | 3 | 3 | yes | 3 | yes (2008) |
| **Mockable for testing** | Does it use IoC? Do central services have abstract interfaces? | 3 | 3 | yes | 0 | no (everything is static) |
| **License** | It must be an approved licence. | 3 | 3 | MIT | 3 | MIT |

##### Decision

Accepted - 13.10.2020

The Prism framework was chosen as the application framework for the Wizard because it meets all the requirements. Static code analysis must be used to ensure that there are no dependencies on the framework outside of bootstrapping, module definition and the user interface. In these parts, dependencies can be tolerated, since there is a dependency on WPF here anyway. However, if a platform-independent technology is chosen in the future, then a new development of the entire wizard should not be necessary because of Prism!

##### Consequences

By choosing an application framework based on WPF, this technology will continue to be used for the wizard, which in turn means dependencies on Windows as the operating system. At the same time, the migration of the existing application is easier because it has already been implemented with WPF.

### Heldenhelfer

| Decision | Date & Key Person | Reasons, consequences, alternatives |
|----|----|----|
| The same K8s Cluster, database server, Kafka-Service, … from SCH is used. | 26.01.2024, Technical modeling Heldenhelfer | According to Chapter 4, SCH’s infrastructure, existing database servers, monitoring and SSO are to be used. |
| A separate mono-repository is used for the HELD project (not the SCH repo) | 21.02.2024, SCH- and HELD-Team | • With separate repository there shall be less conflicts when running the pipeline.<br>• If the HELD application shall be installed without the SCH it’s better if it’s separated.<br>• HELD specific Keycloak configuration shall be included into the HELD-repository |
| The HELD application shall be deployable outside/without the Smart City Hub | 22.02.2024, PO | The HELD application should be able to be installed and used by individual municipalities. |
| We continue using the next.js framework for FE | 19.03.2024, Development Team | After a short evaluation of the next.js framework we decided to go on with that and use next specific libraries such as NextAuth.js. |
| EVS is used within the Persistent Volume Claim for nextcloud | 22.04.2024, Development Team | To avoid running costs the decision was made to use the EVS as volume instead of the SFS turbo. Later after the pilot phase, the switch to SFS turbo shall be made to enable horizontal pod autoscaling. |
| EVS is used within the Persistent Volume Claim for discourse | 04.06.2024, Development Team | Discourse looses it’s plugins after round about 8 hours, when using the ReadWriteMany access mode with OBS. With an EVS files system and ReadWriteOnce access mode it works. It seems to be a problems with the access rights to the file system. Maybe this can be configured but for now we decided to use the EVS to be faster. Later after the pilot phase we can switch to another file system and investigate the problem. |
| *HP Mitglied* Role removed | 13.06.2024, Development Team | It’s not possible to give users client-specific default roles after registration. Therefore we decided to remove the *HP Mitglied* role, so that an adjustment of the smart city hub default roles are not necessary. The role *DO Mitglied* will also not added to the default roles. This role will be added by the *Digital Office Sidecar Backend*-Service. |

### HtmlSanityCheck

#### 9.1 Checking of external links postponed

In the current version of HtmlSC we won’t check external links. These checks have been postponed to later versions.

#### 9.2 HTML Parsing with jsoup

To check HTML we parse it into an internal (DOM-like) representation. For this task we use Jsoup, an open-source parser without external dependencies.

To quote from the their website:

\[quote\] jsoup is a Java library for working with real-world HTML. It provides a very convenient API for extracting and manipulating data, using the best of DOM, CSS, and jQuery-like methods.

**Goals of this decision:** Check HTML programmatically by using an existing API that provides access and finder methods to the DOM-tree of the file(s) to be checked.

**Decision Criteria:**

- Few dependencies, so the HtmlSC binary stays as small as possible.
- Very easy to use: Simple and elegant (accessor and finder) methods to easily locate images, links and link-targets within the DOM tree.
- Highly flexible: Can parse files and strings (and other) input.

**Alternatives:**

- jsoup: a plain HTML parser without any dependencies (!) and a rich API to access all HTML elements in DOM-like syntax. Clear winner!
- HTTPUnit: a testing framework for web applications and -sites. Its main focus is web testing and it suffers from a large number of dependencies.
- HtmlCleaner

### MaMa-CRM

No Commercial CRM Tool  
Do not use any of the commercial CRM tools as foundation for MaMa. The main reason was the incredible amount of flexibility required to quickly setup campaigns. This decision proved to be correct, as several early competitors (which operated upon slightly customized standard CRM tools) failed to enter the market MaMa operated in.

JBoss Drools for Rule Processing  
Use JBoss Drools as rule processing engine. We evaluated Python (Jython) as an alternative, but that proved to be incredibly slow for our kind of processing.

No ETL Tool for Data import  
Do not use an ETL tool for importing data. The contractor, InDAC, refused to consider the license fee of commercial ETL tools - therefore the development team had no chance to even evaluate those as data import solutions.

### NFDI4Earth

#### Decision Process

As described in the NFDI4Earth proposal, the Measure 4.3 *Central Support Services for the federated NFDI4Earth Community* is responsible for the Support and Coordination of Software Developments (Action 5). One major goal of this action is to ensure a coherent software development within and for NFDI4Earth.

Software decisions concern the use and purpose of software solutions (what and how) that are parts of the emerging NFDI4Earth software components and whose use affects the NFDI4Earth community directly or prospectively. The software decisions are made by the **NFDI4Earth Architecture Team** on the proposal of and in consultation with the measure leads responsible in each case. This ensures that the chosen tools and systems fit into the overall software ecosystem and the NFDI4Earth software architecture concept.

The software solutions selected for NFDI4Earth software products should meet essential functional and non-functional requirements of the respective software component or be the best available basis for further development. Moreover, it should meet the software constraints 2 and 7–11.

Software solutions chosen for an NFDI4Earth software component can be changed at any time — again in consultation with the NFDI4Earth Architecture Team — if there are appropriate reasons for doing so (e.g., better solutions on the market or changes in requirements). Decisions on software solutions are made by the NFDI4Earth Architecture Team within **14 days**. The request for a software decision to the NFDI4Earth Architecture Team is usually made by a measure lead.

In the case of unresolvable conflicts or diverging ideas on software decisions between the measure leads and the NFDI4Earth Architecture Team, the NFDI4Earth Architecture Team prepares a decision proposal for the steering group, which then acts as the decision-making authority.

Software decisions are documented by the initiating measure leads including the time of the decision, the NFDI4Earth related software products and a short explanation taking into account the above-mentioned criteria for software selection and the made decision. This documentation is edited by the NFDI4Earth Architecture Team and published in the form of a management version in the software architecture project of the NFDI4Earth GitLab.

> The NFDI4Earth Architecture Team consists of Auriol Degbelo, Christin Henzen, Carsten Keßler, Ralf Klammer, Daniel Nüst and Claus Weiland and can be contacted via <nfdi4earth-architecture@tu-dresden.de>.

#### Decisions

The following decisions have already been taken:

| \# | Decision | For |
|----|----|----|
| 1 | Fuseki as the triple store ^(1) | Knowledge Hub |
| 2 | CORDRA as middleware for metadata and data management | Knowledge Hub |
| 3 | MkDocs as a static site generator | Living Handbook |
| 4 | Znuny as ticketing system | User Support Network |
| 5 | Open edX as learn management system | EduTrain |
| 6 | A custom solution based on React | OneStop4All |

1. The original adds, as a footnote to this decision: *“We expect this decision to change as Fuseki might not be able to scale as the number of managed triples grows rapidly.”*

### status.arc42.org

status.arc42.org keeps its architecture decisions as individual ADRs, following Michael Nygard’s format (see ADR-0001). All twenty are reproduced here in full, in decision order.

#### ADR-0001 — Record architecture decisions

**Status:** Accepted · 2023-11-27

**Context.** We need to record the architectural decisions made on this project.

**Decision.** We will use Architecture Decision Records, as described by Michael Nygard.

**Consequences.** See Michael Nygard’s article, linked above. For a lightweight ADR toolset, see Nat Pryce’s adr-tools.

#### ADR-0002 — Use zerolog for logging

**Status:** Accepted · 2023-11-27

**Context.** Previously several `fmt.Print*` function calls were scattered around the code. Especially when run in the fly.io cloud, these normal print statements didn’t work properly. Therefore, issue \#58 was created to track this problem.

**Decision.** We will use zerolog for logging.

**Consequences.**

- A global logger (`log`) is made available.
- zerolog has to be imported by all packages.

#### ADR-0003 — Use Arc42Statistics struct to collect results

**Status:** Accepted · 2023-12-01

**Context.** Within the `domain` package we need to collect the results of the various API calls (to plausible.io and github.com).

**Decision.** We use a complex struct (`types.Arc42Statistics`) to collect these results:

```
type Arc42Statistics struct {
    // some meta info, like AppVersion and time of last update

    // some info on the server that collected these results (e.g. fly.io region)

    // Stats4Site contains the statistics per site or subdomain
    Stats4Site [len(Arc42sites)]SiteStats

    // Totals contains the sum of all the statistics over all sites
    Totals TotalsForAllSites
}
```

Core of this is `Stats4Site`, which holds the statistics (visitors and pageviews) for all sites:

```
type SiteStats struct {
    Site           string // site name
    Repo           string // the URL of the GitHub repository

    // the following are received from GitHub.com
    NrOfOpenBugs   int    // the number of open bugs in that repo
    NrOfOpenIssues int    // number of open issues

    // the following are received from plausible.io
    Visitors7d     string
    Pageviews7d    string
    Visitors30d    string
    Pageviews30d   string
    Visitors12m    string
    Pageviews12m   string
}
```

Each of the three time periods (7D, 30D, 12M) needs a distinct call to plausible.io, so these can be called in parallel goroutines. See ADR-0004 for how goroutines are used.

**Consequences.** The various funcs calling Plausible and GitHub need to return parts of these structs, so we can collect the results.

#### ADR-0004 — Parallel collection of time intervals from Plausible

**Status:** Accepted · 2023-12-01

**Context.** The visitor and pageview counts from plausible.io are collected for three distinct time intervals (7D, 30D, 12M). Each of these requires a single API call to plausible.io. These can be handled sequentially or in parallel goroutines.

**Decision.** We call plausible.io in parallel goroutines for the three time intervals.

**Consequences.** We need to implement a func to call plausible with the site and time interval as parameter. The return value needs to include the time interval, therefore we define a (kind-of enum) type for these (ADR-0005).

#### ADR-0005 — Concurrent access to external APIs

**Status:** Accepted · 2023-12-04

**Context.** For the 7+ arc42 websites we need 3 queries each to plausible.io (for the three time periods) plus one GraphQL query to GitHub. Performing these 28 queries sequentially takes approx. 4 seconds on average, which seems too slow for the website. We therefore evaluated concurrent access to these APIs.

**Decision.** Goroutines are an established way of performing concurrent processing in Golang, well documented and fairly easy to implement. We don’t want the additional complexity of channels, so we stick to the easiest programming model possible:

- Refactor the funcs calling external APIs to get a distinct pointer to a struct.
- Have a `sync.WaitGroup` in the func surrounding these calls.
- Do not use a mutex.

**Consequences.** —

#### ADR-0006 — Create local SVG badges in Golang

**Status:** Deprecated · 2023-12-08. Update 2023-12-25: the badges shall be replaced by pure numbers to improve visual consistency of the table.

**Context.** The badges showing the number of open issues and bugs for each repository have to be loaded. Sending requests to the external service (shields.io) adds a runtime dependency, and potential runtime and energy overhead.

**Decision.**

- Pre-load at least 20 such badges for open issues and bugs to local storage.
- Make these badges available to the static Jekyll site under `images/badges/`.
- Add a function to create the appropriate path/filename combination, so these can be added to HTML output.

**Consequences.** A new Golang app in `/cmd`.

#### ADR-0007 — Migrate to single repo

**Status:** Accepted · 2023-12-09

**Context.** Previously, the code for `status.arc42.org` was split into two different GitHub repositories: `status.arc42.org-site` and `site-usage-statistics`. That resulted from history: between January and October 2023, only the static (Jekyll-based) site was available — only then was the (dynamic, Golang-based) app developed.

This two-repo situation suffers from some drawbacks. It is unclear where to put documentation, and where to open or maintain bugs, issues and feature requests. Updating or releasing often needs coordinated changes in both repositories.

**Decision.** Migrate both repositories, move content into the status repo.

**Consequences.** Build processes have to be updated. See GitHub issue \#72.

#### ADR-0008 — Deploy on fly.io

**Status:** Accepted · 2023-12-10

**Context.** We want to make the statistics service available online, so we need to either host a service on-premise or in the cloud.

**Decision.** Deploy the (production) service on fly.io, an affordable cloud service provider with a nice developer experience.

**Consequences.**

- Some secrets (API tokens) need to be configured via the fly.io command line tool.
- For development, the `flyctl` utility needs to be installed.

#### ADR-0009 — Format large numbers with separator chars

**Status:** Accepted · 2023-12-12

**Context.** The (fairly) large access numbers for the sites result in numbers difficult to read (e.g. 805455).

**Decision.** Numbers in the generated HTML table shall be formatted using separators, resulting in e.g. 805.455. We decided to use the following way to get separators:

```
p := message.NewPrinter(language.German)
myStr := p.Sprintf("%d", 1234567)
// myStr == "1.234.567"
```

**Consequences.** Some types (e.g. `types.TotalsForAllSites`) need to carry around both an int plus a string representation of the same value. The string is formatted with decimal separators, whereas the numbers aren’t.

#### ADR-0010 — Use DataTables for dynamic sorting of table

**Status:** Accepted · 2023-12-16

**Context.** Users (in browser) shall be able to sort the table by the various columns — see issue \#69.

**Decision.**

- To make sorting dynamic, we use JavaScript for sorting.
- We use the DataTables library for sorting, which is based on jQuery.

**Consequences.** We need to:

- Download the respective JS libraries, as documented in their installation guide.
- Download their CSS.
- Add the required boilerplate to the gohtml template: `<thead>`, `<tbody>`, `<tfoot>`; set table attributes: `<table id="statsTable" class="display">`.
- Create a sample HTML for demo and testing.

#### ADR-0011 — Rate limiter with persistently stored last-query time

**Status:** Accepted · 2023-12-29, modified 2024-01-25

**Context.**

- The number of visitors and pageviews does not change quickly.
- Requests to our API might come frequently.
- It would be resource-friendly if we kept results of our external APIs (Plausible, GitHub) for appropriate times: Plausible statistics for at least 10 minutes, maybe even 30 or 60 minutes; GitHub issues, bugs and PR counts might change more frequently, so their cache retention needs to be lower.
- This is only valid if our service wasn’t shut down by our cloud provider between calls to our API — if the current server is a “fresh instance”, we have to ignore the last-time-called values.
- As we run in the cloud, we need to store the last-query time for our external APIs in a persistent store (DB).

**Decision.**

1.  Create a table that keeps the invocation times of our own API.
2.  Create tables that keep the last-query time for both Plausible and GitHub requests.
3.  Call the Plausible.io API only once every `plausible_Rate_Limit_Minutes` (defaulting to 20).
4.  Call the GitHub API only once every `gitHub_Rate_Limit_Minutes` (defaulting to 3).

The tables have the following format:

**TimeOfInvocation** — stores the datetime of invocations, plus request IP and route.

| invocation_time | request_ip | route |
|----|----|----|
| datetime our API was called | caller IP | route that was called (e.g. `statsTable` or `ping`) |

**TimeOfPlausibleCall** — stores the datetime of the calls to the plausible.io API.

| plausible_invocation_time             |
|---------------------------------------|
| datetime the Plausible API was called |

**TimeOfGitHubCall** — stores the datetime of the calls to the GitHub API.

| github_invocation_time             |
|------------------------------------|
| datetime the GitHub API was called |

**Consequences.**

- We use turso.tech as our (cloud) database.
- Create a script/app to create that table:

```
CREATE TABLE TimeOfStatusRequest IF NOT EXISTS (
  TimeCalled DATETIME PRIMARY KEY,
  ServiceVersion STRING,
  RequestIP STRING
);
```

#### ADR-0012 — Persistently store system startup metadata

**Status:** Accepted · 2024-01-03

**Context.** We’re running this service in the cloud (mostly), and our cloud provider fly.io might shut down instances when it needs to. To get a feel for fly.io’s behaviour in that sense, we need to know when the service is started or re-started.

**Decision.** We write the current time to a database table during system startup, prior to starting the API server, via a new `system_startup` table:

| startup | app_version | environment |
|----|----|----|
| datetime our system was started | the version of our service, kept in the global variable `AppVersion` | PROD or DEV |

**Consequences.**

- Enhance the scripts for creating, dropping and dumping tables, accordingly.
- Create a function to be called once, immediately after system startup.

#### ADR-0013 — Use Atlas for declarative database schema management

**Status:** Accepted · 2024-01-06

**Context.** We will evolve the database schema in the course of development. Manual DB migration or schema evolution is a nightmare, therefore we want an automated solution.

**Decision.** Atlas is a free solution which enables declarative schema management.

**Consequences.** Describe the (desired) DB schema in HCL (the language invented by HashiCorp for Terraform), file `db-schema.hcl`.

#### ADR-0014 — Keep Atlas HCL and Go code in sync manually

**Status:** Accepted · 2024-01-07

**Context.** Database schema, table and column names are maintained with Atlas (see ADR-0013). That involves a central `schema.hcl` file defining table and column names. In Go code, we use those names (as constants) for database operations. How to keep HCL and Go code in sync?

**Decision.** We decided to manually keep both in sync, and refrain from automating this process. The file `internal/database/schema.hcl` defines the DB schema.

**Consequences.** What becomes easier or more difficult to do, and any risks introduced by the change, will need to be mitigated as they arise.

#### ADR-0015 — Caching of results

**Status:** Accepted · 2024-01-28

**Context.** Using the external APIs from Plausible and GitHub is resource intensive, and their results don’t change too often.

**Decision.** Introduce caching, related to the rate-limiting decision (ADR-0011). For Golang, a few caching libraries/packages exist, most targeting large volumes of data and/or high-throughput applications. We tested the simple packages go-cache and zcache, as both have global and entry-specific expiration times and are simple to use. `zcache` is an updated fork of `go-cache`, and `go-cache` is no longer actively maintained. Therefore we use `zcache`. A small example can be found in `/cmd/cache/try-caching.go`.

**Consequences.**

- The cache needs to be typed.
- Expiration needs to be set when pushing data into the cache.

#### ADR-0016 — Use Slack to inform user about important system events

**Status:** Accepted · 2024-02-02, updated 2026-08-06

**Context.** Requirement F-004 requires the owners of the system to be informed about important system events.

**Decision.** Routine “system startup” and “acquisition of usage and repository data” notifications are disabled. Slack notifications are sent whenever an availability check fails — meaning a monitored domain or subdomain is not available / down.

**Consequences.**

- A Slack app has to be created and configured.
- The Slack API is used in `internal/slack`.
- `SLACK_AUTH_TOKEN` secret is passed to the availability prober workflow in GitHub Actions and set at fly.io.

#### ADR-0017 — Use plausible.io to collect statistics

**Status:** Accepted · 2024-04-14

**Context.** A fundamental requirement is collecting usage statistics for various arc42 websites, with high accuracy. Spam traffic shall be excluded. Results must be compliant with EU privacy regulations, and accurate over all websites.

**Decision.** It’s perfectly possible to build a website and visitor counter, but the effort to get both reliability and privacy right seemed overly high, and recognizing spam traffic might be very difficult. Therefore, we decided to use plausible.io, a commercial offering. From their website: “Plausible is intuitive, lightweight and open source web analytics. No cookies and fully compliant with GDPR, CCPA and PECR. Made and hosted in the EU, powered by European-owned cloud infrastructure.”

**Consequences.** Just a small JavaScript snippet has to be included in the header of all pages that need to be included in counting. Jekyll makes this fairly easy.

#### ADR-0018 — Use env vars for API secrets and tokens

**Status:** Accepted · 2024-04-18

**Context.** (External) APIs require secrets (similar to passwords) for access.

**Decision.** Two options were considered: environment variables, set during deployment (for local development, kept in a non-versioned shell script sourced once per session), or a server-based system like Keycloak. Decision: use environment variables, as it’s simpler and creates fewer external dependencies. GitHub detects if the file is accidentally committed into the central repo.

**Consequences.**

- Make sure the file `set-api-keys.sh` is run prior to local deployment.
- Keep the names (IDs) of the secrets in sync between deployment platforms and source code.

#### ADR-0019 — Availability monitoring with cron-job.org prober endpoint

**Status:** Accepted · 2026-08-05, updated to **Option A** · 2026-08-06:

1.  **Deterministic cron trigger via cron-job.org.** Replaced GitHub Actions cron with an external cron-job.org schedule calling `POST /api/probe` every 15 minutes. This eliminates GitHub Actions runner queue delays and prevents false “stale” warnings.
2.  **Visitor cold-start elimination.** Every 15 minutes, the incoming cron-job.org HTTP ping automatically wakes/warms the Fly.io machine, providing instant responses for human visitors.
3.  **Freshness heartbeat.** A `probe_run` table (one row per run) carries “last checked”, maintaining the honesty chain.
4.  **Slack alerting active on availability failure.** When a domain or subdomain availability check fails (state `down`), the prober sends a Slack notification.
5.  **meta.arc42.org is excluded from probing.** Skipped via `types.Property.NoProbe`.

**Decision.** An external cron schedule on cron-job.org calls `POST /api/probe` on the Go backend every 15 minutes with a bearer secret key. The Go endpoint runs `internal/probe`, writes availability transitions into Turso, and alerts Slack on outage.

##### Architecture

```
cron-job.org (cron */15)              the 9 arc42 sites
        │                              (GitHub Pages, Netlify)
        │  POST /api/probe  ──────────────► HTTP GET
        │  (Bearer token)                      │
        ▼                                      └── compares to last known state
   arc42-stats (fly.io)                             │
        ├── wakes & stays warm                      ├──► Turso: status_snapshot (only on change)
        ├── runs internal/probe                     ├──► Turso: status_bucket   (daily rollup)
        └── returns 200 OK                          ├──► Turso: probe_run       (heartbeat, every run)
                                                    └──► Slack: on availability failure (site down)
```

The prober is deliberately *not* a service. It is a batch job that wakes, measures, records, and exits — which is why it costs nothing and has nothing to keep running.

##### Probe semantics

Per site, one GET with a 10-second timeout:

| Outcome | State | `detail` |
|----|----|----|
| 2xx, latency ≤ 2000 ms, expected content present | `up` | — |
| 2xx, latency \> 2000 ms | `degraded` | `slow: 3480ms` |
| 2xx but expected content missing | `degraded` | `content` |
| non-2xx, TLS error, DNS failure, or timeout | `down` | `502` / `timeout` / … |

The content assertion is a per-site expected substring (e.g. arc42.org must contain `arc42`), which catches the “serves 200 but the build broke” case that pure ping monitoring misses. TLS expiry is **not** checked: all domains use Let’s Encrypt with automated renewal.

A failure is confirmed before it is recorded: **2 of 3 attempts**, 5 seconds apart, must fail before a site is declared `down`. This keeps a single dropped packet from writing an incident.

##### Storage

Uses the tables already declared in `internal/database/schema.hcl`:

- **`status_snapshot`** — one row per state change, not per sample: `site`, `status`, `changed_at`, `response_ms`, `detail`. The `monitor_id` column, added for an external provider, is repurposed to identify the probe vantage point (`gha-<runner-region>`), which keeps the door open for a second vantage later.
- **`status_bucket`** — one row per site per day: `downtime_minutes`, `outage_count`. Written by the same job, upserting the current day. This is what the history bars read, so rendering never scans the event log.
- **`probe_run`** — one row per run, not per site: `run_at`, vantage, sites checked, duration. Added as the freshness heartbeat (see below).

All three tables are append-mostly and tiny, but `status_bucket` is the dominant one: every run upserts each site’s daily bucket, so it is 9 sites × 96 runs ≈ 864 bucket upserts a day, ~26,000 a month — a per-run cost, not a per-day one. `status_snapshot` adds only a handful of transition rows on top. `probe_run` adds one row every run regardless of outcome: 96 a day, ~2900 a month. The combined total, on the order of 30,000 writes a month, is still roughly 0.3% of the 10M allowance — negligible.

##### Freshness is derived, never asserted

The page computes staleness from the newest `probe_run` row (`run_at`), not from the newest bucket timestamp. A bucket is a per-site daily rollup, so on a quiet day with no transitions its timestamp would go stale even while the prober is running fine; `probe_run` gets one row per run regardless of outcome, so it is the true heartbeat. If the workflow stops running — GitHub disabled the schedule, a secret expired, the job broke — `probe_run` stops advancing and the page says so (“last checked 4 hours ago”) instead of showing a stale green. No separate heartbeat *service* is needed: the heartbeat is a row the batch job already writes, not a second process to keep alive; absence of new rows is itself the signal.

This is designed as a three-layer honesty chain, in which nothing can fail silently. As implemented, only layers 1–2 are built; layer 3 is deferred:

1.  The static Jekyll page renders an error panel when the fly.io app is unreachable — this is why the shell stays static; a page served by the app could not report the app being down.
2.  The app renders `stale` when the probe data has stopped advancing.
3.  Slack alerts when an availability check fails (`down`), so the maintainer learns of an incident without visiting the page.

##### Cadence

`*/15 * * * *` — 96 runs per day, ~30 s each, free on a public repo. Fifteen minutes is a deliberate choice, not a limit: GitHub’s floor is 5 minutes, but scheduled runs are delayed under load, and a status page for documentation sites gains nothing from minute-level resolution. The published copy states the cadence, so no reader infers more precision than exists.

**Consequences.**

- **€0/month.** No new provider, no new machine, no volume, no plan to outgrow.
- **The prober is independent of everything it watches** — outside fly.io, outside GitHub Pages, outside Netlify.
- **The stack stays the showpiece stack.** Go, goroutines for concurrent probing, Turso, GitHub Actions, and Slack: the probe is a compact, readable example of exactly the architecture this project exists to demonstrate.
- **Single vantage point.** All probes originate from one GitHub-hosted runner region, so a network problem between that region and a site reads as a site outage. Mitigated by 2-of-3 confirmation; a second vantage can be added later without a schema change.
- **Resolution is 15 minutes, and delays are possible.** Outages shorter than one cycle can be missed entirely. The page must never claim more than “checked every ~15 min”.
- **The 60-day inactivity rule applies.** If the repository goes quiet for two months, GitHub disables the schedule — which surfaces as growing staleness on the page rather than as silence.
- Secrets configured on the workflow: `TURSO_AUTH_TOKEN` and `SLACK_AUTH_TOKEN`.
- `schema.hcl` and the Go code must stay in sync manually (see ADR-0014).

##### Alternatives considered

**Always-on fly.io machine** (`min_machines_running = 1`, goroutine ticker, 60-second resolution). The best resolution and the simplest code, at roughly €2/month — but it puts the monitor inside the system being monitored, and status.arc42.org is itself one of the nine monitored sites. Rejected for independence, not for cost. If minute-level resolution is ever wanted, this becomes the natural upgrade and the schema does not change.

**Upptime** (GitHub-Actions-based, open source). Does essentially this decision as a finished product, with incident issues and history in git. Rejected because it brings its own status page and its own data layout, duplicating the site and the Turso database this project already has; adopting it would mean maintaining an integration instead of ~150 lines of Go.

**Gatus** (open source, YAML-declared checks, richer semantics including TLS expiry and conditional assertions). The most capable option, and philosophically close to this project. Rejected because it needs its own always-on host and volume — the same cost as the fly option, plus a second service to operate, for capability beyond what nine documentation sites require.

**Uptime Kuma** (open source, click-to-configure). Rejected: configuration lives in its own database rather than in this repository, and it needs a persistent host.

**UptimeRobot / BetterStack free tiers.** Genuinely free at this scale and zero maintenance, but proprietary, with the availability history living in someone else’s account and leaving on their terms. Rejected on ownership, which is the same reason the statistics themselves are collected here rather than embedded.

#### ADR-0020 — Use Make as central automation tool for build, test, database, and deployment tasks

**Status:** Accepted · 2026-08-05

**Context.** The repository consists of multiple interconnected components: a Go backend service (`go-app/`), a static Jekyll shell website (`docs/`), database schema management via Atlas (`go-app/internal/database/`) targeting both local SQLite and remote TursoDB (libSQL), and cloud deployment on Fly.io (`flyctl`). Without a central workflow runner, local development, database migrations, and deployments require remembering multiple complex multi-line shell commands, directory changes, and secret-sourcing incantations.

**Decision.** We use GNU Make (`Makefile` in the repository root) as the single, standardized entry point for all development, build, test, database management, and deployment tasks. Key capabilities provided via `Makefile`:

- **Environment diagnostics** — `make doctor` verifies Docker, Go, `flyctl`, Atlas CLI, and API secret configuration.
- **Development servers** — `make backend` and `make site` to run the two local dev processes.
- **Backend build & quality** — `make build`, `make test`, `make lint`, `make probe`.
- **Fly.io deployment** — `make fly-deploy`, `make fly-status`, `make fly-logs`, `make fly-ssh`, `make fly-secrets`.
- **Database & schema (Atlas)** — `make db-apply-dev`, `make db-apply-prod`, `make db-diff-dev`, `make db-diff-prod`, `make db-validate`, `make db-shell-dev`.

**Consequences.**

- Developers and AI agents have a single, self-documenting interface (`make help`).
- Sourcing live environment secrets (`go-app/set-api-keys.sh`) is automatically handled by relevant targets (`make backend`, `make probe`, `make db-apply-prod`).
- `make doctor` catches missing tools (`go`, `docker`, `flyctl`, `atlas`) early, before failures occur.

### Traffic Pursuit Unit

#### Efficient Calculation

In order to perform calculations as quickly as possible and to save CPU power, all calculations are performed with integers (fixed point). Float calculations are only used if unavoidable (e.g. root extraction for Pythagorean theorem).

#### Buffering of Video Information

The propagation of measurement data from the MeasuringUnit via the VideoUnit to the VideoSubsystem has to pass via serial lines and may suffer variable delays during the processing within the different nodes. We decided to achieve a fixed delay, such that the data rendered on the screen exactly represents the real time behaviour shifted by a fixed time delay. This is achieved by keeping a buffer of video information to be displayed in the video inserter software. The display of the first piece of information is delayed until the buffer has accumulated a reserve of 5 data items. This precaution assures that every video frame can be supplied with current data at the right time. The system has a constant delay of 200 milliseconds (5 frames × 40 ms time per frame), so the exact data corresponding to video frame number *n* can be found in the data inserted into frame number *n* + 5.

#### Performance Tuning in the Interface to the Codec Driver

The software for controlling the video codec initially existed as an external separate process with a command interface. To improve the response time after commands, a functional interface was created and the control software was integrated into its own process.

### UBA-SNS (Semantic Network Service)

#### Why are there many repositories and extensions instead of one central UMTHES repository?

iQvoc started as an extensible product that can be configured to the requirements of different customers. Because not all extensions were relevant for every customer, they were not meant to be part of the core application. To be able to use the base parts across all customers, they are published as OSS, which is also used by other developers and companies with no connection to INNOQ. INNOQ currently works on iQvoc only for SNS, so this strategy has since become obsolete and the code could in principle simply be merged into the respective application repositories. However, this could mean that code would have to be changed twice for the individual SNS applications.

### WirSchiffenDas

| ADR | Decision | Considered alternatives | Consequence |
|----|----|----|----|
| ADR-001: Choreography instead of central orchestration | The coordinator starts only the anchor Fluids; Fluids starts Drivetrain and Mechanical, both report to EMS. The coordinator does not know the flow, but knows the expected result set (read model). | central orchestration as orchestrator or saga process manager; completion report by the last step (“last step reports done”). Rejected: choreography required, coordinator otherwise a single point of failure, a reporting final step wires the order again. | Happy path decentralised, order open, EMS needs local state; the run projection is observation. |
| ADR-002: Coexistence of REST and Kafka | REST `/analyze` represents the transitions, Kafka transports status, results and retry, SSE the aggregated view. | REST only with callback or polling; Kafka only, which would remove the immediate acceptance of a start; WebSocket instead of SSE. | REST edges can be protected locally by breakers, Kafka decouples the UI projection; operations needs a broker. |
| ADR-003: Decentralised retry as Kafka command | The coordinator cleans up its read model and publishes `{ runId, cluster }` on `analysis-retry`; the service interprets it itself. | executing the retry in the coordinator via REST; repeating the entire run; sending the command via REST. | The coordinator remains the entry point; a retry of Fluids continues the choreography, EMS invalidates subsequent states. |
| ADR-004: Reduced `AnalyzeRequest` | Only `runId` and optionally `source` for the EMS fan-in; the configuration stays in the config service. | carrying the configuration in the request; passing on upstream results; letting every service load the configuration itself. | The contract matches the data need; the results are simulated, not computed from equipment values (TS-6). |
| ADR-005: Circuit breaker at the caller with status fallback, without service registry | Opossum breaker at the caller instead of at the target (Nygard, chapter 5); the fallback publishes `failed`, discovery via Compose DNS. | Hystrix with Eureka (JVM, end of life); Resilience4j (JVM); breaker in the target; Consul as registry; dummy fallback. | Resilience emerges locally per edge (§6.4); scaling requires a registry or service mesh (TS-4), publishing another service’s status is TS-5. |
| ADR-006: Business cut into four clusters, Fluids as anchor, EMS as fan-in | Cut by physical assembly groups: Fluids (three groups), Drivetrain (two), Mechanical (four), EMS (two). | eleven services, one per equipment (Nano Service); a single analysis service as in the as-is architecture (Mega Service); anchor in the coordinator. | The call graph is a DAG; a new cluster costs one entry each in the cluster enum, in `RETRY_PROJECTION_SCOPE` and in Compose. |
| ADR-007: Persistence only for the configuration, runtime state volatile | Database per service only for the config service (PostgreSQL 16); run projection and EMS fan-in are held process-locally in memory. | shared database for all services (Shared Persistence); Redis for the projection; event sourcing with replay. | Coordinator and EMS are not horizontally scalable, a restart loses running runs (TS-4). |
| ADR-008: Deployment with Docker Compose from a monorepo with a shared Dockerfile | Eight containers: six NestJS applications, Kafka, PostgreSQL; all images from the same multi-stage Dockerfile via `ARG APP`. | cloud platform such as SEPP or Kubernetes; separate repository and Dockerfile per service; schema registry instead of shared types. | Reproducible start with one command; independent deployability limited by the shared library (TS-1). |
