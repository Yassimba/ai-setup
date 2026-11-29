# OSS review

What machinery can we stop owning?

Read the [review contract](../references/review-contract.md) and the [library catalog](../references/oss-libraries.md), and from the catalog only the files for the languages in scope. For a whole repository, follow the [OSS scan](../references/oss-scan.md).

A **mechanism** is custom code that does a job a library, the standard library or the platform also does.

## 1. Inventory

Read the manifests and lockfiles of the packages in scope. Note the declared dependencies and their installed versions, the runtimes the project supports, and the helpers the codebase already has.

## 2. Compare

For each mechanism, pick a replacement in the catalog's selection order. Then compare what the two do, from the replacement's documentation or source at the installed version: inputs, outputs, errors, ordering, cancellation, resource lifetime, and the runtimes it supports.

Count the adapter and the migration against the code deleted. For a new dependency, also check its maintenance, licence, security record, transitive weight and runtime cost.

Propose a swap when it keeps what callers see and leaves less to own. Keep the custom code when domain rules, error recovery or its small size favour it. A swap that changes what callers see is a behaviour change under the contract.

## 3. Catalog candidates

List every package you propose that the catalog lacks, as `package — machinery it retires`, with its version constraints.

## Completion

Every mechanism in scope is accounted for: proposed, kept with its reason, or unresolved.
