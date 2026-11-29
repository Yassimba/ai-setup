# Progressive Disclosure

Reveal complexity gradually, as it is needed, instead of all at once.

Information, features and details arrive step by step: when the person needs them, or when they are ready for them. The idea started in user experience (UX) design and now applies well beyond it, for example to how we structure software, write documentation and build AI systems.

## Why it matters

People can hold only a few things in working memory at a time. Shown too much at once, they suffer cognitive overload: it becomes harder to take in, remember or act on any of it. Progressive disclosure keeps cognitive complexity manageable by arranging information in layers. The reader absorbs one layer before the next appears.

AI models have the same limit. Their working memory is the context window, and it is finite. The principle applies to AI agents as much as to people, possibly more.

It also supports the [Principle of Least Astonishment](principle-of-least-astonishment.md). A system that reveals itself in steps tends to match what people expect better than one that shows everything up front.

## In software design

### The C4 model

The C4 model describes a software architecture at four levels of abstraction, each a zoom into the one before:

1. **Context:** the system, its users and the external systems it talks to.
2. **Container:** the major deployable parts, such as a web app, an API and a database, and how they communicate.
3. **Component:** the parts inside one container.
4. **Code:** the classes and interfaces inside one component and how they relate.

No diagram tries to show everything. A business stakeholder may only ever need the Context diagram. A developer building one feature goes down to Component or Code. Each reader sees detail when it matters to them. Mark Seemann makes similar points in his book Code That Fits in Your Head.

### The scope hierarchy

Code already has layers, and each scope reveals something different:

| Scope             | What it reveals                 |
| ----------------- | ------------------------------- |
| Application       | Behaviour the user sees         |
| Project or module | How the system is organised     |
| Class             | Encapsulated data and behaviour |
| Method            | One specific behaviour          |
| Statement         | One instruction                 |

Someone new to a codebase naturally starts at the application level and works down. Some code blocks that path: a class thousands of lines long, or a method that mixes high-level steps with low-level detail (the code smell Inconsistent Abstraction Levels). The reader has to wade through implementation detail before they know what the code is for.

Small, well-named classes and methods keep the path open. The [Single Responsibility Principle](single-responsibility-principle.md) and [Separation of Concerns](separation-of-concerns.md) push in that direction. They let a reader stay at the level of abstraction they need.

### API design

A good API offers a small surface for the common cases. Advanced options exist, but nobody has to deal with them to get started. Configuration follows the same rule: sensible defaults that can be overridden, not a demand to set every parameter. The aim is that simple things are simple and complex things are possible. The same thinking is behind the [Principle of Least Astonishment](principle-of-least-astonishment.md) and [Keep It Simple](keep-it-simple.md).

## In UX and interface design

UX research coined the term for hiding advanced options until they are needed. A beginner sees a simple interface; an expert can still reach the depth. Common patterns:

- **Progressive forms:** show the required fields first and reveal optional or advanced ones on request.
- **Expandable sections:** keep secondary content collapsed behind a "show more" control.
- **Contextual help:** show a detailed explanation only when the user asks for it.

## In presentations

The classic failure is the wall-of-text slide. The speaker puts up a dense list or a complicated diagram and starts talking while the audience is still reading. Reveal one point at a time, or one part of the diagram at a time, so the audience looks at what is being discussed. The same goes for walking through an architecture diagram: start with the overview, then open each part when you reach it.

## In games

A well-designed game teaches by doing. The first level gives the player only the basic movement controls. Power-ups, hazards and advanced mechanics come later, one at a time, each in a setting with nothing else going on, so the player can learn it undistracted. Games that reveal a rule when it becomes relevant are easier to get into than games that expect the player to read the whole rulebook first.

## In AI agent systems

An agent built on a large language model (LLM) works inside a limited context window. Loading every reference document at the start wastes that space. A well-designed agent system gives the agent enough to begin, plus pointers to detailed documentation it can fetch when it needs it. Knowledge becomes a hierarchy: summaries on top, supporting detail underneath, loaded on demand.

Anything built for agents to use, for instance a skill library or a Model Context Protocol (MCP) server, needs a brief description and some metadata. From those the agent can tell when a resource is relevant, and only then load the rest into its context.

## In maps and high-resolution images

Geographic information systems (GIS) and viewers for very large images use tile pyramids: the same picture stored at several levels of detail. A world map with every street of every city labelled would be unreadable, so the map draws more detail as the user zooms in.

- **Map tiles** (Google Maps, OpenStreetMap): detail grows with zoom.
- **Image tile pyramids** (IIIF and similar formats, used for medical images and artworks): the viewer fetches just the tiles that are on screen at the chosen zoom.
- **Level of detail (LOD) in 3D graphics:** far-away objects use models with few polygons, and more detailed models load as the viewer gets closer.

Further reading: the Nielsen Norman Group article "Progressive Disclosure" and the C4 model site, <https://c4model.com/>.

Related: [Principle of Least Astonishment](principle-of-least-astonishment.md), [Single Responsibility Principle](single-responsibility-principle.md), [Separation of Concerns](separation-of-concerns.md), [Keep It Simple](keep-it-simple.md)

Source: <https://deviq.com/principles/progressive-disclosure/>
