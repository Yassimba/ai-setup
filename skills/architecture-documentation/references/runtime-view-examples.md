# 6. Runtime View: real examples

> Source: the arc42 documentation (docs.arc42.org, section 6 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

Section 6 of 12 real systems, as their teams wrote it. They are whole sections, not model answers. The diagrams are part of the examples, so open them.

### biking2

User interaction with *biking2*, and its error handling, are pretty basic and simple.

Two use cases stand out as worth an actual runtime view:

#### Creating new tracks

![Creating new tracks](images/runtime-view/biking-6_1-creating-new-tracks.png)

#### Fetching biking pictures from Daily Fratze

![Fetching biking pictures from Daily Fratze](images/runtime-view/biking-6_2-fetching-biking-pictures-from-dailyfratze.png)

### docToolchain v4

The v4 runtime is significantly simpler than v3: no Gradle daemon, no build graph, no dependency resolution. Tasks are individual script invocations.

#### Scenario 1: Generate HTML Documentation

![Sequence diagram: dtcw invokes generateHTML.groovy, which renders AsciiDoc via AsciiDoctor](images/runtime-view/doctoolchain-v4-runtime-generatehtml-v4.png)

**Key differences from v3**: No Gradle overhead and no Gradle daemon. AsciiDoctor runs *embedded* as AsciidoctorJ in the same JVM (ADR-6, revised — the external-CLI option was evaluated but not adopted), so JRuby still initialises in-process on the first render. The Groovy script invokes AsciidoctorJ directly for all `inputFiles`. Startup is JVM cold start plus JRuby/AsciidoctorJ initialisation (~1-2s combined).

#### Scenario 2: Publish to Confluence

![Sequence diagram: publishToConfluence.groovy checks page hashes and creates or updates Confluence pages via the REST API](images/runtime-view/doctoolchain-v4-runtime-confluence-v4.png)

**Key difference from v3**: The user runs `generateHTML` and `publishToConfluence` as separate, explicit commands. There are no implicit task dependencies — each script is self-contained. This matches real-world usage: users rarely chain tasks automatically.

#### Scenario 3: LLM Modifies Documentation via daCLI

![Sequence diagram: an LLM agent navigates, searches and updates documentation sections through the daCLI MCP server](images/runtime-view/doctoolchain-v4-runtime-llm-v4.png)

**This is a new v4 scenario.** The LLM navigates a 50-page documentation project using ~10k tokens instead of the ~100k tokens needed to read all files. daCLI maintains an in-memory index for O(1) lookups. Optimistic locking (hash comparison) prevents concurrent modification conflicts.

#### Scenario 4: Generate Microsite

![Sequence diagram: generateSite.groovy builds an in-memory content model, converts AsciiDoc pages and applies Groovy SimpleTemplate templates](images/runtime-view/doctoolchain-v4-runtime-site-v4.png)

**Key difference from v3**: No jBake library, no OrientDB content database. The site generator is a Groovy script that reads files, builds an in-memory model, applies Groovy SimpleTemplate templates, and writes static HTML. Runs on all platforms including Apple Silicon (QS-10).

#### Scenario 5: Error and Recovery — Publish Fails with HTTP 401 / Locked File

This scenario exercises the error-handling path, not the happy path. It shows how the `DtcException` hierarchy (ADR-8, Chapter 8.5 Error Handling) turns a failure into an actionable message and a differentiated exit code (QS-17).

![Sequence diagram: a locked output file or an HTTP 401 raises a DtcException, and dtcw prints only the guidance message with a differentiated exit code](images/runtime-view/doctoolchain-v4-runtime-error-recovery-v4.png)

**Recovery behaviour**: A locked output file raises a `DtcException` (exit code 1); an HTTP 401 raises a `DtcApiException` (exit code 3). In both cases the top-level handler prints only the guidance message — what the user must do (close the file, fix the credentials) — and suppresses the stack trace. CI/CD distinguishes a config/credential problem (exit 3) from a user-fixable local issue (exit 1) without parsing logs. This realises quality goal \#4 (Actionable error guidance, QS-17) and the Chapter 8.5 Error Handling concept; the exception hierarchy and exit-code table are defined in ADR-8.

### M&M Data Migration

#### 6.1 Course of the Migration

In the first phase, the individual readers inside the VSAM Reader read all the delivered files (“tapes”) and fill the migration database.

![Runtime view, first phase: reading the tapes into the migration database](images/runtime-view/fin-mig-06-runtime-load-phase.png)

After that, the Segmentizer divides the data into segments that can be processed in parallel.

The Rule Processor has a Packager — encapsulated in the figure by the `getPackage` call — select from the migration database all the data needed to migrate one person or one account, and then executes the business rules on that data package.

The Target System Adapter writes the migrated data into the new database.

![Runtime view, second and third phase: segmenting, then migrating in parallel](images/runtime-view/fin-mig-06-runtime-migrate-phase.png)

### FotoMaX

#### Application frame: Steps of the module initialization

Below is the sequence that is run through during program startup for each module to initialize itself and its managed components.

![Sequence: the bootstrapper calls RegisterTypes on the module, which registers each type with the container; then Initialize, where the module resolves each initializable component from the container and initializes it](images/runtime-view/fotomax-module-initialization.png)

Not every type has to be initialized by the module itself. This is only necessary for module components which actually require a special initialization. If possible, components should be initialized asynchronously here, so that they do not delay the start.

#### Order Management: Initialization

Like any other module, the Order Management is initialized during the program start. Depending on whether the Wizard is operated in standalone or connected mode, a different procedure for the order process has to be chosen. The following image shows the processes that have to be executed during the initialization of the workflow module to load the correct components.

![Activity: load the workflow configuration, register the UI, read the working mode; standalone registers the local processor, initializes image printing and sets the local receipt template, connected registers the remote processor and sets the remote receipt template; both end by initializing the receipt printer](images/runtime-view/fotomax-activity-initialization-order-management.png)

Note: The same document printer is always installed in the sales unit, therefore it can be decided via the selection of a template whether a remote order or a local order is to be issued.

### Heldenhelfer

#### Create Club Workflow

After a club was created the following workflow happens to configure the digital office and the club forum:

![Create Club for digital office runtime view](images/runtime-view/heldenhelfer-runtime_view_club_creation_new.svg)

A *HELD Member* creates a new club via the *Hero Portal Web UI*. If the save button is clicked, then a backend call via REST API to the *Hero Portal Backend* is done. The backend saves the club in the database, sends a club created event to kafka and returns a positive response to the Web UI.

After the club created event appears on the kafka message bus, the *Digital Office Sidecar Backend* starts the configuration process. Folders, groups and shares are configured to nextcloud directly. The assignment of the users to the groups works via client roles in keycloak. If a user has a client role with the same name as a nextcloud group, than the user is directly member of this group.

In parallel to the *Digital Office* configuration, the *Club Forum* configuration is done. The *Club Forum Sidecar Backend* receives the club created event and configures discourse directly.

### HtmlSanityCheck

_arc42 on this example: A simple diagram with a brief textual explanation._

#### II.6.1 Execute all checks

A typical scenario within HtmlSC is the execution of *all* available checking algorithms on a set of HTML pages.

![](images/runtime-view/htmlsc-6-main-loop.png)

**Explanation:**

1.  User or build calls `htmlSanityCheck` build target.
2.  Gradle (from within build) calls `sanityCheckHtml`
3.  HSC configures input files and output directory
4.  HSC creates an `AllChecksRunner` instance
5.  gets all configured files into `allFiles`
6.  (planned) get all available Checker classes based upon annotation
7.  perform the checks, collecting the results

#### II.6.2 Report checking results

![Sequence diagram: Report results](images/runtime-view/htmlsc-6_2_1-report-results.png)

Reporting is done in the natural hierarchy of results.

1.  per “run” (`PerRunResults`): date/time of this run, files checked, some configuration info, summary of results
2.  per “page” (`SinglePageResults`):
3.  create page result header with summary of page name and results
4.  for each check performed on this page create a section with `SingleCheckResults`
5.  per “single check on this page” report the results for this particular check

### MaMa-CRM

#### 6.1 Import File

One of the major use cases is *Import File*, which can be from both mandator and partner. Such files contain always contain `Client` related data in configurable formats (CSV, fix-formats or XML).

We split the explanation of *import file* into two phases:

1.  Import Raw File Generic (from an external source)
2.  Validate the imported data and update the internal `Client` database

##### 6.1.1 Import Raw Generic

At first we explain the *generic* import, where no campaign-specific activities are executed. This concerns `configureReceiveChannel` and especially the `instantiateFilterChain()` activities.

![(First part of data import:) Import Raw File](images/runtime-view/mama-9-getRawFile.png)

1.  tryImport: `ProcessControl` starts the import. The `activity` is a uniqe ID identifying the mandator, the campaign and the activity.
2.  `importConfiguration` gets all required configuration information
3.  `configureReceiveChannel` prepares everything needed to get data from an external source. For example, URL, filenames and authentication credentials for an external ftp server need to be configured here.
4.  `archive` sends the file to the (configured) archive system, usually an optical write-once non-erasable backup archive.
5.  `setup` initializes the required filters, e.g. unzip or decrypt.
6.  `filter` executes all the filters

The steps 5+6 are a dynamically configured pipes-and-filter dataflow subsystem.

##### 6.1.2 Validate File

**Prerequisite:** Data has been imported from external source, has been successfully filtered (i.e. decrypted and decompressed).

The diagram below contains error handling. In *good cases* there will be no errors. Calls to `ImportErrorHandler` are only executed if errors occur!

![(Second part of data import:) Validate imported data](images/runtime-view/mama-9-validateRawData.png)

### NFDI4Earth

Not written yet. The PDF omits the section entirely; the consortium’s online architecture documentation keeps it as a placeholder with a single line:

> This section will be updated at a later stage.

What interaction there is, is described statically instead: which service harvests from which and over which API, in section 5; the five interaction types NFDI4Earth uses with data sources, in section 4; and the weekly harvesting schedule, in section 7.

### status.arc42.org

This chapter was still an empty template in the original documentation; the scenarios below are assembled from the sequence and activity diagrams and the architecture decisions that describe them.

#### Serving the statistics table

![Fetching the stats table, with a CORS preflight](images/runtime-view/status-06-api-call-with-cors.png)

1.  A client opens `https://status.arc42.org`, which loads the static Jekyll site.
2.  The page’s `htmx` JavaScript replaces the (empty) table placeholder with a request for live data.
3.  `htmx` issues a CORS preflight (`OPTIONS /statsTable`) against the api gateway, which is on a different origin — the Fly.io app, not GitHub Pages.
4.  The gateway sets CORS headers and returns `200 OK`.
5.  `htmx` issues the real request, `GET /statsTable`.
6.  The gateway sets CORS headers again, performs the actual processing, and returns `200 OK` with the data.
7.  `htmx` swaps the returned HTML table into the page; the client sees the result.

#### Concurrent collection of statistics

Each request for site statistics fans out into a set of concurrent API calls, one goroutine per external call, coordinated with a `sync.WaitGroup` and no mutex:

1.  `domain` iterates over all monitored sites.
2.  For each site, two branches run in parallel:
    - `siteStats.GetSiteStatistics` fans out further into three parallel calls to Plausible.io — one each for the 7-day, 30-day and 12-month windows.
    - `repoStats.GetRepoStatistics` calls the GitHub GraphQL API once for the same site.
3.  `domain` aggregates the results per site once all branches for that site return.

Doing this sequentially for the 7+ monitored sites — three Plausible calls and one GitHub call each — took roughly four seconds on average; running the calls concurrently was the direct fix.

#### System startup

1.  The process initialises its logger, database connection, and cache.
2.  It loads site statistics once, caching them with a 10-minute expiry.
3.  It loads repository statistics once, caching them with a 1-minute expiry.
4.  The API server starts and detaches to keep serving requests, waiting for incoming HTTP requests.
5.  On an external event (such as a probe run) it performs the corresponding processing before returning to waiting.

Startup time itself is written to a `system_startup` table, which is how the operator can tell, after the fact, when Fly.io suspended and restarted the machine.

#### Availability probe run

Triggered externally every 15 minutes by `cron-job.org`:

1.  `cron-job.org` calls `POST /api/probe` with a bearer token.
2.  The call itself wakes and warms the Fly.io machine — a side effect that eliminates cold starts for the next human visitor.
3.  `internal/probe` requests each monitored site with a 10-second timeout and checks status code, latency, and expected content.
4.  A failing check is retried; a site is only marked `down` after 2 of 3 attempts, five seconds apart, fail.
5.  Results are written to Turso: a `status_snapshot` row only on a state change, an upsert into the day’s `status_bucket`, and always one `probe_run` heartbeat row.
6.  If a site is `down`, a Slack notification is sent.
7.  The process returns `200 OK` and exits — the prober is a batch job, not a long-running service.

### Traffic Pursuit Unit

#### 6.1 Processing and Propagation of Measuring Data

The following four diagrams show four different UML diagrams for the same scenario (i.e. the processing and propagation of all measuring data: speedometer pulses, …).

The key steps in this scenario are the following:

1.  TPU receives continuous signals from the speedometer.
2.  Every 40 ms (i.e. 25 times per second) the system measures the distance travelled and updates the bottom line on the screen via the legal inserter.
3.  Every second the complete pursuit data are calculated and displayed on the bottom and top area of the screen via legal inserter and user inserter.

The following sequence diagram shows this process: the repeated measurement of speedometer pulses every 40 ms (in the top part of the diagram) and the complete update every second (in the lower part of the diagram).

![Fig. 6.1: Sequence Diagram](images/runtime-view/tpu-06_1-sequence-diagram.jpg)

The communication diagram is used in the style of a data flow diagram, showing the original input (speedometer pulses) on the lower left corner and all the calculated intermediate results on their way to the two inserters.

The continuous measurement of the speedometer pulses is marked as step 1 (in black), the propagation of the distance per frame to the legal inserter is shown with red numbers. The final calculation every second is shown with green numbers.

![Fig. 6.2: Communication Diagram](images/runtime-view/tpu-06_2-communication-diagram.jpg)

The following activity diagram shows the scenario — ignoring concurrency. It shows the data flows between activities in the building blocks. The names of the building blocks are denoted below the activity names in curly braces.

![Fig. 6.3: Activity Diagram](images/runtime-view/tpu-06_3-activity-diagram.jpg)

This extended activity diagram includes the concurrency by showing asynchronously communicating activity diagrams (using the “send-signal-action” and “accept-event-action” symbols of the UML). The diagram is overlaid with swim lanes of the level-1 building blocks.

![Fig. 6.4: Extended Activity Diagram](images/runtime-view/tpu-06_4-extended-activity-diagram.jpg)

### UBA-SNS (Semantic Network Service)

To help understand the following scenarios, here is a brief explanation of the terminology used in SKOS (Simple Knowledge Organization System) and therefore in iQvoc:

- **Concept**: central element of SKOS. Concepts represent the idea behind a term.
- **Label**: assigned to the concept established in step 1. There are two types of labels: `prefLabel` (preferred label) and `altLabel` (alternative label). `prefLabel` serves as the preferred designation of a concept, `altLabel` as additional alternative designation(s). Put simply, `prefLabel` corresponds to the descriptor and `altLabel` to the non-descriptor from thesauri.

#### Similar Terms

##### Preconditions

- No precondition (e.g. login) is necessary.

##### Process

Process of SimilarTerms using the example input “baum”

1.  Search in the current language for all labels (whether pref or alt) that contain the spelling “baum”:
    - Search input: `terms = "baum"`, `lang = de`

```
labels = [
   Baum (https://sns.uba.de/umthes/de/labels/TH_00003834.html)
]
```

2.  Collect the connected concepts from the previous label search:

```
concepts = [
   Baum (https://sns.uba.de/umthes/de/concepts/_00003834.html)
]
```

3.  Create a preliminary result set with the labels of the found concept, including weighting:
    - Weighting factors:
      - `'Labeling::SKOSXL::PrefLabel'` =\> 5
      - `'Labeling::SKOSXL::AltLabel'` =\> 2
      - `'Labeling::SKOSXL::HiddenLabel'` =\> 1
    - The intermediate result is expanded over the course of the process

```
Zwischenergebnis = {
  "Baumphysiologie" = [2, https://sns.uba.de/umthes/de/concepts/_00003834.html]
  "Baumwachstum" = [2, https://sns.uba.de/umthes/de/concepts/_00003834.html]
  "Pionierbaumart" = [2, https://sns.uba.de/umthes/de/concepts/_00003834.html]
  "Baumkrankheit" = [2, https://sns.uba.de/umthes/de/concepts/_00003834.html]
  "Baumplantage" = [2, https://sns.uba.de/umthes/de/concepts/_00003834.html]
  "Nährstoffversorgung von Bäumen" = [2, https://sns.uba.de/umthes/de/concepts/_00003834.html]
  "Baumpflanzung" = [2, https://sns.uba.de/umthes/de/concepts/_00003834.html]
  "Baum" = [5, https://sns.uba.de/umthes/de/concepts/_00003834.html]
}
```

4.  Narrower/Related analysis (`find_related_and_narrower_concepts`):
    - Collect narrower and related concepts for the concept “Baum” in a new data structure
    - Process:
      - add narrower terms
      - add related terms
      - add compound-in compositions (only if a. and b. produce no results)

```
related/narrower = [
    Baumstamm (https://sns.uba.de/umthes/de/concepts/_00003860.html)
    Waldbaum (https://sns.uba.de/umthes/de/concepts/_00027032.html)
    Baumform (https://sns.uba.de/umthes/de/concepts/_00030245.html)
    Obstbaum (https://sns.uba.de/umthes/de/concepts/_00030595.html)
    Speierling (https://sns.uba.de/umthes/de/concepts/_00603839.html)
    Kakaobaum (https://sns.uba.de/umthes/de/concepts/_00604135.html)
    Nussbaum (https://sns.uba.de/umthes/de/concepts/_00649690.html)
    Biotopbaum (https://sns.uba.de/umthes/de/concepts/_00655034.html)
    Kautschukbaum (https://sns.uba.de/umthes/de/concepts/_00666651.html)
    Stadtbaum (https://sns.uba.de/umthes/de/concepts/_00023103.html)
    Straßenbaum (https://sns.uba.de/umthes/de/concepts/_00023670.html)
    Laubbaum (https://sns.uba.de/umthes/de/concepts/_00015861.html)
    Nadelbaum (https://sns.uba.de/umthes/de/concepts/_00017738.html)
    Baumart (https://sns.uba.de/umthes/de/concepts/_00003837.html)
    Baumkrone (https://sns.uba.de/umthes/de/concepts/_00003849.html) <-- bis hier Spezifischere Begriffe/Narrower
    Baumfällung (https://sns.uba.de/umthes/de/concepts/_00003846.html) <-- ab hier neu Verwandte Begriffe
    Baumschutz (https://sns.uba.de/umthes/de/concepts/_00003855.html)
    Baumwurzel (https://sns.uba.de/umthes/de/concepts/_00003867.html)
    Dendrometrie (https://sns.uba.de/umthes/de/concepts/_00006549.html)
    Baumgrenze (https://sns.uba.de/umthes/de/concepts/_00030248.html)
    Dendrologie (https://sns.uba.de/umthes/de/concepts/_00030298.html)
    Windbruch (https://sns.uba.de/umthes/de/concepts/_00051506.html)
    Palmen (https://sns.uba.de/umthes/de/concepts/_00608682.html)
    Baumschule (https://sns.uba.de/umthes/de/concepts/_00003854.html)
    Baum des Jahres (https://sns.uba.de/umthes/de/concepts/_00045805.html)
    Baumschaden (https://sns.uba.de/umthes/de/concepts/_00003852.html)
    Baumrinde (https://sns.uba.de/umthes/de/concepts/_00003851.html)
    Holz (https://sns.uba.de/umthes/de/concepts/_00028848.html)
]
```

5.  Add terms from step 4 to the intermediate results:
    - Weighting = 1
    - Weighting increases by 1 each time a concept is present with two different labels

```
Zwischenergebnis = {
  "Baumphysiologie" = [2, 'https://sns.uba.de/umthes/de/concepts/_00003834']
  "Baumwachstum" = [2, 'https://sns.uba.de/umthes/de/concepts/_00003834']
  "Pionierbaumart" = [2, 'https://sns.uba.de/umthes/de/concepts/_00003834']
  "Baumkrankheit" = [2, 'https://sns.uba.de/umthes/de/concepts/_00003834']
  "Baumplantage" = [2, 'https://sns.uba.de/umthes/de/concepts/_00003834']
  "Nährstoffversorgung von Bäumen" = [2, 'https://sns.uba.de/umthes/de/concepts/_00003834']
  "Baumpflanzung" = [2, 'https://sns.uba.de/umthes/de/concepts/_00003834']
  "Baum" = [5, 'https://sns.uba.de/umthes/de/concepts/_00003834']
  "Baumstamm" = [1, 'https://sns.uba.de/umthes/de/concepts/_00003860'] <-- ab hier neue Narrower/Related
  "Waldbaum" = [1, 'https://sns.uba.de/umthes/de/concepts/_00027032']
  "Baumform" = [1, 'https://sns.uba.de/umthes/de/concepts/_00030245']
  "Obstbaum" = [1, 'https://sns.uba.de/umthes/de/concepts/_00030595']
  "Speierling" = [1, 'https://sns.uba.de/umthes/de/concepts/_00603839']
  "Kakaobaum" = [1, 'https://sns.uba.de/umthes/de/concepts/_00604135']
  "Nussbaum" = [1, 'https://sns.uba.de/umthes/de/concepts/_00649690']
  "Biotopbaum" = [1, 'https://sns.uba.de/umthes/de/concepts/_00655034']
  "Kautschukbaum" = [1, 'https://sns.uba.de/umthes/de/concepts/_00666651']
  "Baumfällung" = [1, 'https://sns.uba.de/umthes/de/concepts/_00003846']
  "Baumschutz" = [1, 'https://sns.uba.de/umthes/de/concepts/_00003855']
  "Baumwurzel" = [1, 'https://sns.uba.de/umthes/de/concepts/_00003867']
  "Dendrometrie" = [1, 'https://sns.uba.de/umthes/de/concepts/_00006549']
  "Baumgrenze" = [1, 'https://sns.uba.de/umthes/de/concepts/_00030248']
  "Dendrologie" = [1, 'https://sns.uba.de/umthes/de/concepts/_00030298']
  "Windbruch" = [1, 'https://sns.uba.de/umthes/de/concepts/_00051506']
  "Palmen" = [1, 'https://sns.uba.de/umthes/de/concepts/_00608682']
  "Baumschule" = [1, 'https://sns.uba.de/umthes/de/concepts/_00003854']
  "Stadtbaum" = [1, 'https://sns.uba.de/umthes/de/concepts/_00023103']
  "Straßenbaum" = [1, 'https://sns.uba.de/umthes/de/concepts/_00023670']
  "Baum des Jahres" = [1, 'https://sns.uba.de/umthes/de/concepts/_00045805']
  "Laubbaum" = [1, 'https://sns.uba.de/umthes/de/concepts/_00015861']
  "Nadelbaum" = [1, 'https://sns.uba.de/umthes/de/concepts/_00017738']
  "Baumart" = [1, 'https://sns.uba.de/umthes/de/concepts/_00003837']
  "Baumschaden" = [1, 'https://sns.uba.de/umthes/de/concepts/_00003852']
  "Baumkrone" = [1, 'https://sns.uba.de/umthes/de/concepts/_00003849']
  "Baumrinde" = [1, 'https://sns.uba.de/umthes/de/concepts/_00003851']
  "Holz" = [1, 'https://sns.uba.de/umthes/de/concepts/_00028848']
}
```

6.  Sort the intermediate results by weighting and output the result. This results in a result set of 36 similar terms.

#### Automatic Keyword Assignment with AutoClassify (Plain Text)

##### Preconditions

- No precondition (e.g. login) is necessary.

##### Process

The AutoClassify process is divided into five main phases:

1.  **Document preparation**: input validation, text combination and normalization
2.  **Linguistic analysis**: tokenization, phrase recognition, and language-specific processing
3.  **Thesaurus matching**: hash-based search and database queries
4.  **Advanced term processing**: homograph resolution and compound form recognition
5.  **Concept assignment and weighting**: label-to-concept mapping and ranking

##### Technical Processing Flow

As an example, the title of the article “Schwammstadt: Der Städtebau der Zukunft - Grün in die Stadt” is used.

1.  The user’s keyword assignment request is forwarded/dispatched by the reverse proxy to the SNS subsystem UMTHES into the Plain Controller.
2.  Instantiation of a new `Document::Plain` with the `title` and `content` of the keyword assignment request.
3.  Keyword assignment is started by calling the `classify!` method:
    - previous keyword assignment results for the document are removed (`classifications.destroy_all`)
    - the `concepts` method starts the analysis, calls `determine_concepts`, which in turn starts `determine_labels`
    - the text to be keyword-assigned is split into sentences by `DocumentParser::German` (`PragmaticSegmenter`)
    - German language normalization by `DocumentParser::German.normalize_sentence`:
      - removal of stop words: `['oder']`
      - elimination of irrelevant abbreviations: `['ca.', 'etc.', 'usw.', 'bzw.', 'vgl.', 'evtl.', 'P.S.', 'z. B.', 'd. h.', 's. o.', 'u.a.', 'z. T.', 'z. Zt.', 'i. A.', 'i. V.', 'i. d. R.', 'Min.', 'min.', 'Mio.', 'Mrd.', 'Nr.', 'Dr.', 'Prof.', 'Fa.', 'ff.']`
    - tokenization by `DocumentParser::Base` along delimiters `[' ', "\t", ',', ':', ';', '"', "'", '(', ')']`
    - token normalization by `TokenNormalizer.do_it` (German special characters are preserved)
    - instantiation of a new `WordMatcher` instance with the sentence array
    - the `WordMatcher` is used to find labels (`def labels` in `WordMatcher`). For this, the previously formed individual sentences are iterated over:
      - `phrase_recognition_variants`: to find multi-word terms, phrase variants of increasing size are formed (e.g. “schwammstadt der”, “der städtebau”, “städtebau der”, “der zukunft”, “schwammstadt der städtebau”, “der städtebau der zukunft”)
      - `add_non_dotted_variants`: for special handling of phrases with periods, additional variants without a period are added (e.g. “CO₂-Äquiv.” → “CO₂-Äquiv.” and “CO₂-Äquiv”)
      - `find_existing_inflectionals`: the previously collected phrases are used to find and return variants in the database (e.g. “schwammstadt”, “stadt”, “städtebau” are found as existing inflectional forms)
      - `remove_duplicate_word_partials`: ensures that more specific variants of phrases are preferred over more general ones (e.g. `["monetäre bewertung von umweltschäden", "monetäre bewertung"]` =\> `["monetäre bewertung von umweltschäden"]`)
      - `label_index`: the hashes (for a more efficient search) of the cleaned variants are used to find labels for the inflectional forms:
        - “schwammstadt” → Hash `ae9fc10c8688d3889701b94d504fd56a` → Label-ID 107562
        - “städtebau” → Hash `cfbe280de98e35e5e7a6601f21aba0c4` → Label-ID 171360
        - “stadt” → Hash `37b9e141bf7fa3a8f592e2f56fb5de18` → Label-ID 194652
      - `homographs(label_seqs)`: combines label IDs into homographs/qualifiers (e.g. label ID 95326 “Berlin \[Stadt\]” has both homograph 132357 “Berlin” and qualifier 194652 “Stadt”, both of which occur in the text. This replaces the ambiguous label “Berlin” with “Berlin\[Stadt\]”)
      - `compound_forms(label_seqs)`: combines label IDs into compound labels, if the option is enabled
      - `remove_autoclassify_disabled_label_seq(label_seqs)`: removes labels for which AutoClassify was explicitly disabled
      - the labels found per sentence are collected and returned for the entire document
    - the label result set is iterated over in `determine_concepts`:
      - labels of unpublished concepts are filtered out (`!concept.published?`)
      - labels of expired concepts are filtered out (`concept.expired?`)
      - labels of disabled concepts are filtered out (`!concept.auto_classify?`), only if `exclude_disabled_concepts` is enabled
      - labels of collections are explicitly excluded (`.where.not(labelings: { owner_type: Iqvoc::Collection.base_class_name })`)
      - remaining labels are used to find concepts in the text corpus, with weighting by designation type:
        - `'Labeling::Skosxl::PrefLabel'` =\> 1.0
        - `'Labeling::Skosxl::AltLabel'` =\> 0.8
        - `'Labeling::Skosxl::HiddenLabel'` =\> 0.3
      - **Title bonus**: concepts from the document title receive fivefold weighting (`determine_title_concepts`)
      - **Relationship analysis**: relationships of the found concepts are used to refine the weighting, with configurable factors:
        - Broader relation: 1.5x
        - Narrower relation: 2.0x
        - Related relation: 1.3x
      - `Classification` objects are created and sorted by weighting
      - `create_classification_trace` stores the complete processing trace as JSON (e.g. `@trace` for the “Schwammstadt” title):
        - `token_index`: `{"schwammstadt der städtebau...": ["-", "in", "die", "der", "grün", "stadt", "zukunft", "städtebau", "schwammstadt"]}`
        - `label_index`: `{"schwammstadt der städtebau...": [194652, 171360, 107562]}`
        - `homograph_index`: `{"schwammstadt der städtebau...": []}`
        - `result_index`: `{"schwammstadt der städtebau...": [194652, 171360, 107562]}`
4.  Concepts found in the text corpus are returned to the requesting user via the Plain Controller of UMTHES through the reverse proxy.

##### Illustration

![AutoClassify process](images/runtime-view/uba-sns-runtime_autoclassify.jpg)
### WirSchiffenDas

#### Regular Analysis Run

The happy path from the start via the anchor Fluids and the parallel execution of Drivetrain and Mechanical to the fan-in in EMS and the `overall` event takes about 25 s.

![Sequence diagram happy path: coordinator starts the anchor Fluids, Fluids starts Drivetrain and Mechanical in parallel, EMS performs the fan-in](images/runtime-view/wirschiffendas-sequence-happy-path.png)

#### EMS Fan-in

EMS accepts at `/analyze` only `source = drivetrain` or `source = mechanical` in any order, because a set stores the ready upstreams per `runId`. In addition, EMS consumes `analysis-status`: a `ready` adds to the same set, a `failed` invalidates the attempt, removes the upstream and publishes `failed` for EMS. Execution starts only when the fan-in is complete; multiple reports do not lead to parallel runs because of `Set`, `running` and `completed`.

#### Retry

Read-side invalidation in the coordinator (`RETRY_PROJECTION_SCOPE`):

| Retry of   | Reset projection                    |
|------------|-------------------------------------|
| Fluids     | Fluids, Drivetrain, Mechanical, EMS |
| Drivetrain | Drivetrain, EMS                     |
| Mechanical | Mechanical, EMS                     |
| EMS        | EMS                                 |

#### Unreachable Service and Circuit Breaker

| Call | Circuit breaker | Fallback in code |
|----|----|----|
| Coordinator → Config service | `coordinator->config` | no fallback, but an `errorFilter`: 404 as “Config not found”, otherwise “Config service unavailable”. |
| Coordinator → Fluids | `coordinator->fluids` | `failFluidsChain` publishes `failed` for Fluids, Drivetrain and Mechanical; EMS follows with its own `failed`. |
| Fluids → Drivetrain | `fluids->drivetrain` | `failed` for Drivetrain. |
| Fluids → Mechanical | `fluids->mechanical` | `failed` for Mechanical. |
| Drivetrain → EMS | `drivetrain->ems` | `failed` for EMS. |
| Mechanical → EMS | `mechanical->ems` | `failed` for EMS. |

The circuit breaker does not repeat the business run: it bounds the REST call and translates unreachability into a technical cluster status. The explicit retry remains separate from it.

![Failure: circuit breaker fluids→drivetrain opens, EMS invalidates](images/runtime-view/wirschiffendas-sequence-failure.png)

![Recovery and targeted retry](images/runtime-view/wirschiffendas-sequence-retry.png)
