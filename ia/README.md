# AI log

Cursor drafted the catalog plan in `planes/001-catalog.md`. The plan keeps one session executing each slice, confirms library APIs with Context7 at implementation time, and does not split tasks across agents.

What was kept: the slice order, the two ADRs, and the file map. What was discarded: generating the NestJS and Next.js source inside the plan, because those APIs are checked against current docs when the slice is written.

During implementation the record id stayed an autoincrement integer, the file id stayed in `sourceId`, and the database host in `.env` stayed `127.0.0.1` so Prisma reaches the published port. The create and update handlers persist the product fields only; the access token stays out of the row. `npm run load` builds and runs `dist/src/load.js`.

The first screens put the HTTP client inside catalog and compared the role as a raw string inside one large component. That was discarded. The client and the session now live in `web/src/shared/infrastructure`, and the role type lives in the shared kernel of each app.

The catalog screen, its dialogs, and its hook then sat together in `infrastructure/` with no application use cases. That was discarded. Each web context now has `domain/`, `application/`, and `infrastructure/screens`, `infrastructure/components`, and `infrastructure/hooks`. The project rules name that tree.

The API catalog then kept every use case and both ports in `application/products.ts`, and left controllers and Prisma stores loose in `infrastructure/`. Putting the adapter directly in `infrastructure/http` or `infrastructure/persistence`, and the use case directly in `application/`, was discarded too: those folders did not show the role. Both apps now keep ports in `application/ports/`, one use case per file in `application/use-cases/`, and adapters in `infrastructure/adapters/http`, `persistence`, `files`, or `tokens`. Screens, components, and hooks stay beside `adapters/`. A use case is not split into command, handler, and result files.

The remaining extras asked for a role permission test and for Compose to call `GET /health`. The required-field and manager-write tests were added, and the API image healthcheck requests that endpoint. Containerizing the whole API was kept because a healthcheck needs a service that is actually serving it. A side container polling the host port was discarded.

The catalog screens then printed raw field keys, shared one silent empty state, and left dialogs without a name or Escape. That was discarded. Labels, status, and focus now live in the shared kit, and color comes from `web/src/shared/ui/tokens`. Validation sentences and the role check stayed as they were.
