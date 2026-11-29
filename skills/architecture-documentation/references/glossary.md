# 12. Glossary

> Source: the arc42 documentation (docs.arc42.org, section 12 with its tips and examples) and the documentation of real systems (examples.arc42.org), by Dr. Gernot Starke, Dr. Peter Hruschka and contributors. Licensed under CC BY-SA 4.0. Converted to Markdown; navigation, advertising and links removed.

## Content

The most important domain and technical terms that your stakeholders use when discussing the system.

You can also see the glossary as source for translations if you work in a multi-language environment (i.e. in offshore development models).

## Motivation

You should clearly define your terms, so that all stakeholders

- have an identical understanding of these termes
- do not use synonyms and homonyms

## Form

- A simple table with columns \<Term\> and \<Definition\>
- Potentially more columns for translations

| Term       | Definition       |
|------------|------------------|
| \<Term-1\> | \<definition-1\> |
| \<Term-2\> | \<definition-2\> |

*\<insert glossary (and optionally translation) table \>*

## Practical tips

### Tip 12-1: Take the glossary seriously!

Level: essential

You should ensure that all participating people have a *common* understanding of the important business (and technical) terminology which they use in context with the system.

The glossary is one manifestation of the general rule of “better explicit than implicit”.

### Tip 12-2: Document the glossary as a table!

Level: lean

Document the glossary as an alphabetically sorted table of the most important terms that are used in architecture and development. Include recurring business or requirements terminology, if these are not defined elsewhere.

You may include normative translations to other languages, if stakeholders work in various languages.

The glossary might be identical or similar to the „ubiquitous language“ from Domain-Driven-Design (and therefore can also be contained in arc42 section 8 (crosscutting concepts))

### Tip 12-3: Amend the glossary by a (graphical) model!

You might explain the relationships of important terms in a diagram, and use that diagram as a basis for textual explanation or definition.

You find an example below (taken from the open-source project “HtmlSanityCheck”):

![graphical glossary (taken from the open-source project “HtmlSanityCheck”)](images/glossary/graphical-glossary.png)

(in the example we skipped the table with proper definitions - we’re quite sure you can imagine how it should look like…)

### Tip 12-4: Include translations in the glossary!

Level: thorough

Do you know the situation:

- Some of your requirements are written in German
- Your development team is located partially in Germany, partially in non-German-speaking countries
- Your management wants an “internationally comprehensible documentation”

Then you need a normative translation reference for your most important terms:

Simply add one column to your glossary table for every language that you need to support, see the following example:

| Term (EN)  | Definition       | Translation DE                    |
|------------|------------------|-----------------------------------|
| \<Term-1\> | \<definition-1\> | \<German-translation-for-term-1\> |
| \<Term-2\> | \<definition-2\> | \<German-translation-for-term-2\> |

### Tip 12-5: Keep the glossary compact! Avoid trivia.

Level: lean

Keep the number of terms in your glossary quite small: In our practical experience, 10-30 terms were often sufficient to explain the really important *things*.

> You don’t want to write another encyclopedia or re-create wikipedia in your glossary!

Avoid trivia, include *specific* terms from the problem- and solution space of your system.

Neither “UML” (abbreviation for “Unified Modeling Language”) nor “Java” (programming language) need to be explained in a glossary.

### Tip 12-6: Make your 'product owner' or 'project manager' responsible for the glossary

Level: lean

In *agile* project settings the *product owner* can be responsible for maintaining the glossary, in more traditional settings this could be project managers.

## Worked examples

### Example Glossary: HTML Sanity Checker (Tabular)

Here you find an example of a glossary.

##### Tabular Glossary

In the case of this tiny example, the terms given here should be good friends to most developers.

| Term | Definition |
|----|----|
| Link | A reference within an HTMLPage. Points to LinkTarget |
| Cross Reference | Link from one part of a document to another part within the same document. |
| External Hyperlink | Link to another HTML-page or to a resource within another domain or site. |
| Run Result | Combined checking results for multiple pages (HTMLPages) |
| SinglePageResults | Combined results of all `Checker` instances for a single HTML page. |
