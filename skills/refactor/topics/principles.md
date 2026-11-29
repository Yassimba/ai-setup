# Principles review

Which design principles does this code break, and what does each break cost a maintainer?

Read the [review contract](../references/review-contract.md) and the [principle index](../references/principles/README.md). Open a principle's file when the code touches it.

## Check

Hold the code, or the target design, you were given against every principle in the index's Code design, SOLID and Architecture groups.

- A break is a finding when it adds cognitive load: a concept a maintainer must hold in mind, a change that must be made in several places, a state that should be impossible.
- Cite the principle by file, the lines or design elements that break it, and the load it adds.
- When two principles pull apart (Don't Repeat Yourself against the Fairbairn Threshold, YAGNI against Open-Closed), choose the side that leaves a maintainer less to understand, and name the trade.
- The Lean and Learning groups describe how a team works. Raise one only where its statement bears on this code.

## Completion

Every principle in the Code design, SOLID and Architecture groups is accounted for: broken with a finding, upheld, or not applicable to this scope.
