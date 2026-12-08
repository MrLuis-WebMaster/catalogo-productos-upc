# List, dates, and the screen

The operator asked why the catalog shows two date forms, then asked for a row that opens the product, plus search, filters, sort, pagination, and a page size. They then asked for that behavior on the backend as well.

Kept: both stored writings. `GET /products` searches, filters, sorts, and pages them. The screen calls that endpoint and opens a row.

Discarded: a second filter in the browser, and turning the stored text into one database timestamp.
