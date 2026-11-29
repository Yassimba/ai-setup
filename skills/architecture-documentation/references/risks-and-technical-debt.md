# 11. Risks and Technical Debt

> Source: the arc42 documentation (docs.arc42.org, section 11 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

## Content

A list of identified technical risks or technical debts, ordered by priority

## Motivation

> “Risk management is project management for grown-ups” (Tim Lister, Atlantic Systems Guild.)

This should be your motto for systematic detection and evaluation of risks and technical debts in the architecture, which will be needed by management stakeholders (e.g. project managers, product owners) as part of the overall risk analysis and measurement planning.

## Form

List of risks and/or technical debts, probably including suggested measures to minimize, mitigate or avoid risks or reduce technical debts.

*\<insert list or table of known problems, risks or technical debt \>*

## Practical tips

### Tip 11-1: Search for problems and risks with different stakeholders!

Conduct a *breadth first* search for problems and risks, at least with representatives from the following stakeholder categories:

- Project- or line management
- Product owner (if applicable)
- Development team
- Operation (or system administration) team
- Hardware experts
- End users

#### Optional other stakeholder groups to identify risks or problems…

- Security experts
- Database experts
- Legal experts
- Business analysis
- Marketing and/or sales people
- UX or useability experts
- Auditors or reviewers
- …

### Tip 11-2: Analyze (external) interfaces for problems and risks!

Interfaces (often external interfaces) are sources for problems, or at least bear significant risks, with respect to some quality requirements of the system, i.e. availability, robustness or security.

### Tip 11-3: Identify problems or risks by qualitative evaluation!

Some problems and risks can be identified by systematically comparing (quality) requirements with architecture- and implementation approaches.

### Tip 11-4: Analyze \_processes\_ for problems and risks!

Some problems and risks originate from *processes* within and around the system, i.e.:

- requirements processes: If there’s no agreed-upon and clear requirements process, that may lead to problems in the long run.
- development processes (including implementation, test, versioning, configuration)
- build-, release- and deployment processes can cause serious problems for systems.
- test- and quality assurance processes
- management processes: management and related decision processes might not aligned with system requirements and/or quality goals

### Tip 11-5: Analyze data or data structures for problems and risks!

Both data structures *and* the data content can be the source of risks or problems.

Maybe even data distribution, -replication, -backup or -synchronization might contain risks or problems.

### Tip 11-6: Analyze source-code for problems and risks!

You should apply source-code analysis to identify risks and problems: Both statical (lines-of-code, coupling, cyclomatic complexitx etc) and dynamical analysis (i.e. test coverage, performance-/thread analysis) can help identify risks or problems.

## Worked examples

### Example Risk: HTML Sanity Checker

#### 11. Risks and Technical Debts

**Remark:** In our small example we don’t see any *real* risks for architecture and implementation. Therefore the risks shown below are a bit artificial…

##### 11.1 Technical risks

| Risk | Description |
|----|----|
| Bottleneck with access rights on public repositories | Currently only one single developer has access rights to deploy new versions of HtmlSC on public servers like Bintray or Gradle plugin portal. |
| System relies on `gradle` - which may not be available on target computers | Although the Java Runtime is installed on many computers, it might not be available for every potential HtmlSC user. |

##### 11.2 Business or domain risks

| Risk | Description |
|----|----|
| System might become obsolete | In case AsciiDoc or Markdown processors implement HTML checking natively, HtmlSC might become obsolete. |

### Example Risk: TrafficPursuitUnit

#### 11. Risks and Technical Debts

**Hardware Risks**

Since we did not have any extended experience with most of the hardware components used in our system, there remained some uncertainties regarding the behavior of these components in the automotive environment, especially with regard to the temperature range, torsion and vibrations. In contrast to the hardware components developed by our company, in the case of complex components supplied to us (e.g. CPU board), we would not be able to determine the causes of problems on our own and take remedial action. Instead, we were depend on reliable cooperation with the suppliers or manufacturers of the components. For this reason, we could not offer a comprehensive warranty, as the risk involved could not be calculated.

**Robustness of harddisks under harsh conditions**

Since at the time of the development of the system solid state disks were not avilable in the sizes needed to record big amounts of HD-video (about 1TB) and were also quite expensive, the system had to be based on harddisk. Certainly, there were special reinforced harddisks suitable for automotive conditions, but we were not able to test them in advance over several tenthousands of kilometers under the rough riding conditions that may occur in a police car. And in video recording during a pursuit, accompanied by hard manoevers of accelleration and braking, the harddisks could suffer extreme strain and torsion while writing videoclips at very high data rates.

**Software Risks**

The complexity of the third-party software used, such as the Linux operating system and the hardware drivers supplied, some of which are only available in binary code, impose a risk, that malfunctions in these parts could involve much effort in determining the cause and create a dependency from assistance of external suppliers.
