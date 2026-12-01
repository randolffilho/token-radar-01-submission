# Token radar
Ranks protocols from a local snapshot using an illustrative valuation model and emits a board, dashboard data and dossier. Scores are not investment forecasts or promises of rewards.

Run with Node supporting native TypeScript:

```sh
node main.ts --input snapshot.json --output out
```

Run model and CLI end-to-end checks:

```sh
node tests/model.e2e.ts
```

Scoring assumptions and exported farm plans live in `lib/model.ts`. The static dashboard maintains its own farm-plan presentation separately. Existing output artifacts are refreshed only by running the CLI.
