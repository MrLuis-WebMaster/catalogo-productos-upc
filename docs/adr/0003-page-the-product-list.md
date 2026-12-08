# Page the product list

## Context

The product file mixes date texts such as `2026-04-02T18:45:00Z` and `15/03/2026 10:00`, and it includes an impossible day. The operator needs to search, filter, sort, and move through pages. Returning every row from `GET /products` and filtering again in the browser would keep a second copy of those rules.

## Decision

`GET /products` reads `search`, `categoryCode`, `subCategoryCode`, `sort`, `direction`, `page`, and `pageSize`. It answers `{ items, total, page, pageSize, pageCount }`. The default page is 1 and the default size is 25. The allowed sizes are 10, 25, 50, and 100. Sort accepts the visible columns. Dates stay text. The use case orders both writings, including an impossible day. The screen renders that page.

## Consequences

A client that expected a bare array reads `items`. An unknown `pageSize`, `sort`, or `direction` is 400 and names the field. A page past the end is clamped. The stored date text does not change.
