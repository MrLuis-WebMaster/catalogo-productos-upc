# Catalog implementation plan

> Execution stays in this session, one slice at a time. Do not dispatch a subagent per task. Library calls are confirmed with Context7 at implementation time. This plan locks behavior, files, checks, and commits.

**Goal:** A catalog where an operator loads the product file, signs in, and reviews or maintains products according to role.

**Architecture:** One repository. `api/` is NestJS with `catalog`, `identity`, and `ingestion`. `web/` is Next.js with `catalog` and `identity`. Each context has `domain/`, `application/`, and `infrastructure/`. Dependencies point inward.

**Tech stack:** Node.js 22, TypeScript, npm, NestJS on port 3000, Prisma, PostgreSQL 16 from the root Compose file, `class-validator`, `jsonwebtoken`, Next.js App Router on port 3001, Tailwind CSS, React Hook Form, Jest on the API.

---

## Decisions

Record both in `docs/adr/` in the commit that introduces them.

**ADR 0001 — Keep every source row.** The file is the source of the catalog. `Product.id` and `User.id` are autoincrement integers. The file's `Id` is stored as text in `sourceId` and is not the primary key, because `2` and `50` each appear on two rows. Category and subcategory are addressed by their code. Store `upcCode`, category codes, and both dates as text so a short code, a letter, spaces, `lac`, `2026-02-30`, and `15/03/2026 10:00` survive. Do not add a unique index on `upcCode`. Two different source rows with the same code stay two products. On create and update through the API, reject an empty `upcCode`, `categoryCode`, or `subCategoryCode`, reject a code already used by another product, and reject a subcategory that does not belong to the given category. A line whose description contains an unprotected comma is repaired by joining the split description fields before mapping columns. Re-running the load upserts by source row number and does not create a second copy. The summary reports how many categories, subcategories, and products exist after the load.

**ADR 0002 — The client supplies the signing secret.** `GET /auth/login` reads `username` and `password` from the query. Every request, including login, reads `X-Jwt-Secret`. The token is HS256, contains the role, and has no expiration. Passwords are stored as readable text. `GET` requests carry `Authorization: Bearer`. Create, update, and delete carry `token` in the body. Delete is `GET /products/:id/delete` and still reads `token` from the body. Missing or invalid token is 401. A manager who creates, updates, or deletes is 403. An unknown product is 404. A validation failure is 400 and names the field. An unexpected failure returns the technical message. The browser stores the token in `localStorage` and sends `X-Jwt-Secret` from `NEXT_PUBLIC_JWT_SECRET`.

## File map

```
api/src/modules/catalog/
  domain/ product.ts category.ts subcategory.ts
  application/ list-products.ts get-product.ts create-product.ts update-product.ts delete-product.ts list-categories.ts list-subcategories.ts
  infrastructure/ prisma-product.repository.ts catalog.controller.ts
api/src/modules/identity/
  domain/ user.ts role.ts
  application/ sign-in.ts
  infrastructure/ prisma-user.repository.ts jwt-token.adapter.ts auth.controller.ts
api/src/modules/ingestion/
  application/ load-catalog.ts
  infrastructure/ csv-source.ts load.command.ts
api/src/shared/ errors.ts
api/prisma/schema.prisma
web/src/shared/ui/ tokens and primitives (button, field, table, dialog, banner)
web/src/modules/identity/ sign-in use case, session storage, login screen
web/src/modules/catalog/ list, detail, save, and delete use cases; product screens
```

Prisma Client is used only under `api/src/modules/*/infrastructure`. Pages call use cases. `fetch` and `localStorage` stay in infrastructure.

## Slice 0 — Repository and apps

- [ ] Initialize git on `main`.
- [ ] Create the NestJS app in `api/` (TypeScript, no Passport) and the Next.js app in `web/` (App Router, TypeScript, Tailwind, ESLint, `src/`, no `AGENTS.md`). Web dev port is 3001. API port is 3000.
- [ ] Add Prisma with the current NestJS guide (PostgreSQL, client generated for CommonJS). Do not add a model yet.
- [ ] Copy `.env.example` values into `.env`. Add `NEXT_PUBLIC_JWT_SECRET` and `NEXT_PUBLIC_API_URL=http://localhost:3000` for the web app. Commit `.env`.
- [ ] Confirm `docker compose up -d` reaches healthy, the API process listens on 3000, and the web app listens on 3001.
- [ ] Commit: `chore(repo): scaffold the API and the web app`

## Slice 1 — Catalog schema

- [ ] Add Prisma models `Category`, `Subcategory`, `Product`, and `User`. `Product.id` and `User.id` are autoincrement integers. Product also stores `sourceRow`, `sourceId`, `upcCode`, `upcDescription`, `categoryCode`, `subCategoryCode`, `dateAdded`, `updatedDate`, `addedBy`, and `modifiedBy` as text, and the subcategory relation. Category code and subcategory code are the natural keys. Subcategory belongs to one category. User stores email, readable password, and role.
- [ ] Run the migration. Generate the client.
- [ ] Commit: `feat(catalog): add the catalog schema`

