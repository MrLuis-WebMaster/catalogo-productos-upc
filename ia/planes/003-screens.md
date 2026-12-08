# Screen correction plan

> Same session as the catalog plan. No subagent per task. No new library. This pass corrects the slice 5 screens. It does not open health, search, or a new flow. It follows `002-extras.md` and does not reuse that number.

**Visual:** Linear's product surface. Inter, near-black canvas, hairline borders, one indigo accent. Dates and times render as `DD mmm YYYY, HH:mm` in Spanish (24 h). An impossible source date such as 30 feb stays in that shape. The stored text is unchanged.

**Goal:** An operator can tell what the catalog is doing, read a product in catalog language, and recover from a dialog with the keyboard. Admin still creates and deletes. Manager still cannot.

**Kept from the spec:** Validation text stays `upcCode es obligatorio`, `upcCode ya existe`, and `subCategoryCode no pertenece a la categoría`. Dates stay the stored text. Roles still go through `canMaintainCatalog`. Screens still do not fetch. A use case still does not import React.

## What is wrong

- The detail dialog prints raw keys (`upcCode`, `addedBy`) instead of catalog labels.
- Loading, empty, and saved look the same: a blank table or silence.
- The dialog has no name, no Escape, and no return of focus. Buttons sit under a 44px target and show no focus ring.
- The last column header is empty. Subcategory can be chosen before a category.
- `Nuevo producto` does not close an open detail, so two dialogs can exist together.
- Color lives as raw Tailwind utilities in each file. The kit has no tokens.

## Order

1. Tokens in `web/src/shared/ui/tokens`. Primitives read them. Screens stop picking a second palette.
2. Primitives: button target and focus, field error wiring, banner status, dialog name, Escape, scroll, and focus return. One dialog entrance. Reduced motion keeps it still.
3. Hook state only: loading, saving, and a status sentence. Login disables Entrar while the request runs.
4. Screens compose those primitives. Remove the label sitting above each title. Detail lists every product field with a catalog label. Table has an Acciones header and an empty sentence that is not shown while loading.
5. Prove in the browser: admin signs in, sees the list, creates a product, deletes it; manager signs in and create, edit, and delete are absent.
6. Update this file's checks and `ia/README.md` in the same commit: `fix(web): show catalog status, labels, and focus`.

## Checks

- [ ] Tokens and primitives are the only new visual patterns.
- [ ] Admin: sign in, list, create, delete.
- [ ] Manager: list and detail, no write actions.
- [ ] Validation sentences unchanged.
