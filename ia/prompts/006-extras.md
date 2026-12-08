# Close the extras

The operator asked to do everything the test asks, including the extras, and to write the plan before changing code.

Kept: tests for the required product fields and a manager write, `npm test` in the README, and a Compose healthcheck that calls `GET /health`. The plan is `planes/002-extras.md`.

Discarded: a side container that only polls the host port. The API image serves the endpoint the healthcheck calls.
