# Layers, use cases, ports, and adapters

The operator looked at `application/products.ts` and asked where the DDD layers were, because use cases, ports, and adapters were not visible. They asked what the professional, scalable shape is, and said it applies to the frontend and the backend. They then asked where the adapters are, and that use cases belong in a folder. The same rule had to be written into the project guidance.

Kept: `domain/`, `application/ports/`, `application/use-cases/`, and `infrastructure/adapters/` in both apps. Screens, components, and hooks stay beside `adapters/`.

Discarded: one file holding every catalog use case and both ports, loose adapters in `infrastructure/`, and splitting a use case into command, handler, and result files.
