const { test } = require('node:test');
const assert = require('node:assert/strict');
const G = require('../src/engine');

const costs = Object.fromEntries(Object.keys(G.OBLIGATIONS).map(id => [id, { low: 100, base: 250, high: 500 }]));
const provider = {
  id: 'integration-fixture', name: 'Synthetic integration profile', type: 'Small company', computeLog10: 25.5, computeUncertainty: .2,
  marketEntryDate: '2025-08-03', budgetEur: 10000, isGpaiProvider: true, euMarket: true, highImpact: false,
  designated: false, rebuttalAccepted: false, freeLicense: false, weightsPublic: false, architecturePublic: false, usagePublic: false
};

test('integration: alternative threshold changes trigger, duties, costs and burden output together', () => {
  const rows = G.analyze([provider], G.DEFAULT_POLICY, G.DEFAULT_ALTERNATIVE, costs);
  assert.equal(rows[0].baseline.systemic, true);
  assert.equal(rows[0].alternative.systemic, false);
  assert.deepEqual(rows[0].baseline.ids, ['53a','53b','53c','53d','55a','55b','55c','55d']);
  assert.deepEqual(rows[0].alternative.ids, ['53a','53b','53c','53d']);
  assert.equal(rows[0].baselineBurden.totals.base, 2000);
  assert.equal(rows[0].alternativeBurden.totals.base, 1000);
  assert.equal(rows[0].changedStatus, true);
});

test('integration: all Article 53(2) conditions remove only a and b for non-systemic model', () => {
  const open = { ...provider, computeLog10: 24, freeLicense: true, weightsPublic: true, architecturePublic: true, usagePublic: true };
  const result = G.evaluate(open, G.DEFAULT_POLICY);
  assert.equal(result.openSourceException, true);
  assert.deepEqual(result.ids, ['53c','53d']);
  assert.equal(G.burden(result, costs, open.budgetEur).totals.base, 500);
});

test('integration: out-of-scope profile yields no duties and zero modeled cost', () => {
  const out = { ...provider, euMarket: false };
  const result = G.evaluate(out, G.DEFAULT_POLICY);
  assert.equal(result.applicable, false);
  assert.deepEqual(result.ids, []);
  assert.equal(G.burden(result, costs, out.budgetEur).totals.base, 0);
});

test('integration: exported scenario input round-trips to identical analysis and fingerprint', () => {
  const scenario = { schema: 'ai-regulatory-gatekeeper/scenario-v1', engineVersion: G.VERSION,
    baseline: G.DEFAULT_POLICY, alternative: G.DEFAULT_ALTERNATIVE, organizations: [provider], costs };
  const exported = JSON.stringify({ ...scenario, checksum: 'fnv1a-' + G.checksum(scenario) });
  const parsed = JSON.parse(exported);
  const { checksum, ...restored } = parsed;
  assert.equal(checksum, 'fnv1a-' + G.checksum(restored));
  assert.deepEqual(G.analyze(restored.organizations, restored.baseline, restored.alternative, restored.costs),
    G.analyze(scenario.organizations, scenario.baseline, scenario.alternative, scenario.costs));
});
