---
name: ketchup
description: Catch the user up on what changed in this chat since their last message, then lay out every call waiting on them.
disable-model-invocation: true
---

# Ketchup

The user has been away from this chat. Catch them up on what changed since the last message they wrote before `/ketchup`, so they understand each change and not only where it stands. Then lay out every **call** waiting on them. Notifications and subagent results are not their messages. Assume they remember their last message and nothing after it.

Write in the voice of [`/wtf`](../wtf/SKILL.md), for this task: plain words and short sentences, like one person catching up another. Say what changed for the user and leave out how you did it: "the tests pass", not "CI is green". Include a hash, file path, command, build number or test count only when the user needs it to act. Call each PR, branch or agent by a name the user would know. Give a fact the context it needs to make sense, or leave the fact out.

Done means: the user can make every waiting call from your reply alone.

## 1. Gather what changed

This turn is read-only. Work from what you already have; code, apps, jobs and posts stay as they are.

Collect your own work since that message, reports from subagents, and messages from anyone else in this chat. Check the current state of each PR, CI run or agent this chat touched. Check each number you will show against the facts it comes from, and say so when you correct one.

A **call** is a decision or step only the user can take: a product choice, an approval, an irreversible action, access you lack. Gather every call still waiting, including one raised before their last message. Two things stay out:

- Work you can still do yourself.
- A step the user did not ask for and the work does not need. If it is irreversible and waiting on the user, give it one line and no visual.

Report only calls that exist. A reply with no calls is complete.

One call can cover many **items**, such as each PR in a set awaiting merge. For each item, collect its link, what it changes for users, your pick, the evidence behind your pick, and its risk. Write "unknown" for a fact the call needs and you lack. Link only what exists.

## 2. Write the reply

Spend words on the calls, not on the story. Keep what happened under 100 words, not counting visuals, and shorter when less happened. Leave out work that changed nothing for the user. Give each item about 30 words. The reply grows with the number of items: two need well under 150 words in all, thirty need far more. Every item keeps its own lines: a count never stands in for the list, and a link never stands in for an item.

Write the reply in this order:

1. **Opening.** One short sentence that names what waits on the user, or says nothing does. If nothing happened and nothing waits, say so and stop.
2. **Visuals.** The screenshots and videos the work produced, then any diagram that explains a change. See [Visuals](#visuals).
3. **Summary.** One short bullet per thing the user asked for: what came of it, and whether it is done, still running, failed or not checked. Write each line the way you would say it out loud: "Search was slow from a missing index", not "Search review: done". Name any bug found and fixed on the way. Each line stays true when read alone. Something that still waits on the user is not done. Leave out anything the calls say.
4. **Notes.** At most three short lines that change what the user knows or must do, then one line naming any work left that you can do yourself.
5. **Calls.** See below.

### Calls

Ask the call the user owns, such as merge, approve or pick, and give your pick. Your pick includes a step you would take first, anything that must happen first, and anything that cannot be undone. Give the number or link of each PR, issue or agent the call is about.

Fit the shape to the call:

- **One item.** One bullet: the call, your pick, what it changes for users, the evidence behind your pick, and its risk. Name the item once.
- **Items that share a call.** Write the call and your pick once. Then give each item its own bullet, riskiest first: its link and name, what it changes for users, the evidence, and its risk. Name an item's pick only where it differs from the call's.
- **A choice between options.** Give every option the work weighed, each with what it gets the user and what it costs, and the current state when there is one. Those costs are the call's risk. When screenshots show the options, write each option's gain and cost under its screenshot.

Give each item's risk even when it is low: "Low risk: only the colors change." Say what waiting costs only when it is more than a delay, such as a deadline or lost data.

## Visuals

A visual is a screenshot, a video or a Mermaid diagram. A Markdown table is text, even with before and after columns.

**Screenshots and videos.** When a change is visible on screen, embed inline every screenshot and video the work produced. A visible change that has none gets "No screenshot yet" on its summary line, with what changed on screen. Show only screens you captured.

**Mermaid.** Draw a diagram when the shape is easier to grasp as a picture than as sentences. Write it as a fenced `mermaid` block; it renders in the user's session.

| To show | Use |
| --- | --- |
| How a design or system works | `flowchart`, `sequenceDiagram`, `stateDiagram-v2` |
| A PR stack or dependency chain, with each PR's state | `gitGraph`, `flowchart` |
| A before and after of a fix | `flowchart` with `:::red` removed, `:::orange` changed, `:::green` added |
| Options side by side | `flowchart` with one `subgraph` per option |
| Numbers | `xychart-beta`, `pie` |

Draw things that connect. A status list, a list of calls, and boxes with nothing between them stay as text.

Keep each diagram small enough to read at a glance: at most six boxes, with at most eight words in each. Write labels as plain words a person would say, not tags like "Tests: pass". A fact that needs a sentence belongs in the text.

Every number in a diagram comes from a fact you checked. Each fact appears once, in the text or in one visual.
