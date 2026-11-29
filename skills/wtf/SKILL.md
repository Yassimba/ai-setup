---
name: wtf
description: Restate the last message so it lands - plain language, a picture when the it helps and a from-scratch explanation when the concept is new.
argument-hint: "[the part that lost you, or the term you do not know]"
disable-model-invocation: true
---

# WTF

The reader lost the thread on your last message. Give it back in a form they can act on, without asking them to re-read the original.

1. **Find the sticking point.** `$ARGUMENTS` names it; with no arguments, the whole last message is the target. Say in one line what you are restating.
2. **Restate in the register.** Invoke the `write-simply` skill (via the Skill tool) and use its compact prose register. One line of context, then the point in one sentence that stands alone, then at most five short beats. Keep the real terms the reader needs to search or discuss the topic; define each in **bold** the moment it is used.
3. **Draw it when the shape is the point.** A flow, a call path, a file layout, a before-and-after: draw a Mermaid diagram when the chat renders Mermaid, and an ASCII diagram otherwise. Keep it small: one idea, short labels. Chat only; no files, no HTML.
4. **Teach it when the concept is new.** If the reader does not know the underlying idea at all — not your message, the thing itself — invoke the `explain-simply` skill (via the Skill tool) on that concept and let it take over.
5.

Use plain language that’s easy to understand. The goal is to make your what you said as accessible as possible and keeping cogntive load as low as possible. A good guideline is to ask yourself if there are any acronyms or technical terms in your writing that some folks in your target audience won’t understand. If that’s the case, either swap them for simpler language, or make sure they’re defined in your document.

Keep it concise
Document only necessary information. Trying to cover every possible edge case will overwhelm your readers. Instead, write text that help the vast majority of readers get started, understand core concepts, and use your project.

Done means: the reader can act on the restatement alone. Stop there; no summary, no menu of next topics.
