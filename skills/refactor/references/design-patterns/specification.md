# Specification

Describe a query or a rule as a named object, so it can be discussed, tested and reused apart from the code that runs it.

## The problem it solves

An application needs many slightly different queries: these products, filtered like this, sorted like that, page 3 of 20 per page. The open question is where that filtering, sorting and paging logic should live.

- Put it in the callers, and the same query expression is copied into controllers and services.
- Put it in the [Repository](repository.md), and the repository grows a new method for every variation.

Domain-Driven Design offers the Specification as one answer. A specification is an object that describes a query. It does not run the query. The repository does that.

## Participants

- **Specification.** An object that holds the description of what to fetch. At a minimum this is the criteria, meaning the condition a record must meet. It usually also says which related data to load.
- **Concrete specification.** One named query. It takes whatever parameters it needs and builds the description from them.
- **Repository.** The object that reads from the data store. It has a method, typically a `list` variant, that accepts any specification and returns the matching results.

## How a call flows

1. A caller wants page 2 of the products that match a search term. It creates a paged-product specification from three parameters: page size, page number and filter.
2. It passes the specification to the repository's list method.
3. The repository reads the criteria and the related-data instructions from the specification, builds the real query for its data store, runs it and returns the results.

The caller never writes query code, and the repository never learns what a "paged product search" is. It only knows how to apply a specification.

A second example: a basket-with-items specification that finds one shopping basket and loads its items with it. It can be created from the basket's ID or from the ID of the buyer who owns the basket. Either way the items come back in the same query.

## Benefits

- **It has a name.** "Basket with items" is something a team can talk and reason about. A loose pile of filter expressions is not.
- **It can be tested alone.** A unit test can check a specification without a database.
- **It can be reused.** The same specification serves a web page, an API endpoint and any service that needs that behaviour.
- **It can describe the shape of the result.** A specification can say which related data to include, so a query returns exactly what the caller needs in one go.
- **Lazy loading becomes unnecessary.** [Lazy Load](lazy-load.md) fetches related data later, when it is first touched. In a web application that causes extra, hard-to-see queries per request and is a bad idea. A specification that loads the right data up front removes the need.
- **Repositories stay small.** The query details sit in the specifications, not in a growing list of repository methods.

## Parts of a typical implementation

The well-known .NET version, from Microsoft's eShopOnWeb sample, has these pieces:

- A generic specification contract with three members: the criteria, a list of typed "include" instructions for related data, and a list of include instructions written as text. The text form exists to reach children of children, such as the product of each item in a basket.
- A base type that stores those three things and offers helper methods for adding includes. A concrete specification is then only a constructor that passes its criteria up and adds its includes.
- A generic repository method that starts from the full set of an entity type, applies every include, applies the criteria and then runs the query.

One detail deserves attention. Returning a lazily evaluated query object from a repository is discouraged, because the caller can keep changing the query and data-store concerns leak out. Building the query step by step *inside* the repository is fine, provided the repository runs it before returning. The method above does this: it stacks up the includes, then executes with the criteria as its last step.

In .NET the Ardalis.Specification package provides this structure ready-made, including support for Entity Framework.

## Combining rules

The pattern is also used for business rules held in memory. A specification then answers one question: does this candidate satisfy me? Such specifications can be joined with *and*, *or* and *not* into larger rules. The Python example below shows that form.

## When it is not worth it

For a handful of simple, single-use queries, one clearly named repository method per query is easier to follow. Specifications pay off when queries repeat across callers, when they vary by parameters, or when the repository has started to fill up with near-duplicates.

Related: [Repository](repository.md), [Lazy Load](lazy-load.md), [Unit of Work](unit-of-work.md), [Rules Engine](rules-engine.md), [Don't Repeat Yourself](../principles/dont-repeat-yourself.md), [Persistence Ignorance](../principles/persistence-ignorance.md)

Example: [Python](../python-patterns/patterns/behavioral/specification.py), the in-memory rule form: specifications with `is_satisfied_by` that combine through and, or and not. It does not show the repository query form.

Source: <https://deviq.com/design-patterns/specification-pattern/>
