# Token radar
Snapshot-based token ranking CLI in TypeScript, with a static dashboard.

## Status
Updated 2026-11-30. Model radar-2 adds chain/category assumptions and category-specific, risk-aware farm actions. CLI end-to-end test passes with 200 rows. Dashboard generates its own farm text; it has not been changed to share the model's farm actions. Checked-in out/ artifacts were not regenerated.

## Run
Node with native TypeScript support: `node main.ts --input snapshot.json --output out`.
CLI verification: `node tests/model.e2e.ts`. It writes to a temporary directory and cleans it up.

## Map
`lib/model.ts`: scoring constants, board validation and farm plans.
`main.ts`: output and dossier generation.
`tests/model.e2e.ts`: scoring/action checks and full CLI output validation.

## Decisions
Weights are illustrative house assumptions, not empirical forecasts. Unlisted chains/categories retain neutral multipliers. Farm plans preserve six steps and gate text limits.
