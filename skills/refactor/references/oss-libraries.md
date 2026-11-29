# Library catalog

A seed of replacement candidates. None is vetted for your project. Load only the files for the ecosystems in scope:

- Python: [standard library and packages](oss-python.md).
- JavaScript and TypeScript: [web platform and packages](oss-javascript.md).
- Any other ecosystem: look at the project's own helpers, its standard library, its platform and its declared dependencies. A language with no catalog file can still have candidates.

## Selection order

1. The canonical implementation already in the codebase.
2. The standard library or the platform.
3. A dependency the project already declares.
4. A new package, when the OSS topic's comparison shows a net benefit.

A package that is installed only because another package needs it is undeclared. Importing it directly makes it a new dependency.

Check a copied upstream vocabulary (enums, schemas, status codes) against the authoritative version. Drift there is probably a bug, so report it as a behaviour change.

## Adding to the catalog

A review reports candidates. Edit the catalog itself only when the user asks.

Group entries by ecosystem and purpose. Each names the package, the machinery it retires and its essential constraints. Update an existing entry before adding a second one for the same package.
