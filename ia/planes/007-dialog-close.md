# Dialog close

> Follows `005-admin-shell.md`.

The shared dialog already closed on a click outside the panel and on Escape. It had no X. The product detail added **Cerrar**. The product form and the delete confirmation added **Cancelar**.

**Kept:** the backdrop click, Escape, and the actions that change the catalog: Editar, Eliminar, and Guardar. The X lives once, on the shared dialog, as an SVG with the accessible name Cerrar. The first field of a form still takes focus; the X does not.

**Discarded:** a second close button on each dialog, and a text glyph standing in for the icon. Cancelar only dismissed the dialog, so it left with Cerrar.

**Check:** an admin opens a product, closes it with the X, opens it again and closes it with a click outside, opens Nuevo producto and sees only Guardar, and opens Eliminar and sees only the confirm action plus the X.
