# AI log

Cursor drafted the catalog plan in `planes/001-catalog.md`. The plan keeps one session executing each slice, confirms library APIs with Context7 at implementation time, and does not split tasks across agents.

What was kept: the slice order, the two ADRs, and the file map. What was discarded: generating the NestJS and Next.js source inside the plan, because those APIs are checked against current docs when the slice is written.

During implementation the record id stayed an autoincrement integer, the file id stayed in `sourceId`, and the database host in `.env` stayed `127.0.0.1` so Prisma reaches the published port. The create and update handlers persist the product fields only; the access token stays out of the row. `npm run load` builds and runs `dist/src/load.js`.
