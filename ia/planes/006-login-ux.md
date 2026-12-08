# Login field plan

> Same session. No new library. The shared field owns the password behavior. The login screen only composes it. Follows `005-admin-shell.md`.

**Goal:** The operator can read the password they typed, notice Caps Lock, and see a Spanish sentence when the usuario or the contraseña is missing. A failed sign-in keeps what they typed and focuses the field the API names.

**Kept:** Accounts, roles, and `GET /auth/login` stay as they are. The rail and the route `/inicio` stay. Product validation sentences stay.

## What was wrong

- The password could not be shown.
- An empty submit used the browser's language.
- Caps Lock was silent.
- A focus handler called `getModifierState` on React's focus event and threw, so the password field broke on focus.

## Order

1. The shared field shows and hides `type="password"`, and notes Caps Lock from a keyboard event.
2. The login screen rejects an empty usuario or contraseña in Spanish, trims the usuario, and focuses the field the API names.
3. The sign-in hook ignores a second submit while one is in flight.
4. Prove in the browser: empty submit, reveal, wrong password, valid account.

## Checks

- [ ] Mostrar and Ocultar reveal the password and hide it again.
- [ ] An empty submit shows «Escribe el usuario.» and «Escribe la contraseña.»
- [ ] A wrong password shows the API sentence and keeps the typed password.
- [ ] A valid account reaches `/inicio`.
- [ ] Focusing the password does not throw.

## Discarded

- A password control that exists only on the login screen.
- An ADR. This is a kit field, not a contract that is hard to reverse.
- Reading Caps Lock from the focus event.
