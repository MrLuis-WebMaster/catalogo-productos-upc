# Product list plan

> Same session. No new library. Follows `003-screens.md`. `GET /products` answers the page. The screen does not filter the full catalog.

**Goal:** A row opens the product. The operator can search, filter by category and subcategory, sort columns, and move through pages with a chosen page size.

**Kept:** Create, edit, delete, and the manager's read-only view. Dates stay stored text. Sort uses the same reading as the table, including `15/03/2026 10:00` and `2026-02-30`.

## Order

1. `queryProducts` in the catalog domain. The hook holds the query. The screen does not fetch.
2. Filters and page size use the shared field. The table headers sort. The pager uses the shared button.
3. Prove in the browser: row opens detail, search narrows, sort flips, page size and next page move.

## Checks

- [ ] Row click and Enter open the detail.
- [ ] Search, category, subcategory, sort, page, and page size work together.
- [ ] Manager still has no create, edit, or delete.
