# Keep the UPC check on the API

The operator asked to close the gap where a new UPC was compared only with the open page, and then asked why that check was not on the back.

Kept: one lookup of the code in the whole product table, inside create and update. The form shows `upcCode ya existe` on the UPC field. The table stays paged.

Discarded: downloading every product page in the browser to repeat the same rule. Also discarded: the Hello World controller, its service, and the tests that only asserted that greeting.
