# 2. Architecture Constraints

> Source: the arc42 documentation (docs.arc42.org, section 2 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

## Content

Any requirement that constrains software architects in their freedom of design and implementation decisions or decision about the development process. These constraints sometimes go beyond individual systems and are valid for whole organizations and companies.

## Motivation

Architects should know exactly where they are free in their design decisions and where they must adhere to constraints. Constraints must always be dealt with; they may be negotiable, though.

## Form

Simple tables of constraints with explanations. If needed you can subdivide them into technical constraints, organizational and political constraints and conventions (e.g. programming or versioning guidelines, documentation or naming conventions)

### *\<insert relevant constraints\>*

## Practical tips

### Tip 2-1: Consider the constraints of other systems within the organization!

If you don’t know any constraints of your system, start looking at other systems within the organization.

### Tip 2-2: Clarify the consequences of constraints!

You should clarify the *consequences* of constraints, e.g. resulting (additional) costs or effort.

If constraints bring *unreasonable* consequences (e.g., can only be satisfied with excessively high costs), you should negotiate about them with the relevant stakeholders.

### Tip 2-3: Document organizational constraints!

Organizational constraints like time and budget are for good reason unpopular with development teams, because they limit the freedom of design or implementation decisions very strongly. Therefore disclose these types of constraints.

Sometimes such constraints relate to development processes, third party contracting or legal concerns. Discuss them with your management.

### Tip 2-4: Document design and development constraints!

In addition to the organisational constraints, technical contraints will probably apply as well to the design and development of your system. That can be guidelines from the managements or the organisation itself regarding hardware, operations, technology selection, use of products, frameworks or reference architectures.

Disclose such constraints so that the development team can adjust to them in time.

### Tip 2-5: Differentiate different categories of constraints!

Level: essential

If necessary, differentiate between technical, organizational and political constraints or overlapping conventions (e.g., programming guidelines, documentation-, naming- or organisational conventions).

## Worked examples

### Example Constraints: HTML Sanity Checker

Key constraints can often be explained as simple enumeration in plain text.

#### 2. Constraints for HTML Sanity Checker

HtmlSC shall be:

- platform-independent and should run on the major operating systems (Windows™, Linux, and Mac-OS™)
- integrated with the Gradle build tool
- runnable from the command line
- developed under a liberal open-source license
