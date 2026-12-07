# Keep every source row

## Context

The product file is the source of the catalog. Some rows repeat an id, repeat a UPC, or carry a code or date that is not a clean 12-digit number or an ISO timestamp.

## Decision

`Product.id` and `User.id` are autoincrement integers. The file id is stored in `sourceId` and is not the primary key. UPC, category codes, and both dates are stored as text. There is no unique index on `upcCode`. A second load upserts by source row number. Creating or updating through the API still rejects an empty code, a UPC already used by another product, and a subcategory that does not belong to the category.

## Consequences

Historical rows stay in the catalog, including values that would not pass a new-product check. New products go through that check.
