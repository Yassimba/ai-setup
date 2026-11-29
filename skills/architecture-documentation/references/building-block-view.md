# 5. Building Block View

> Source: the arc42 documentation (docs.arc42.org, section 5 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

## Content

The building block view shows the static decomposition of the system into building blocks (modules, components, subsystems, classes, interfaces, packages, libraries, frameworks, layers, partitions, tiers, functions, macros, operations, data structures, …) as well as their dependencies (relationships, associations, …)

This view is mandatory for every architecture documentation. In analogy to a house this is the *floor plan*.

## Motivation

Maintain an overview of your source code by making its structure understandable through abstraction.

This allows you to communicate with your stakeholder on an abstract level without disclosing implementation details.

## Form

The building block view is a hierarchial collection of black boxes and white boxes (see figure below) and their descriptions.

![Scope and Context, Level 1 and Level 2 Diagram](images/building-block-view/building-block-hierarchy.png)

- **Level 1** is the white box description of the overall system together with black box descriptions of all contained building blocks.
- **Level 2** zooms into some building blocks of level 1. Thus it contains the white box description of selected building blocks of level 1, together with black box descriptions of their internal building blocks.
- **Level 3** (not shown in the diagram above) zooms into details of selected building blocks of level 2, and so on.

### Examples

- Example Building Block View: HTML Sanity Checker (the full section is in `building-block-view-examples.md`: HtmlSanityCheck)
- Example Building Block View: status.arc42.org (under Worked examples below)
- Example Building Block View Level-1: Traffic Pursuit Unit (under Worked examples below)
- Example Building Block View Level-2: Traffic Pursuit Unit (under Worked examples below)

## 5.1 Whitebox Overall System

Here you describe the decomposition of the overall system using the following **white box template**. It contains

- an overview diagram
- a motivation for the decomposition
- black box descriptions of the contained building blocks. For these we offer you alternatives:
  - use *one* table for a short and pragmatic overview of all contained building blocks and their interfaces
  - use a list of black box descriptions of the building blocks according to the black box template (see below). Depending on your choice of tool this list could be sub-chapters (in text files), sub-pages (in a Wiki) or nested elements (in a modelling tool).
- (optional:) important interfaces, that are not explained in the black box templates of a building block, but are very important for understanding the white box.

Since there are so many ways to specify interfaces, we do not provide a specific template for them.

In the best case you will get away with examples or simple signatures.

### *\<insert overview diagram of overall system\>*

### *\<describe motivation/reasoning for overall system decomposition\>*

### *\<describe contained building blocks (blackboxes)\>*

### *\<(optionally) describe important interfaces\>*

Insert your explanations of black boxes from level 1:

If you use tabular form you will only describe your black boxes with name and responsibility according to the following schema:

| **Name**          | **Responsibility** |
|-------------------|--------------------|
| *\<black box 1\>* |  *\<Text\>*        |
| *\<black box 2\>* |  *\<Text\>*        |

Its headline is the name of the black box. If you use a list of black box descriptions then you fill in a separate black box template for every important building block.

Sometimes it can be useful to amend the table with additional columns:

| **Name** | **Responsibility** | **Interfaces** | **Code** |
|----|----|----|----|
| *\<black box 1\>* |  *\<Text\>* | What are the major interfaces of this block? | Where is the code located? |
| *\<black box 2\>* |  *\<Text\>* | —”— | —”— |

### *\<Name Blackbox 1\>*

Here you describe \<black box 1\> according the the following **black box template**:

- Purpose/Responsibility
- Interface(s), when they are not extracted as separate paragraphs. This interfaces may include qualities and performance characteristics.
- (Optional) Quality-/Performance characteristics of the black box, e.g.availability, run time behavior, ….
- (Optional) directory/file location
- (Optional) Fulfilled requirements (if you need traceability to requirements).
- (Optional) Open issues/problems/risks

You can use a table or text.

*\<Purpose/Responsibility\>*

*\<Interface(s)\>*

*\<(Optional) Quality/Performance Characteristics\>*

*\<(Optional) Directory/File Location\>*

*\<(Optional) Fulfilled Requirements\>*

*\<(optional) Open Issues/Problems/Risks\>*

### \<Name black box 2\>

*\<black box template\>*

### \<Name black box n\>

*\<black box template\>*

### \<Name interface 1\>

…

### \<Name interface m\>

## 5.2 Level 2

Here you can specify the inner structure of (some) building blocks from level 1 as white boxes.

You have to decide which building blocks of your system are important enough to justify such a detailed description. Please prefer relevance over completeness. Specify important, surprising, risky, complex or volatile building blocks. Leave out normal, simple, boring or standardized parts of your system

### 5.2.1 White Box *\<building block 1\>*

Specifies the internal structure of *building block 1*.

Use the white box template (see above).

*\< insert white box template of building block 1 \>*

### 5.2.2 White Box *\<building block 2\>*

*\< insert white box template for building block 2 \>*

…

### 5.2.n White Box *\<building block n\>*

*\< insert white box template for building block n \>*

## 5.3 Level 3

Here you can specify the inner structure of (some) building blocks from level 2 as white boxes.

When you need more detailed levels of your architecture please copy this part of arc42 for additional levels.

### 5.3.1 White Box *\<building block x.1\>*

Specifies the internal structure of *building block x.1*.

*\< insert white box template of building block x.1 \>*

### 5.3.2 White Box *\<building block x.2\>*

*\< insert white box template of building block x.2 \>*

### 5.3.3 White Box *\<building block y.1\>*

*\< insert white box template of building block y.1 \>*

## Practical tips

### Tip 5-1: Use common structures for sections of the building block view!

Regardless on the level-of-detail or abstraction level you’re currently documenting or specifying: Use uniform:

- **whitebox** representations to (graphically) explain structures and inner workings
- **blackbox** representation to explain responsibiliy and interfaces of single building blocks

###### Whitebox descriptions

Every whitebox explains the internal structure and internal interfaces of a “higher-level blackbox”, usually by a diagram and some textual explanation.

You might use UML or any box/arrow kind of diagram.

###### Blackbox descriptions

Blackbox descriptions:

- explain responsibilities and interfaces of a building block,
- respect the information-hiding principle, thus avoiding disclosure of internal details
- can be either tabular or graphical

Other tips in this section refer to both black- and whiteboxes.

### Tip 5-2: Organize the building block view hierarchically!

Level: essential

Explain the structure of your source code as a hierarchy of white- and blackboxes, starting from the context view (arc42 section 3).

The context shows the complete system as a blackbox, which the building block view level-1 refines as whitebox.

The diagram below schematically shows this hierarchy:

![hierarchical building block diagram](images/building-block-view/building-block-hierarchy.png)

- **Level 1** is the white box description of the overall system together with black box descriptions of all contained building blocks.
- **Level 2** zooms into some building blocks of level 1. Thus it contains the white box description of selected building blocks of level 1, together with black box descriptions of their internal building blocks.
- **Level 3** zooms into selected building blocks of level 2, and so on.

> In the diagram above, each **rounded rectangle** represents a single whitebox, which shall be documented by an instance of the whitebox template. You will not have the hierarchy in a single diagram in your concrete documentation!

### Tip 5-3: Always describe level-1 of the building block view ('Level-1 is your friend')!

Level: essential, lean

Even when you document **very frugal**, have limited time or resources for documentation available… you should follow one of the most essential rules of architecture documentation:

###### Always describe level-1 of the building block view

**Level-1:**

- makes the top-level structure of building blocks explicit!

- very often remains quite stable over time - as the top-level system decomposition often has little or no volatility.

- therefore causes only little maintenance or change effort…

- needs to be consistent (with respect to external interfaces) to the system scope and context

### Tip 5-4: Ensure consistency of external interfaces to level-1

Ensure that level-1 is always consistent (with respect to external interfaces) to the systems’ scope and context (arc42 section 3).

The following diagram shows an example of such a consistent refinement from context to building block level 1.

![example of a consistent refinement from context to building block level 1](images/building-block-view/whitebox-level-1-consistent.png)

### Tip 5-5: Describe the responsibility or purpose of every (important) blackbox!

Level: essential

Apart from an expressive or meaningful name, a brief description of its **responsibility** belongs to the really important aspects of the building block view.

- Names can become quite clear if they somehow refer to requirements fulfilled by the corresponding blackbox.
- Describe “what” the blackbox does or performs, avoid describing the “how”.
- Especially in lower levels of the building block hierarchy, single blackboxes fulfill part of the responsibility of some higher-level building block.
- Keep this description brief and compact, one or two sentences at most. Having too many “and” in such descriptions can be a sign of a missing abstraction.

> Naming things belongs to the two hardest things in Computer Science - apart from cache invalidation and off-by-one-errors.

### Tip 5-6: Hide the inner workings of blackboxes!

Level: lean, essential

Blackboxes respect the information hiding principle: To use a black box, you only need to know its responsibility and its input and output interfaces. Additional details from its inner workings are (usually) not required.

This concealment provides a number of advantages:

- You can change or modify the inner workings, without users (clients, consumers) needing to adapt to those changes.
- You might refrain from documenting the whitebox of this building block. That can reduce the maintenance effort of your documentation.
- Eventually you reduce the level of details that some stakeholders have to consider or know.

In extreme cases you restrict the building block view to level-1, the whitebox of the overall system - without detailling any of the top-level building blocks.

##### Information sometimes required

According to “blackbox-theory”, knowing the responsibility and interface of such a blockbox is sufficient. But in reality, sometimes additional properties of such a building-block are required - for example runtime- or deployment properties or other kinds of qualities.

Let’s consider a simple blackbox - the square-root function (short “sqrt”) has a very simple interface (“API”):

`sqrt( number ) -> number`

where number \> 0.

For a sqrt-blackbox the following several other properties might be important:

- what precision does our sqrt-blackbox provide, how many digits will it deliver. (“Correctness”)
- are all users allowed to use sqrt, or is our sqrt restricted to specific users (“Authorization”)
- can our sqrt-function be called by many parallel users (“parallelism, multi-user-capability”)
- will usage of our sqrt-function cost money
- how fast will our function deliver its results (“performance efficiency”)

From the examples you see that several “Qualities” might be relevant for your blackboxes.

### Tip 5-7: Use tables to efficiently document/specify blackboxes!

A simple and efficient way to document or specify blackboxes are tables, like shown in the following sections.

##### Minimal Blackbox Template

|   |   |
|                         |                                       |
|-------------------------|---------------------------------------|
| Purpose/Responsibility  | \<short description of purpose\>      |
| Interface(s)            | \<short description of interface(s)\> |

##### Full Blackbox Template

|   |   |
|  |  |
|----|----|
| Purpose/Responsibility  | \<short description of purpose\> |
| Interface(s) | \<short description of interface(s)\> |
| (optional) Quality-/performance characteristics | \<short description or links to quality requirements\> |
| (optional) directory/file location  | where to find the source code of this blackbox. |
| (optional) Fulfilled requirements | \<short description or links to requirements documentation\> |
| (optional) Open issues | \<list of known problems/risks, links to arc42-section 11\> |

##### Remarks

- Interfaces: describe those only when they are **not** extracted as separate paragraphs. Interfaces may include qualities and performance characteristics.

- Quality-/performance characteristics might be topics like availability, run time behavior, flexibility or similar.

- Directory/file location: This might be a single file/directory, or a list of sources making up this blackbox.

- Add fulfilled requirements only if you **really** need traceability. It’s expensive and creates huge effort… Think twice.

### Tip 5-8: Justify every whitebox structure!

Every whitebox structure is the decomposition of a blackbox into smaller parts (we call those *contained blackboxes*) plus their mutual dependencies or relationships.

In **every** whitebox you should briefly explain the reasons for the specific decomposition or structure:

- Why does this whitebox consist of five blackboxes?
- Why does the contained blackbox A talk to B?

This information is sometimes called *design rationale* for this specific whitebox.

### Tip 5-9: Use runtime views to explain or specify whiteboxes!

In case you want to influence the internal structure of a whitebox, but don’t want to specify all details, you may apply techniques from the runtime view:

Describe the required (runtime) behavior of the whitebox, for example with:

- pseudo-code
- activity diagrams or flowcharts
- state diagrams or state-machines

Such information provides architects or developers with *some* information *how* this whitebox should be constructed or build, but does not specify all contained details.

### Tip 5-10: Use crosscutting concepts to describe or specify similarities in building blocks!

Level: lean

In short: instead of repeating recurring building-block substructures, factor those out into a crosscutting concepts.

#### Troublesome redundancy

See the following building block diagrams: The top-level (whitebox X) consists of blackboxes A, B and D - which are refined in three diagrams.

All those refinements look strikingly similar - that’s too much redundancy.

![building blocks diagram with too much redundancy](images/building-block-view/similar-building-blocks.png)

#### Crosscutting Concepts to the rescue

A somewhat leaner approach, based upon crosscutting concepts, avoids this redundancy. In the following diagram, the whitebox contains blackboxes A, B and D - but there’s no refinement for those. Instead, they all carry the stereotype «X-service», refering to a crosscutting concept that explains how elements of type X-service» shall be constructed, build or implemented.

![building blocks diagram, leaner approach](images/building-block-view/concepts-instead.png)

> Crosscutting concepts might describe principles, rules or implementation restrictions that must hold for specific kinds of building blocks.

#### Related tips

- Explain concepts instead of too many building block details, see tip 5-28.
- You should name important concepts, and use these names in building blocks, see tip 8-11.

### Tip 5-11: Show multiple levels of the building block view!

Sometimes details from deeper levels of the building block hierarchy are required for understanding and maintaining the overall system. In such cases it might be useful to refine (specify or document) building blocks from level-1 down to the appropriate details (although that will surely create a lot of work, see below).

In such cases, obey the important consisteny rule shown in tip 5-12 (consistent refinement).

##### Detailed building block hierarchy creates *huge* effort

Several levels of the building block view will require significant effort in creation and maintenance. You should invest this effort only if there is a real demand for this information.

> In my (Gernot) experience, lots of effort could be saved in real-world systems if building block details would be replaced by appropriate cross-cutting concepts.

### Tip 5-12: Refine building-blocks consistently!

In case you document or specify detailed building blocks on lower levels of the hierarchy, those (detailed) building blocks should always have a root on higher levels.

Every detailed building block shall have a (non-interrupted) hierarchy of parents, all the way up to level-1.

**Don’t skip levels.**

### Tip 5-13: Explain the mapping of source-code to building blocks!

Level: essential

In some (ideal) cases the building block structure maps exactly to file-, package- or module structure of the source-code. But sadly that’s not always true.

Consider the following diagram: In the centre you find an excerpt of a file system, containing several `.java` and `.php` files. Left and right of this hypothetical directory listing you find two alternatives how to map these sources to architectural building blocks:

- `A_1` consists of x.java and y.java, `A_2` of z.java and some php files, `A_3` of g.java and h.java.
- `B_1` of x.java, y.java and z.java, `B_2`of all the rest

![mapping code to blocks diagram](images/building-block-view/mapping-code-to-blocks.png)

There can be good reasons for both versions. For your system, you should have specific reasons why certain building blocks contain which source code.

#### Mapping of building blocks to code is a specific decision

Although the mapping of code to building blocks *should* be aligned with file system structures, there might be cases where it’s completely different - some examples:

- Somebody has accidently put too many files into the same directory
- Several programming languages are mixed in the same source tree
- Responsibility of building blocks has changed over time, but the corresponding source code files have not been moved around appropriately
- Other constraints enforce a specific directory structure, e.g. some obscure frameworks require certain source files at specific locations, or the build-/deployment process expect certain directory structures, which don’t map to architectural building blocks.

#### Keep the mapping of code und building blocks straightforward

Try to keep that mapping simple and straightforward. Complex mappings, like the left version in the diagram above, should be avoided.

In ideal cases, directories in the file system are identical to building blocks. Contained blackboxes are then contained files in subdirectories…

### Tip 5-14: Explain where to find the source code of your building blocks!

In case your mapping of source code to building-blocks is non-trivial, your arc42 documentation should explicitly state where to find the sources.

- In case you stick to Tip 5-15 (building-blocks aligned with directory structure), you only need to document or specify the root directory of your source code repository. Further details will result from this root directory.
- In case your source code is managed in different repositories (e.g. different git or subversion repositories), you should add a link to these repositories on the level-1 building blocks.
- In case your source code is distributed over several directories, you might document the location of your 2-3 most important source artifacts per building block.

> NEVER fall into the trap of listing **all** code artifacts for any whitebox, as that information is so volatile…

### Tip 5-15: Align the mapping of source-code to building-blocks along the directory and file structure!

Level: lean

You’ll get the simplest mapping between source code to building blocks if directories within your (source) file system corresponds directly to your building blocks.

Consider the following example: On its left you find a hierarchy of building blocks (`a`,`b`,`c` refined into level 1, `b2` and `c1` refined in level 2). On the right hand side you see a snapshot of the corresponding file system, with (higher-level) directories `a`,`b` and `c` and corresponding subdirectories.

![simple mapping diagram](images/building-block-view/simple-mapping.png)

### Tip 5-16: Map building blocks according to modularization constructs of your programming language!

In case you apply the modularization constructs of your programming language when designing or specifying architecture building blocks, you’ll get the optimal mapping of source code to the architecture.

For development of Java systems, for example, architecture building blocks (i.e. level-1 blackboxes) shall correspond to Java packages.

#### When to deviate from this rule

- In *historically* grown systems it might be useful to deviate from this rule if the code is (seemingly) disorganized…
- If you use various programming languages for implementing otherwise cohesive building blocks (i.e. you implement parts of the building block in Java, other parts in JavaScript, even other parts in Python)
- If some of your frameworks/libraries or even used-products enforce *other* structuring of code… then you should comply to the suggestions of your tools (“don’t fight the platform”), but nevertheless create meaningful architectural building blocks.
- If the stuff located in the package/namespace/module is not cohesive

### Tip 5-17: 'Cohesion' shall be the primary driver when creating architecture building blocks!

#### Cohesion is king!

Cohesion is one of the most fundamental and classical software engineering design principles. It refers to the degree to which the elements of any architecture building block (component, module, subsystem, package etc.) *belong* together”.

#### Cohesion is difficult

If it was simple, we wouldn’t write about it… What *belongs* together will depend on your viewpoint - and might be different for various stakeholders.

There should be consistent, homogeneous rules or principles for cohesion within your system.

#### Group elements that *belong* together

Some criteria for elements belonging together:

- similar business functions or processes
- operating on similar data
- used by similar users
- implemented in similar technologies or
- following similar implementation rules/concepts
- deployed in a similar ways or on similar hardware
- distributed or packaged in similar ways
- implemented or maintained by the same people
- \<you-name-it\>

### Tip 5-18: Ensure \*\*every\*\* piece of source code can be located in the building block view!

The building block view shall have an appropriate *place* for **every** piece of source code. In other words:

There shall be an architecture building block for every single line of source code that is created specifically for that system.

You might defer infrastructure tools (like specific build systems, code generators or similar stuff) to section 8 (crosscutting concepts) - but it’s often a good idea to at least mention them on level-1 of the building block view.

This is the only call-for-completeness we ever propose for documentation (as completeness is otherwise overly expensive to achieve - and you should **not** strive for completeness in anything else)

See the following diagram for an example:

![infrastructure in building block view](images/building-block-view/infrastructure-in-building-block-view.jpg)

The `Code Generator` (shaded in yellow color in the lower left corner) generates another architectural building block („Campaign Data Management“).

### Tip 5-19: In exceptional cases include third-party software in the building block view!

*Usually* the building block view shall contain only those elements that are specifically created for the system.

In certain cases it can though be helpful (i.e. for better understandability) to include third-party software (i.e. middleware, databases, libraries, frameworks, utilities) in the building block view.

The following diagram shows a whitebox from a HTML semantic analyser software, where the (open-source, third-party) HTML parser is absolutely essential for the system. Therefore its included in the building block view (lower left corner)

(In accordance with tip 5-20 (indicate third-party elements) it has been marked with the stereotype `library` to better distinguish it from the building blocks specific for the system itself.)

![whitebox from a HTML semantic analyser software with third party element](images/building-block-view/third-party-element.png)

### Tip 5-20: Clearly indicate third-party elements in the building block view!

In case you include third-party elements in your building block view, explicitly distinguish them from the elements specific to your system.

You have several options:

- by stereotypes, which is common within UML models
- by color or other layout options
- by naming conventions

In the diagram below, you find an example for the first option (stereotype).

![include third party element in building block view, distinguish by stereotypes](images/building-block-view/third-party-element.png)

### Tip 5-21: Describe or specify internal interfaces with minimal effort!

Level: lean

Describe or specify internal interfaces with minimal effort: You can find arbitrary interface details in source code, if you need to.

Be especially careful with graphical interface descriptions (like UML).

Take a look at the following diagram, where `Blurp` provides a method/service `blurp` for the consumer `FooBar`.

![simple interface description diagram](images/building-block-view/interface-simple-variant.png)

You may add further details to this simple graphical model, a few options given below (with increasing effort).

1.  You don’t explain this interface, as you know the corresponding source code is understandable or simple enough
2.  You explain the semantics of using this interface, i.e. business processes handled by the interface, business or technical consequences of this interface, potential side-effects
3.  You explain return type and parameters of the call (assuming synchronous interaction)
4.  You additionally describe quality attributes that are required or provided at this interface, i.e.:
    - `Blurp` can process 10 requests per second, or
    - `Blurp` can only be invoked sequentially.
    - calling `Blurp` by multiple clients will lead to runtime exceptions.

### Tip 5-22: Document or specify interfaces with unit-tests!

Implementing unit-tests has become (quite) standard for many developers. We like to propose an additional purpuse for such tests: interface specification or documentation.

Take tests as detailed (and highly agile!) documentation, and only alternatively as real tests (for verifying application behavior).

A unit-test contains the following information:

- prerequisites that have to be (programatically) created to use the specific interface
- showing in what constellation or context the interface can be used
- what kind of consequences can be expected after the implementation of the interface has been used (by the `assert` statement)

Instead of any graphical or textual specification or description you can write unit-tests and use one or several test methods as documentation (or specification).

In case you integrate these tests from your code repository in your documentation, you’ll get up-to-dateness of the documentation for free.

##### Example for unit-test as interface documentation

```
package joptsimple.examples;
import joptsimple.OptionParser;
import joptsimple.OptionSet;
import org.junit.Test;
import static org.junit.Assert.*;
public class ShortOptionsTest {
    @Test
    public void supportsShortOptions() {
      OptionParser parser = new OptionParser( "aB?*." );
      OptionSet options = parser.parse( "-a", "-B", "-?" );
      assertTrue( options.has( "a" ) );
      assertTrue( options.has( "B" ) );
      assertTrue( options.has( "?" ) );
      assertFalse( options.has( "." ) );
   }
}
```

##### Apply behaviour driven development (BDD)

You could develop your system or parts of it in *behavious driven* manner (BDD). Then the specification of the system works both as documentation and as automated test. One possible framework supporting BDD this is Cucumber, another is Spockframework.

### Tip 5-23: Document or specify interfaces with runtime scenarios!

Some interfaces require several interactions between participating building blocks (handshakes, business- or technical protocols).

You can describe or specify such interactions by runtime scenarios, arc42-section 7.

You should reference such scenarios from the documentation of the participating building blocks.

### Tip 5-24: Use building-block level-1 for \*\*other\*\* information!

You can amend the high abstraction level of building-block level-1 by additional information, like:

- programming languages used in the specific building block
- version control information (i.e. which vc system used)
- organizational information (team setting, completion or planning status)

You can use color, shading, grouping or other graphical means, or denote such issues via stereotypes.

In case you do that, please explain these kinds of information in a legend or textual explanation.

See the following example:

![whitebox with legend](images/building-block-view/whitebox-with-other-info.png)

#### Think twice before adding information

You can extend this tip to further layers of the building block view. But keep the fundamental rule of economical documentation in mind: *Additional* information might be relevant for only a brief period of time - so you might better refrain from including it in the documentation.

### Tip 5-25: If useful, refine several building blocks at once!

You can refine several blackboxes at once in a mutual whitebox. That might be useful if these building blocks intensively interact, cooperate or provide similar interfaces.

You find an example in the diagram below: On the left part of this diagram you find a whitebox (level-1) which contains two blackboxes `Foo` and `Bar`.

Both of these are refined in a single whitebox on the right side of the diagram. Consistently, all interfaces of level-1 are contained in level-2.

The *origin* of the refined (level-2) blackboxes is given by prefixes.

![whitebox with two blackboxes refined to single whitebox](images/building-block-view/mutual-refinement.png)

> Apply this tip with care, as it violates the clean hierarchical decomposition usually applied in the building block view.

### Tip 5-26: Make the origin of lower-level building blocks explicit!

In case you mutually refine several building blocks at once, you should explicitly document the *origin* (aka ancestor or root) of the refined building blocks.

It should be explicit for every element within a *refined* whitebox where it’s originating (that means, where it is refined from).

You find two examples below:

###### Document origin by naming convention

![whitebox with two blackboxes refined to single whitebox](images/building-block-view/mutual-refinement.png)

###### Document origin by graphical means

In the next diagram the origin of the refined building blocks is shown by a named rectangle around the refined blocks (for illustration purposes shown in pink color…)

![refined building blocks](images/building-block-view/mutual-refinement-graphical.png)

### Tip 5-27: Refine only a few building blocks!

The whitebox diagrams within the building block view form a tree structure with the context diagram as root of this hierarchy.

This tree should be **partial**, you should refine only some of the building blocks.

The following diagram shows such a partial tree: The overall system is refined on level-1 into building blocks `A`, `B` and `C`.

Only `A` is then refined and detailled in level-2.

![refinement of only a few building blocks](images/building-block-view/refine-only-few-blocks.png)

### Tip 5-28: Explain concepts instead of building blocks!

This tip might sound strange in context with building blocks - but sometimes it’s easy or helpful to explain the fundamental or crosscutting concepts (other terms are *principles*, *styles*, *stereotypes* or *patterns*) instead of all the building blocks.

For example, if you build a microservice-based system or constructed system as a pipe-and-filter architecture, the explanation of the fundamental principles might be more useful than the elaborate discussion of single building blocks.

#### But: You should have a Level-1 building block view

Please keep in mind tip 5-3 (level-1 is your friend)

#### Related tips

- You should denote which concepts are applied in certain building blocks, see tip 5-10.
- You should name important concepts, and use these names in building blocks, see tip 8-11.

## Worked examples

### Example Building Block View: status.arc42.org

This example contains the simple building block view of our \status-site\.

##### 5.1 Whitebox status.arc42.org

![Whitebox (status-website)](images/building-block-view/05-building-blocks-status.drawio.png)

**Contained Blackboxes:**

(left our for brevity)

### Example Building Block View Level-1: Traffic Pursuit Unit

This Level 1 diagram has been created as a component diagram. It is augmented by a list of black box descriptions for each building block.

#### 5.1 Building Block View Level 1

The following figure shows the internal top-level decomposition of the Traffic Pursuit Unit. The decomposition is mainly driven by the deployment of these top-level building blocks to different hardware. Note that the blue boxes are pure software blocks, while the white one is still a mixture of hardware and software functionality.

![Building Block View Level 1 of Traffic Pursuit Unit](images/building-block-view/51-tpu-BuildingBlocks.jpg)

##### 1. Measuring Unit

is responsible for all measurements (speed, time, GPS data, temperature, pursuit data) and for the calculation and storing of all legally relevant data. It can run standalone, without being attached to the VideoUnit, doing simple pursuits without video. In this case it implements an own simple user interface by means of a keyboard with alphanumeric display.

##### 2. VideoUnit

controls the operation of the MeasuringUnit (when it is not operating standalone). It collects all current data from the MeasuringUnit, formats it and dispatches it to the UserInserter and the LegalInserter for display.

It also implements the graphical user interface and the functionality for creating, storing and managing videos.

By communicating with the PowerControl module it performs a safe shutdown when ignition is being turned off.

##### 3. Video Subsystem

summarizes all hardware and software functionality running on the video boards. It handles all video operations from incoming video frames to their display on the screen including all transitions between analog and digital video signals. It contains the codec that compresses the video stream from recording and decodes recorded videoclips for playback.

##### 4. PowerControl

is responsible for monitoring of the ignition state, in order to support a regular shutdown of the Linux System. After the shutdown the TPU can safely be powered off to prevent it from draining the battery of the car. When the ignition being turned off, this component communicates this fact to the VideoUnit in order to request shutdown, and waits for the information, that the system is safely shut down. Then it powers off the TPU.

##### Important Interfaces

**MeasuringUnit-If**

This interface provides all functionality to control and access the measuring functionality of the Measuring Unit. It is implemented by remote procedure call, and can be accessed as well internally as externally by another node.

### Example Building Block View Level-2: Traffic Pursuit Unit

This diagram (created as a component model) shows the refinement of the measuring box including the level 2 black box descriptions.

#### 5.2 Measuring Unit (Building Block View Level 2)

The following figure shows the internal structure of the Measuring Unit.

![Building Block View Level 2 of Traffic Pursuit Unit](images/building-block-view/52-tpu-BuildingBlocks.jpg)

##### 1.1 MuServices

contains the services offered by the MeasuringUnit and offers these via an RPC interface. These services are:

- deliver periodic updates of environmental and measuring data
- perform a pursuit
- perform an automatic calibration
- perform a manual calibration
- print pursuit protocol
- print calibration data

##### 1.2 Pursuit

implements the operational logic, all calculations and storage of the data of a pursuit

##### 1.3 Calibrate

implements all functions to perform an automatic calibration and to permanently check the validity of the current calibration data

##### 1.4 PrintService

handles layouting formatting of documents describing pursuits or calibrations and renders these according to the type of the connected printers. Implements a print queue to print thedocuments out to the attached printer.

##### 1.5 SimpleTPU

implements the user interface and control logic to run a TPU without video functionality based only on the hardware and software of the Measuring Unit.

##### 1.6 Config

contains all configuration data concerning the behaviour and the legal parameters for the measurements.

##### 1.7 MuInit

runs only once to initialize and start up all services within the MeasuringUnit.
