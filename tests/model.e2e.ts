import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { MODEL, farmSteps, impliedValue, parseSnapshot, boardIssue } from '../lib/model.ts';
const p = { slug: 'fixture', name: 'Fixture', category: 'Dexes', chains: ['Sui'], tvl_usd: 1000000, change_7d: 0, mcap_usd: null, listed_at: null, gecko_id: null, symbol: null };
const score = impliedValue(p, '2026-11-30', MODEL);
assert.equal(score.chainMult, 1.06);
assert.equal(score.categoryMult, 1.08);
assert.equal(score.implied, Math.round(p.tvl_usd * MODEL.base_multiple * score.maturityMult * 1.06 * 1.08));
assert.equal(impliedValue({ ...p, chains: [], category: null }, '2026-11-30', MODEL).chainMult, 1);
assert.equal(impliedValue({ ...p, chains: ['Unlisted'], category: 'Unlisted' }, '2026-11-30', MODEL).categoryMult, 1);
for (const [category, expected] of [['RWA Lending', 'investor eligibility'], ['Liquid Restaking', 'slashing'], ['CDP', 'liquidation'], ['Dex Aggregator', 'Compare quotes'], ['Cross Chain Bridge', 'destination'], ['Options', 'simulation'], ['Prediction Market', 'resolution'], ['Yield Aggregator', 'strategy exposure'], ['Modular', 'research-only']]) {
  assert.ok(farmSteps({ ...p, category }, 90)[1].text.includes(expected), category);
}
const out = mkdtempSync(join(tmpdir(), 'radar-e2e-'));
try {
  execFileSync(process.execPath, ['main.ts', '--input', 'snapshot.json', '--output', out], { stdio: 'pipe' });
  const snapshot = parseSnapshot(readFileSync('snapshot.json', 'utf8'));
  const board = JSON.parse(readFileSync(join(out, 'board.json'), 'utf8')).rows;
  assert.equal(boardIssue(board, snapshot), null);
  assert.ok(board.every(r => r.farm_steps.length === 6));
  assert.ok(board.every(r => r.farm_steps[3].includes('not guaranteed')));
  assert.ok(board.every(r => Number.isFinite(r.model.chain_multiplier) && Number.isFinite(r.model.category_multiplier)));
  assert.ok(readFileSync(join(out, 'data.js'), 'utf8').includes('radar-2'));
  assert.ok(readFileSync(join(out, 'dossier.json'), 'utf8').length > 0);
  console.log(`Verified CLI output: ${board.length} ranked rows, watchlist coverage, six bounded farm steps, radar-2 data and dossier.`);
} finally { rmSync(out, { recursive: true, force: true }); }