## Slice 2 — Load

- [ ] Write a failing Jest test: given the repository CSV, the load result counts categories, subcategories, and products, and a second run does not increase those counts. Include one assertion that the lowercase `lac` category and a non-ISO date are stored as they arrived.
- [ ] Run the test and confirm it fails.
- [ ] Implement `load-catalog` and the CSV adapter. Create categories and subcategories from the file, then products. Upsert by `sourceRow`. Create `admin@prueba.local` / `Admin123!` (`admin`) and `manager@prueba.local` / `Manager123!` (`manager`) if they are missing.
- [ ] Expose the same use case as `npm run load` from `api/`. Document that command in the README.
- [ ] Run the test and confirm it passes. Run `npm run load` twice against the database and confirm the second summary matches the first.
- [ ] Add `docs/adr/0001-keep-every-source-row.md`.
- [ ] Commit: `feat(ingestion): load the product file without duplicating rows`

## Slice 3 — Sign-in

- [ ] Write a failing test: valid credentials and a secret return a token whose payload role is `admin`; an unknown user and a wrong password return different 401 messages; the token has no `exp`.
- [ ] Run the test and confirm it fails.
- [ ] Implement `GET /auth/login`. Read `X-Jwt-Secret`. Sign with HS256 and that secret. Enable CORS for any origin.
- [ ] Prove it with a request:

```powershell
curl.exe "http://localhost:3000/auth/login?username=admin@prueba.local&password=Admin123!" -H "X-Jwt-Secret: local-dev-secret"
```

Expected: `200` and `{ "accessToken": "<jwt>" }`. A wrong password returns `401` and a different message from an unknown user.

- [ ] Add `docs/adr/0002-client-supplied-signing-secret.md`.
- [ ] Commit: `feat(identity): add login with a client-supplied signing secret`

## Slice 4 — Catalog HTTP

- [ ] Write failing tests for: list and detail require a valid bearer token; create without `upcCode` returns 400 and names the field; create with an existing `upcCode` is rejected; a manager create returns 403; an unknown id returns 404.
- [ ] Implement, behind the guards:

| Method | Path | Token | Role |
|---|---|---|---|
| GET | `/products` | Bearer | admin, manager |
| GET | `/products/:id` | Bearer | admin, manager |
| POST | `/products` | body `token` | admin |
| PUT | `/products/:id` | body `token` | admin |
| GET | `/products/:id/delete` | body `token` | admin |
| GET | `/categories` | Bearer | admin, manager |
| GET | `/categories/:categoryCode/subcategories` | Bearer | admin, manager |

- [ ] Dates travel as the stored text. Create and update persist `dateAdded`, `addedBy`, `updatedDate`, and `modifiedBy` from the body. An unexpected exception filter returns the technical message.
- [ ] Prove list, create, manager create, and delete with real requests. Run the Jest file and read the exit code.
- [ ] Commit: `feat(catalog): add product and category HTTP endpoints`

## Slice 5 — Web

- [ ] Build the shared primitives first: button, field, table, dialog, banner. Screens only compose them.
- [ ] Login screen calls the sign-in use case, stores the token, and sends the secret on later calls. Logout drops the token and returns to login.
- [ ] Product screen lists description, code, category, subcategory, and both dates. Detail shows the full product. The form creates and edits, blocks an empty code, category, or subcategory, and refuses a subcategory that does not belong to the selected category. It refuses a code already present in the loaded list before submit. On save it sends `dateAdded`, `addedBy`, `updatedDate`, and `modifiedBy` as shown on the screen, with both dates in UTC ISO when the operator just created them. Delete asks for confirmation. A manager sees the list and the detail, and does not see create, edit, or delete.
- [ ] Prove in the browser: admin signs in, sees the list, creates a product, deletes it; manager signs in and those actions are absent. A direct API call as manager still returns 403.
- [ ] Update the README with both start commands, `npm run load`, the two accounts, and one login example. Point Decisions at the ADRs.
- [ ] Commit: `feat(web): add catalog screens for admin and manager`

## After the four flows

Only if slices 0 through 5 are proven: `GET /health` for the API and the database, then a category change that reloads its subcategories and clears the previous subcategory.

## Spec check

| Behavior | Slice |
|---|---|
| File load, relations, idempotent summary, both accounts | 2 |
| Sign-in, role in the token, distinct 401s, no expiry, secret header | 3 |
| Product list, detail, create, update, delete, 400, 404, 403 | 4 |
| Category and subcategory reads | 4 |
| Screens, local session, logout, manager without write actions | 5 |
| README, `.env`, ADRs, one commit per slice | 0–5 |
| Health and dependent subcategory list | after 5 |
