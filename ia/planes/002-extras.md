# Extras implementation plan

> Execution stays in this session. Do not dispatch a subagent per task. Follows `001-catalog.md`. This plan covers only what the catalog stories still leave open.

**Goal:** Close the two extras that are still open: role and required-field tests, and a Compose healthcheck that calls `GET /health`.

**Architecture:** Tests call the public use case and the catalog guard. They do not boot Nest or PostgreSQL. Compose builds the API image, waits until Postgres is healthy, then treats `GET /health` as the API healthcheck. The host workflow (`npm run start:dev` against `127.0.0.1`) stays for development. The container overrides `DATABASE_URL` to the Compose hostname `db`.

**Tech stack:** Jest already in `api/`. Docker Compose already at the repository root. Node 22 in the API image. No new library.

---

## Already done

HU-01 through HU-04 are in the code. HU-E3 reloads subcategories and clears the previous choice when the category changes. `GET /health` already returns `{ "api": "ok", "database": "ok" }`.

## Task 1 — Required fields and the manager write

**Files:**
- Modify: `api/src/modules/catalog/application/use-cases/products.spec.ts`
- Create: `api/src/modules/catalog/infrastructure/adapters/http/catalog-auth.guard.spec.ts`
- Modify: `README.md`

- [x] Extend the create test so a blank `upcCode`, `categoryCode`, or `subCategoryCode` throws `"<field> es obligatorio"`.
- [x] Add a guard test: a manager `POST /products` throws `"No autorizado para modificar el catálogo"`; a manager `GET /products` is allowed; an admin `POST /products` is allowed.
- [x] Document `cd api && npm test` in the README.
- [x] Run `npm test` and read the exit code.
- [x] Commit: `test(catalog): cover required fields and manager writes`

## Task 2 — Healthcheck

**Files:**
- Create: `api/Dockerfile`
- Create: `api/.dockerignore`
- Modify: `docker-compose.yml`
- Modify: `README.md`
- Modify: `ia/README.md`

- [x] Image: Node 22, `npm ci`, `prisma generate` with a placeholder `DATABASE_URL`, `npm run build`, then `prisma migrate deploy` and `node dist/src/main.js`.
- [x] Compose service `api` depends on `db` healthy, publishes port 3000, sets `DATABASE_URL` to `db`, and healthchecks `GET http://127.0.0.1:3000/health`.
- [x] Document that `docker compose up -d` starts the database and the API, and that the API healthcheck is that endpoint. Do not run `npm run start:dev` on port 3000 while the container is up.
- [x] Build and confirm the API service becomes healthy.
- [x] Commit: `build(api): healthcheck the catalog API from compose`

## Out of this plan

Publishing the public repository is the delivery step after these two commits. It needs the host account and is not a code change.
