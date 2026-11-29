# 11. Risks and Technical Debt: real examples

> Source: the arc42 documentation (docs.arc42.org, section 11 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

Section 11 of 12 real systems, as their teams wrote it. They are whole sections, not model answers. The diagrams are part of the examples, so open them.

### biking2

*biking2* has been up and running for nearly 2 years now; the architecture contains no known risk for its usage scenario.

There is a possibility that the H2 database can be damaged due to an unexpected shutdown of the VM (that is, an OS or hardware failure). The risk is mitigated through regular backups of the serialized database file.

### docToolchain v4

Risks for v4 differ significantly from v3. Some v3 risks are resolved (Gradle coupling, jBake maintenance), while new risks arise from the migration. This chapter separates *Risks* (uncertain future events) from *Technical Debt* (known compromises already in the code). Risks carry stable IDs (`R-NNN`) referenced from the ADR Consequences in the Architecture Decisions section.

#### 11.1 Risks

Probability and Impact are rated Low / Medium / High. Priority is derived from the two (High×High ⇒ HIGH, etc.) and matches the original assessment. Rows are ordered by Priority, highest first. Each Mitigation references a Chapter 8 concept or a quality scenario.

| R-ID | Risk | Probability | Impact | Priority | Mitigation |
|----|----|----|----|----|----|
| R-001 | **Custom site generator maturity.** Replacing jBake with the custom Groovy SSG (`MicrositeBaker`) is a significant effort. Feature parity must cover content types, metadata, pagination, tags, menu generation, search, and theming. Risk of incomplete implementation or regressions (QS-13, QS-14, QS-8). | High | High | HIGH | Ch8 *Test* concept — integration tests for `generateSite`; QS-8/QS-13 acceptance scenarios gate releases (ADR-4). |
| R-002 | **v3 migration path.** Users upgrading from v3 lose Gradle-based workflows. Projects using `./gradlew` directly, custom Gradle tasks, or Gradle plugins will break (QS-14, QS-3). | High | High | HIGH | Ch8 *Error Handling* concept — deprecation warnings via `DtcException` guidance; migration guide (ADR-3). |
| R-003 | **Script loading and classpath conflicts.** Without Gradle’s dependency resolution, scripts depending on external libraries (POI, jsoup, HttpClient) need a reliable classpath; class conflicts between scripts are possible (QS-1, QS-4). | Medium | High | MEDIUM | `lib/` directory with pinned JARs (ADR-7); Ch8 *Test* concept verifies script loading. |
| R-004 | **Residual inconsistent error handling.** The `DtcException` carrier now exists (`scripts/lib/DtcException.groovy`, ADR-8) and seven tasks are migrated (`generateHTML`, `generatePDF`, `publishToConfluence`, `copyThemes`, `lintAsciiDoc`, `generateCICD`, `downloadTemplate`), but the remaining task scripts still mix thrown exceptions and `System.exit`/`println` until the rollout completes (QS-4, QS-3, QS-17). | Medium | Low | LOW | Ch8 *Error Handling* concept (ADR-8) — `DtcException` hierarchy implemented + unit-tested; incremental rollout across the remaining scripts. QS-17. |
| R-006 | **publishToConfluence port regression.** Porting the 823-LOC `Asciidoc2ConfluenceTask` to a standalone script (ADR-12) re-implements the most complex task (page tree, attachments, new-editor handling, rate limiting) and risks behavioural regressions in Confluence publishing. | Medium | Medium | MEDIUM | Service-level tests around the new script before the core module is dropped (ADR-12). |
| R-007 | **Diagram-privacy control not implemented.** ADR-9’s `diagramServer` key, local-Kroki default, and per-run external-URL warning (QS-16) do not exist in code; `DiagramToolHints` points users at public `kroki.io` without a warning. Quality Goal \#1 (no implicit cloud processing) is met today only because the default render path happens to be local. | Medium | Medium | MEDIUM | Implement ADR-9 (`diagramServer` switch + QS-16 warning); until then, document the local-default behaviour. Closes T-004. |
| R-005 | **Release-time dependency resolution.** AsciiDoctor is embedded (ADR-6, revised); **177 JARs (~126 MB)** ship in `lib/` (ADR-7). The release process must resolve transitive dependencies and a tampered/vulnerable JAR (T-006) would reach every user (QS-4). | Low | Medium | LOW | Ch8 *Security* concept — Trivy CVE scan of `lib/*.jar` (ADR-11); pinned, reproducible resolution (ADR-7). |
| R-008 | **Incomplete secret redaction in output.** `DtcError.redact()` masks secret-shaped values at script-level error output (ADR-8), and `DtcRestClient` now redacts its own HTTP error output (`Secrets.redact()` — tokens, `Bearer`/`Basic`, URL user-info). Residual: `redact()` is not yet wired into every `println config`/error path across all scripts. A credential could still leak into a public CI / PR build log via an unwired path. | Low | Medium | LOW | Ch8 *Security* concept — `DtcError.redact()` and `DtcRestClient`’s `Secrets.redact()` implemented + unit-tested; remaining work is wiring redaction into the other `println` paths. Advances T-002. |

#### 11.2 Technical Debt

Each item names the specific Chapter 5 building block it burdens.

| Technical Debt | Affected Building Block (Ch5) | Description |
|----|----|----|
| Confluence API dual client | Atlassian Integration scripts (`publishToConfluence.groovy`, `ConfluenceClientV1`/`ConfluenceClientV2`) | Two parallel client implementations (V1 Server, V2 Cloud) must be maintained. Atlassian is deprecating v1 for Cloud. Decision deferred to ADR-TBD-1. |
| No Jira Cloud client | Atlassian Integration scripts (`exportJiraIssues.groovy`, `JiraServerClient`) | Only `JiraServerClient` exists; Jira Cloud is not natively supported. Burdens QS-2. Decision deferred to ADR-TBD-2. |
| Windows-only export features | External Tool Export scripts (`exportEA.groovy`, `exportPPT.groovy`, `exportVisio.groovy`) | EA, PowerPoint, and Visio export remain Windows-only (VBScript COM automation). No fallback on Linux/macOS, burdening cross-platform portability (QS-2). |
| `lib/` footprint (~126 MB) | Wrapper Layer / `lib/` (ADR-7) | Embedding AsciidoctorJ + JRuby (ADR-6, revised) makes `lib/` 177 JARs / ~126 MB — larger than v3’s ~50 MB. Making POI and AsciidoctorJ/JRuby optional or lazily loaded would cut typical-run footprint substantially (QS-6). |
| No v4 Windows wrapper path | Wrapper Layer (`dtcw.ps1`, `dtcw.bat`) | The v4 `GroovyMain` execution path exists only in the Bash `dtcw`; `dtcw.ps1`/`dtcw.bat` carry no v4 path. Windows v4 works only via WSL2 today (see Chapter 1 goal scope). Burdens cross-platform portability (QS-2, Goal \#3). |
| Hand-synchronised Bausteinsicht model and inline PlantUML | Building Block View (Ch5) — Level-1 container view (`05_building_block_view.adoc`, `models/level1-container.jsonc`) | The Level-1 view exists twice: as a Bausteinsicht JSONC model (source of truth) and as inline C4-PlantUML (rendered artifact). Because Bausteinsicht has no PlantUML exporter (ADR-15), the two are kept in sync by hand and can drift. Explicitly accepted as low-cost (one view, changed rarely); retires when a text-based export path is wired (ADR-15). |

#### Resolved v3 Risks

| Former Risk | How v4 Resolves It |
|----|----|
| Incomplete core module migration | Resolved. The `core/` module is dissolved back into scripts (ADR-3 supersedes ADR-2). There is no longer a split between compiled core and script plugins. |
| Dual config file confusion | Clarified. `Config.groovy` is the template. `docToolchainConfig.groovy` is the config. Not a dual-config problem — only appeared that way because docToolchain is installed in its own repo. |
| jBake unmaintained / Apple Silicon | Resolved by ADR-4. Custom Groovy SSG replaces jBake. No OrientDB, no JNI issues. |
| Gradle startup overhead | Resolved by ADR-3. No Gradle at all. Startup under 3 seconds. |
| Heavy dependency footprint (60-80 JARs) | *Not resolved — reversed.* The plan to externalize AsciiDoctor (ADR-6) was dropped; v4 embeds AsciidoctorJ + JRuby, so `lib/` is 177 JARs / ~126 MB — larger than v3. Reclassified as technical debt above, not a resolved risk. |

### M&M Data Migration

The original marks this section “omitted in this example”. It does, however, close with the author’s retrospective notes on the real project, and three of the points made there are risks that actually materialized. They are reproduced here because they say more about migration projects than an empty section would.

**The quality of the source data varied wildly.** The project had to severely restrict the distinction it had originally introduced between *mandatory* and *optional* data fields, because 2–3% of the more than 20 million person records did not contain all the mandatory attributes — mandatory, that is, as the new system needs them.

**Logical or business attributes were heavily obfuscated by extreme storage optimizations, and immensely hard to identify.** Example: *“If this is a case of type 42, then bit 4 of the data record (in EBCDIC format) says whether this is a posting or a reversal.”*

**Some of the logic in the existing programs was more than 30 years old** — and for some of the legacy programs there was nobody left to ask.

### FotoMaX

| ID | Risk | Description | Effects | Countermeasures |
|----|----|----|----|----|
| R1 | Low test coverage in Wizard | The Wizard was implemented over a longer period of time without unit tests, focusing on UI tests instead. As a result, the test coverage is below 10%. | There are occasional errors in the production environment. The effort of manual tests is very high. | Manual tests have been greatly increased and a fixed release process must be run before each release, in which the processes in the wizard are completely tested once. Developers are given time for test automation and refactoring. Test coverage is checked automatically and is not allowed to fall below a certain threshold for modified code. |
| R2 | Porting the wizard to .NET 5 was not possible | In June 2021, an attempt was made to port the wizard to .NET 5. This failed for various reasons. For this reason, the wizard was initially only upgraded to .NET 4.8, which will not be compatible with newer .NET versions in the long run. | As time goes on, the Wizard will use obsolete technology that is no longer supported by Microsoft. | A new migration attempt has been planned for 2022. First the test coverage shall be increased, and unsupported components shall be replaced. |
| R3 | WPF does not allow platform independence | WPF is used as the front-end technology of the Wizard. The entire architecture of the Wizard is geared towards the use of WPF and thus replacement is not easily possible. | WPF mandates the use of Windows. The licensing costs for Windows are high compared to Linux distributions. The WPF add-on libraries used in the software hinder the actual compatibility to newer .NET versions. | The incompatible libraries are replaced. Then the application is migrated to a newer .NET version. Then the need for platform independence is re-evaluated. |
| R4 | No remote access | Sales units cannot be accessed remotely even in the Connected version. Access is restricted to the extent that they can only transfer their data to the portal or receive minor software updates for the wizard. This decision was made deliberately to prevent attacks from the Internet. | Logging is limited to log files only and is therefore no longer up to date. Remote support is not possible and service technicians are always forced to make changes to the system on site. Updates are limited to the Wizard and do not include Windows, which presents a security risk. | An evaluation of alternative procedures has already begun. Based on this, the entire handling of the sales unit and the contractual arrangements with partners could change. It is therefore unlikely that the problem will be resolved in the short term. |
| R5 | Global context for image exchange | All loaded images are kept in a static context class at runtime. | The logic to fill the context and empty it again after the end of a workflow is very complex. In the past, there were cases where customers saw other customers’ images. This has been fixed but it must not happen again under any circumstances! | A restructuring of the image algorithms has top priority in the restructuring of the wizard. |

### Heldenhelfer

| ID | Problem/Risk | Impact | Description |
|----|----|----|----|
| R1 | Integration of Third Party Tools | Increased expenses when integrating the tools. | The Third Party Tools are more or less black boxes which should be integrated in our SSO infrastructure. Maybe some adoption of the tools are necessary or some facades around the tools must be implemented. |
| R2 | UI/UX of Third Party Tools | Different UI/UX behavior of the third party tools. | The adoption of the UI of the Third Party Tool is maybe not possible or very restricted. Sometimes the tools offers theming to customize the UI. |

### HtmlSanityCheck

**Remark:** In our small example we don’t see any *real* risks for architecture and implementation. Therefore the risks shown below are a bit artificial…

#### 11.1 Technical risks

| Risk | Description |
|----|----|
| Bottleneck with access rights on public repositories | Currently only one single developer has access rights to deploy new versions of HtmlSC on public servers like Bintray or Gradle plugin portal. |
| High effort required for new versions of Gradle | Upgrading Gradle from v-3.x to v-4.x required configuration changes in HtmlSC. Such effort might be needed again for future upgrades of the Gradle API. |

#### 11.2 Business or domain risks

| Risk | Description |
|----|----|
| System might become obsolete | In case AsciiDoc or Markdown processors implement HTML checking natively, HtmlSC might become obsolete. |

### MaMa-CRM

- The `Receiver` component suffers from overly complicated source code, created by a number of developers without consent. Since early days, most production bugs resulted from this part of MaMa-CRM.

- The runtime flexibility of import/export configurations and campaign processes might lead to incorrect and *undetected* behavior at runtime, as there are no configuration checks. Mischievous administrators can misconfigure any MaMa-CRM instance at any time.

- Configuration settings are not archived and therefore might get lost (so there might be no fallback to the last working configuration in case of trouble).

- The ‘Common-Metadata-Store’ is an overly trivial and resource-wasting synchronization mechanism and should be replaced with a decent async / event-based system asap.

### NFDI4Earth

The register is empty, but the method is agreed. The online architecture documentation carries the section as a prepared table with no rows yet:

> Risks and technical debts to be added here as they come up.

| Name | Priority (high, medium, low) | Measures to minimize, mitigate, avoid, or reduce |
|----|----|----|
| … | … | … |

with the priorities defined as: **high** risks or debts are critical and can break the whole project; **medium** risks or debts can cause serious extra efforts but can be fixed even if one must go outside of the given resources; and **low** risks or debts are uncertainties that can be handled within the normal project resources.

Two risks are named elsewhere in the documentation, and both are worth pulling out here.

**The triple store is expected to be outgrown.** The decision for Fuseki as the Knowledge Hub’s triple store (section 9, decision 1) carries a footnote in the original: *“We expect this decision to change as Fuseki might not be able to scale as the number of managed triples grows rapidly.”* The decision was taken anyway — a documented, deliberate piece of technical debt with a named trigger.

**Most of the portfolio is operated by other people.** Section 3 puts the availability, functional correctness, completeness and up-to-dateness of every harvested and integrated service explicitly out of scope, and states that NFDI4Earth will not host and maintain external project-based ESS services after their funding ends. For an architecture whose strategy is to link rather than rebuild, that is the standing risk, and the document names it rather than assuming it away.

A third is stated as a drawback rather than a risk: Ansible’s SSH-based, agentless model gets slower as the number of managed machines grows, and large infrastructures need careful organisation of playbooks, roles and inventories to stay manageable.

### status.arc42.org

This chapter was still an empty template in the original documentation. The risks below are the ones the team identified explicitly while deciding on the availability-monitoring architecture (see section 9).

- **Single vantage point.** All probes originate from one GitHub-hosted runner region, so a network problem between that region and a site reads as a site outage. Mitigated by 2-of-3 confirmation; a second vantage can be added later without a schema change.
- **Resolution is 15 minutes, and delays are possible.** Outages shorter than one cycle can be missed entirely. The published copy is careful never to claim more than “checked every ~15 min”.
- **The 60-day GitHub inactivity rule applies to the prober’s dependencies.** If a repository that the workflow relies on goes quiet for two months, GitHub disables its schedule — which would surface as growing staleness on the page rather than as silence, but is a dependency worth watching.
- **Deferred honesty-chain layer.** Of the three layers designed to prevent a silent failure (static-page error panel, `stale` rendering, Slack alerting), only the first two are built; Slack alerting on probe failure itself (as opposed to site-down alerting) is still open.
- **Local badge generation was deprecated** (ADR-0006) in favour of plain numbers, leaving a small amount of now-unused Golang tooling in `/cmd` until it is cleaned up.

### Traffic Pursuit Unit

#### Hardware Risks

Since we did not have any extended experience with most of the hardware components used in our system, there remained some uncertainties regarding the behavior of these components in the automotive environment, especially with regard to the temperature range, torsion and vibrations. In contrast to the hardware components developed by our company, in the case of complex components supplied to us (e.g. CPU board), we would not be able to determine the causes of problems on our own and take remedial action. Instead, we were dependent on reliable cooperation with the suppliers or manufacturers of the components. For this reason, we could not offer a comprehensive warranty, as the risk involved could not be calculated.

##### Robustness of harddisks under harsh conditions

Since at the time of the development of the system solid state disks were not available in the sizes needed to record big amounts of HD video (about 1 TB) and were also quite expensive, the system had to be based on hard disk. Certainly, there were special reinforced hard disks suitable for automotive conditions, but we were not able to test them in advance over several ten thousands of kilometers under the rough riding conditions that may occur in a police car. And in video recording during a pursuit, accompanied by hard manoeuvers of acceleration and braking, the hard disks could suffer extreme strain and torsion while writing videoclips at very high data rates.

#### Software Risks

The complexity of the third-party software used, such as the Linux operating system and the hardware drivers supplied, some of which are only available in binary code, impose a risk that malfunctions in these parts could involve much effort in determining the cause and create a dependency on assistance of external suppliers.

### UBA-SNS (Semantic Network Service)

#### Rails vs. iQvoc

iQvoc is an open source thesaurus framework based on the web standards SKOS and RDF. The technical foundation of iQvoc is the Ruby on Rails framework (https://rubyonrails.org/). The source code of iQvoc and its functional extensions is freely available on the GitHub platform (https://github.com/innoq/iqvoc).

General best practices and principles for developing Ruby on Rails applications were applied when implementing the framework. iQvoc itself, however, is not a classic Ruby on Rails application, but forms an abstraction layer above the application framework for developing thesauri based on SKOS and linked data principles.

Additional functions were implemented abstractly and reusably in the form of Rails engines (https://guides.rubyonrails.org/engines.html) and integrated into the SNS system. This type of development requires familiarization with advanced techniques for developing with the Ruby on Rails application framework.

#### Single-Sign-On (SSO)

Currently there is no central single sign-on system for central user authentication, meaning each subsystem (UMTHES, Chronicle) implements its own user management. Central user management has not been a focus of the project so far, since different specific users have in any case been responsible for maintaining the applications up to now.

#### Bootstrap 4 Style Guide

The visual design of SNS is based on the separately developed German Environment Agency (Umweltbundesamt, UBA) Bootstrap theme. This is now available in a newer version based on the frontend framework Bootstrap v5. SNS still uses an older version of this style guide (Bootstrap 4). Migration to the new version is still pending.

#### Vocabulary risks of the English translation

*This section was added by examples.arc42.org and is not part of the original documentation. The German original remains the authoritative text; these are the places where its vocabulary does not map one-to-one onto English, so a reader comparing sections should not mistake a change of word for a change of meaning.*

- **One German word, two English ones.** German *Begriff* covers both the SKOS `Concept` — the abstract unit of the thesaurus — and the everyday “term”. The translation says *concept* wherever the data model is meant, as SKOS’s own English does, but *term* survives in the service name **SimilarTerms** and its glossary entry (“similar terms for a search term”). Where *term* and *concept* appear side by side in English, the German had one word: SimilarTerms returns concepts, not label strings.
- ***Benennung* is rendered three ways.** *Designation* in the solution strategy (section 4), *label* in the runtime view (section 6, following SKOS-XL), *term* in the glossary’s UMTHES entry. SKOS English is *label*; all three name the same thing.
- ***Descriptor* appears mostly in numbers.** The figures “~12,000 descriptors · ~40,000 non-descriptors” use ISO-25964 thesaurus vocabulary that the running text rarely uses — section 4 calls the same 12,000 entries “concepts (keywords)”. The bridge is a single sentence in section 6: `prefLabel` corresponds to the descriptor, `altLabel` to the non-descriptor.
- ***Keyword* is overloaded.** *Verschlagwortung* is consistently translated as *keyword assignment*, but *keyword* also glosses descriptors (section 5) and concepts (section 4) — three referents for one English word where the German kept *Schlagwort*, *Deskriptor* and *Verschlagwortung* apart. AutoClassify’s name adds a fourth tension, promising classification while performing keyword assignment; that one is inherited from the original.
- **The worked examples stay German.** Concept labels in the runtime examples (Seeschifffahrt, Wattenmeer, Baumkrone …) are live UMTHES content and were deliberately not translated: their URLs resolve to the real, German-first thesaurus at sns.uba.de.

### WirSchiffenDas

| Debt / risk | Justification in the PoC | Countermeasure |
|----|----|----|
| **TS-1** Shared library with domain code (cluster, equipment, DTOs, messages); one Dockerfile for all services \[Shared Libraries, IV.B.2\] | Contract shared at build time, not at runtime; one team, one release cycle | Contracts in a schema registry; separate `package.json` per service |
| **TS-2** UI calls coordinator and config service directly \[No API Gateway, IV.B.3\] | Two endpoints in the PoC; a gateway would be a pure proxy | API gateway / BFF, as modelled in the target architecture |
| **TS-3** Logging only to stdout, no central logging, no monitoring \[Local Logging, Insufficient Monitoring, IV.B.4\] | Outside the PoC scope | Loki/Grafana or ELK; correlation ID = `runId` is available |
| **TS-4** Run projection in memory (`ReplaySubject`), EMS fan-in in `Map` \[Horizontal Scalability, IV.A.4\] | State is run-local and short-lived (ADR-007) | Projection in Redis; persist EMS state; partitioning by `runId` |
| **TS-5** Caller publishes `failed` for an unreachable target service \[Status Ownership, own observation\] | Run must become terminal; the target cannot publish anything (ADR-005) | Separate status `unreachable` instead of `failed` |
| **TS-6** Algorithms do not read the configuration; result always `ok` \[ADR-004\] | Simulation of the flows, not of the business logic | One cluster reads the config and returns `failed` for a combination |
| **TS-7** No API versioning, no CI/CD pipeline \[No API Versioning, No CI/CD, IV.B.3\] | PoC, one consumer | `/v1/` prefix; GitLab CI with build/test/push per service |
| **TS-8** `TypeORM synchronize: true` \[ – \] | PoC | Migrations |
| **TS-9** Read model completes a run only after all expected predecessors have reported; a timeout for missing reports is lacking \[ – \] | Call errors are reported by the breaker as `failed`; a silently missing report keeps the run open | Timeout per run in the projection, then `failed` |
| **TS-10** Kafka contracts only as TypeScript types (`TopicContracts`), no AsyncAPI document; no consumer-driven contract tests \[ – \] | Producers and consumers in the same monorepo, the compiler checks both sides | AsyncAPI for the three topics; Pact tests for REST and Kafka |
| **R-1** Kafka at-least-once: duplicate status messages possible \[ – \] | EMS idempotent via `version`, coordinator via `overallEmitted` | Message key = `runId`, deduplication in the consumer |
| **R-2** Kafka as single point of failure: services do not start without Kafka; on failure status and results are lost \[ – \] | deliberate PoC limitation | Replication; outbox pattern; timeout for hanging runs |

#### Retrospective

A central API alone does not turn an architecture into orchestration; what matters is whether it knows the flow and the recovery – and the coordinator deliberately does not (ADR-001). Circuit breakers protect automatic calls but do not perform a retry: repetition remains a business decision (ADR-003, ADR-005). What would be done differently is the handling of the contracts – schema registry instead of a shared library (TS-1).

#### References

\[1\] T. Schirgi, E. Brenner, “Quality Assurance for Microservice Architectures”, 2021.
