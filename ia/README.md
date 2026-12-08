# AI log

Slices, plans, and ADRs run in order and do not skip a number. A prompt file exists when a request changed the design. Slices 003 and 005 have no prompt file: those passes were not opened by one.

| Slice | Plan | Prompt |
|---|---|---|
| 001 | [planes/001-catalog.md](planes/001-catalog.md) | [prompts/001-execution-plan.md](prompts/001-execution-plan.md) |
| capas | the folder move after 001 | [prompts/005-layers.md](prompts/005-layers.md) |
| 002 | [planes/002-extras.md](planes/002-extras.md) | [prompts/006-extras.md](prompts/006-extras.md) |
| 003 | [planes/003-screens.md](planes/003-screens.md) | — |
| 004 | [planes/004-list.md](planes/004-list.md) | [prompts/002-list.md](prompts/002-list.md) |
| 005 | [planes/005-admin-shell.md](planes/005-admin-shell.md) | — |
| 006 | [planes/006-login-ux.md](planes/006-login-ux.md) | [prompts/003-login-reveal.md](prompts/003-login-reveal.md) |
| 007 | [planes/007-dialog-close.md](planes/007-dialog-close.md) | [prompts/004-dialog-close.md](prompts/004-dialog-close.md) |

ADRs, in order: [0001](../docs/adr/0001-keep-every-source-row.md), [0002](../docs/adr/0002-client-supplied-signing-secret.md), [0003](../docs/adr/0003-page-the-product-list.md). The panel is recorded in [DESIGN.md](../DESIGN.md).

Cursor drafted the catalog plan in `planes/001-catalog.md` from `prompts/001-execution-plan.md`. The plan keeps one session executing each slice, confirms library APIs with Context7 at implementation time, and does not split tasks across agents.

What was kept: the slice order, the two ADRs, and the file map. What was discarded: generating the NestJS and Next.js source inside the plan, because those APIs are checked against current docs when the slice is written.

During implementation the record id stayed an autoincrement integer, the file id stayed in `sourceId`, and the database host in `.env` stayed `127.0.0.1` so Prisma reaches the published port. The create and update handlers persist the product fields only; the access token stays out of the row. `npm run load` builds and runs `dist/src/load.js`.

The first screens put the HTTP client inside catalog and compared the role as a raw string inside one large component. That was discarded. The client and the session now live in `web/src/shared/infrastructure`, and the role type lives in the shared kernel of each app.

The catalog screen, its dialogs, and its hook then sat together in `infrastructure/` with no application use cases. That was discarded. Each web context now has `domain/`, `application/`, and `infrastructure/screens`, `infrastructure/components`, and `infrastructure/hooks`. The project rules name that tree.

The API catalog then kept every use case and both ports in `application/products.ts`, and left controllers and Prisma stores loose in `infrastructure/`. Putting the adapter directly in `infrastructure/http` or `infrastructure/persistence`, and the use case directly in `application/`, was discarded too: those folders did not show the role. Both apps now keep ports in `application/ports/`, one use case per file in `application/use-cases/`, and adapters in `infrastructure/adapters/http`, `persistence`, `files`, or `tokens`. Screens, components, and hooks stay beside `adapters/`. A use case is not split into command, handler, and result files. The prompt is `prompts/005-layers.md`.

The remaining extras asked for a role permission test and for Compose to call `GET /health`. The required-field and manager-write tests were added, and the API image healthcheck requests that endpoint. Containerizing the whole API was kept because a healthcheck needs a service that is actually serving it. A side container polling the host port was discarded. The plan is `planes/002-extras.md`. The prompt is `prompts/006-extras.md`.

The catalog screens then printed raw field keys, shared one silent empty state, and left dialogs without a name or Escape. That was discarded. Labels, status, and focus now live in the shared kit, and color comes from `web/src/shared/ui/tokens`. Validation sentences and the role check stayed as they were. The plan is `planes/003-screens.md`.

Search, category, sort, and page size stay on `GET /products`. The use case pages the stored rows, including both date texts, and the screen renders that page. A second filter in the browser was discarded. That contract is [ADR 0003](../docs/adr/0003-page-the-product-list.md). The plan is `planes/004-list.md`. The prompt is `prompts/002-list.md`. The project README now states the environment variables, the list query, and the assumptions, which is what the test asks of the delivery.

The catalog screens then sat as a single column. That frame was replaced by an admin shell: an indigo rail, a top bar, and a home at `/inicio`. The home counts products, categories, and subcategories from the existing list endpoints and leads with the latest modification. Sales or stock figures were discarded because the catalog does not have them. Context7 did not answer for Next.js `Link` on this pass; the navigation uses the App Router already installed in `web`. The plan is `planes/005-admin-shell.md`.

The login then kept the password masked, with no way to check a typo, and an empty submit used the browser’s own language. A control that existed only on that screen was discarded. Showing and hiding the password, and the Caps Lock note, live on the shared field, so any password input gets them. The screen asks for the usuario and the contraseña in Spanish, trims the usuario, and focuses the field named by the API. Reading Caps Lock from the focus event was discarded: React’s focus event has no `getModifierState` and the handler threw. The note is read from the keyboard event, or from the native event when that method exists. A second submit while the first is in flight is ignored. The plan is `planes/006-login-ux.md`. The prompt is `prompts/003-login-reveal.md`. No ADR: the behavior is a kit field, not a contract that is hard to reverse.

The dialogs then offered a second way out: Cerrar on the detail, and Cancelar on the form and on the delete confirmation. That was discarded. The prompt is in `prompts/004-dialog-close.md` and the decision is in `planes/007-dialog-close.md`. Cursor, with an Impeccable pass on the existing dialog, kept the backdrop click and Escape, and added one X on the shared dialog. Editar, Eliminar, and Guardar stayed, because they change the catalog rather than leave it. A text glyph for the X was discarded in favor of an SVG in the shared kit.

Saving a product then compared the UPC with the rows on the open page. Walking every page in the browser to repeat that check was discarded too. The API already looks up the code in the whole table and answers `upcCode ya existe`; the form shows that message on the field. The table stays paged. The Nest greeting at `GET /` was discarded with its controller, service, and tests; the catalog does not call that route. The prompt is `prompts/007-full-catalog-check.md`.
