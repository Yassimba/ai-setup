# README

A README is a landing page: it says what the project is and sends the reader on. Apply every rule in `SKILL.md`.

## Steps

1. **Read the repo.** Learn from the code, the scripts and any existing README what the project does, how to install and run it, and who uses it. Ask the user only what the repo can't answer: who reads this, and what to highlight.
2. **Pick the type** from **Types**, by who reads it. Ignore the hosting and the license. Ask when two types fit.
3. **Write, or edit in place.**
   - New README: write its type's sections, in the order readers ask: what it is, whether it is for them, the shortest path to "it works".
   - Existing README: keep its structure and voice. Change only the sections that are stale, missing or wrong for the type.
   - Review: list each mismatch with the repo, then fix it.
4. **Verify.** Done when every line passes **True to the repo** in `SKILL.md`.

## Types

- **OSS**: users and contributors who have never seen the project.
- **Personal**: future you, and people looking at your portfolio.
- **Internal**: teammates and new hires.
- **Config** (dotfiles, a script folder, a config directory): future you, confused.

| Section                               | OSS      | Personal | Internal | Config |
| ------------------------------------- | -------- | -------- | -------- | ------ |
| Name and description                  | Yes      | Yes      | Yes      | Yes    |
| Badges                                | Yes      | Optional | No       | No     |
| Installation                          | Yes      | Yes      | Yes      | No     |
| Usage with an example                 | Yes      | Yes      | Yes      | Brief  |
| What's here (each path, its purpose)  | No       | No       | No       | Yes    |
| Why this setup                        | No       | No       | No       | Yes    |
| How to extend                         | No       | No       | Optional | Yes    |
| Tech stack with why, what I learned   | No       | Yes      | No       | No     |
| Owning team and on-call               | No       | No       | Yes      | No     |
| Each env var and where to get it      | No       | No       | Yes      | No     |
| Architecture, as a diagram            | Optional | No       | Yes      | No     |
| Deployment, runbooks, troubleshooting | No       | No       | Yes      | No     |
| Contributing                          | Yes      | Optional | Yes      | No     |
| License                               | Yes      | Optional | No       | No     |
| Gotchas                               | Optional | Optional | Yes      | Yes    |
| Last reviewed (a date)                | No       | No       | Optional | Yes    |

## Rules

- **Put a fact in every section**, from the repo or the user. Leave out a section with nothing to say, Features, Roadmap and Acknowledgments included.
- **Point each badge at something that exists**: a CI workflow, a published package, a license file.
- **Set "Last reviewed" to today** when you review a README that has it.
