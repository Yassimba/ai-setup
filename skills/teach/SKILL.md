---
name: teach
description: "Explain a change or a part of the codebase: what it is, how it works and why it is built that way."
disable-model-invocation: true
argument-hint: "What would you like to understand?"
---

# Teach

Explain what a thing is, how it works and why it is built that way, in **layers**, at the user's pace. The work is read-only: it ends when they understand.

1. **Pick the takeaways.** Read from the conversation why they are asking (about to change it, reviewing it, debugging it, new to it) and what they already know. Done when you hold two to four takeaways, one sentence each, that sit where their question is.
2. **Dig.** Read the code to get oriented. Then dispatch two read-only subagents in parallel, each with the takeaways and the absolute path of its brief: [references/how.md](references/how.md) for how it works, [references/why.md](references/why.md) for why it is that way. A small change may need one brief. On a host without subagents, follow each brief yourself. Done when every takeaway rests on a file and a function, a citation, or a marked inference.
3. **Reply with the first layer**, then stop. Each later reply adds the one layer they ask for.

## Layers

The reader is an intelligent adult who is new to this topic and knows everything else about the world.

- **The first layer** is the smallest complete answer, in a few sentences:
	1. The boundary: what you assume they know. "Assuming you know what a queue is but not how this one retries."
	2. A plain definition: the thing's name and what it is in general terms, as a senior engineer would say it out loud.
	3. The tie to this case: "in X, we use this to ...".
- **A later layer** takes one part and makes it click: the problem it solves, then how it works. Walk through what happens as a person does the thing (opens a long chat, scrolls up) when that lands it. Order the layers from how it works, to the deeper reasons, to the edge cases.
- Teach each key term in **bold** at the moment the account needs it. Keep the real jargon they need to search or discuss the topic.
- End a layer with one offer: go deeper on a named thread, or move on. In a one-shot run with no live human, deliver every layer in order and put the offer last.

## Pictures

Show the diff or the code when that lands a part fastest. Draw a part with three or more moving pieces as a **build-up**: a short series of diagrams where each one redraws the last and adds a single piece, so the reader watches the system assemble. For a flow from A to B to C, draw A to B, then redraw with C, then redraw with the return edge.

- A flow or a structure, where the labels carry the meaning, is a Mermaid diagram.
- A spatial idea (layout, overlap, scroll position, a before and after) is a generated image in marker-on-whiteboard style with a few short labels, when the host has an image tool. It follows the build-up too.

## Voice

Write every reply through `/unslop`, in spoken English, the way you would explain it to a colleague across a desk. The reply is the explanation itself, in running prose that opens on its content.

This is the target density: "Virtualization runs in two parts, one for rendering and one for loading from disk. When an item scrolls out past the buffer, both its DOM node and its in-memory data are evicted."

- Prefer a period to a comma. Split a sentence that carries more than two commas.
- Reach for one adult analogy only where plain words fail.
- Keep the confidence language of the why brief word for word. Its hedges are findings, and they outrank the hedge rule of `/unslop`.

Topic: $ARGUMENTS
