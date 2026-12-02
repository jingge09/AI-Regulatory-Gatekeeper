const { test } = require('node:test');
const assert = require('node:assert/strict');
const G = require('../src/engine');
const base = { id: 'test', name: 'Synthetic test profile', type: 'Other', computeLog10: 24.9, computeUncertainty: 0, budgetEur: 100000,
  isGpaiProvider: true, euMarket: true, highImpact: false, designated: false, rebuttalAccepted: false,
  freeLicense: false, weightsPublic: false, architecturePublic: false, usagePublic: false };
const p = patch => ({ ...base, ...patch });

test('baseline statutory threshold is strict greater than 10^25 FLOPs', () => {
  assert.equal(G.evaluate(p({ computeLog10: 25 }), G.DEFAULT_POLICY).computePresumption, false);
  assert.equal(G.evaluate(p({ computeLog10: 25.000001 }), G.DEFAULT_POLICY).computePresumption, true);
});
test('compute-based systemic-risk presumption follows selected policy threshold', () => {
  assert.equal(G.evaluate(p({ computeLog10: 26 }), { thresholdLog10: 26 }).systemic, false);
  assert.equal(G.evaluate(p({ computeLog10: 26.0001 }), { thresholdLog10: 26 }).systemic, true);
});
test('independent high-impact criterion triggers below compute threshold', () => {
  assert.equal(G.evaluate(p({ highImpact: true, computeLog10: 20 })).systemic, true);
});
test('Commission designation triggers below compute threshold', () => {
  assert.equal(G.evaluate(p({ designated: true, computeLog10: 20 })).systemic, true);
});
test('accepted Article 52 rebuttal can rebut capability path but not Commission designation', () => {
  assert.equal(G.evaluate(p({ computeLog10: 27, rebuttalAccepted: true })).systemic, false);
  assert.equal(G.evaluate(p({ computeLog10: 20, rebuttalAccepted: true, highImpact: true })).systemic, false);
  assert.equal(G.evaluate(p({ computeLog10: 27, rebuttalAccepted: true, designated: true })).systemic, true);
});
test('non-systemic model has four Article 53 duty groups', () => {
  assert.deepEqual(G.evaluate(base).ids, ['53a', '53b', '53c', '53d']);
});
test('open-source exception needs each modeled condition and removes only 53(1)(a),(b)', () => {
  const qualifies = p({ freeLicense: true, weightsPublic: true, architecturePublic: true, usagePublic: true });
  assert.deepEqual(G.evaluate(qualifies).ids, ['53c', '53d']);
  for (const key of ['freeLicense', 'weightsPublic', 'architecturePublic', 'usagePublic']) {
    assert.deepEqual(G.evaluate({ ...qualifies, [key]: false }).ids, ['53a', '53b', '53c', '53d'], key);
  }
});
test('systemic-risk open-weights profile gets all Article 53 and 55 groups', () => {
  const result = G.evaluate(p({ computeLog10: 26, freeLicense: true, weightsPublic: true, architecturePublic: true, usagePublic: true }));
  assert.equal(result.openSourceException, false);
  assert.equal(result.ids.length, 8);
});
test('Article 55 maps exactly four systemic-risk obligations', () => {
  assert.deepEqual(G.evaluate(p({ highImpact: true })).ids.filter(id => id.startsWith('55')), ['55a', '55b', '55c', '55d']);
});
test('outside modeled scope produces no duties', () => {
  assert.deepEqual(G.evaluate(p({ isGpaiProvider: false })).ids, []);
  assert.deepEqual(G.evaluate(p({ euMarket: false })).ids, []);
});
test('alternative policy can selectively retain duties', () => {
  const include = { ...G.DEFAULT_POLICY.include, '53c': false, '55a': false };
  const res = G.evaluate(p({ highImpact: true }), { thresholdLog10: 26, include });
  assert.deepEqual(G.obligationSet(res, { include }), ['53a', '53b', '53d', '55b', '55c', '55d']);
});
test('burden is deterministic arithmetic over low/base/high assumptions', () => {
  const costs = Object.fromEntries(Object.keys(G.OBLIGATIONS).map(k => [k, { low: 100, base: 200, high: 300 }]));
  assert.deepEqual(G.burden(G.evaluate(base), costs, 10000), { ids: ['53a', '53b', '53c', '53d'], totals: { low: 400, base: 800, high: 1200 }, ratios: { low: .04, base: .08, high: .12 } });
});
test('policy removal changes costs while rule trigger remains traceable', () => {
  const costs = Object.fromEntries(Object.keys(G.OBLIGATIONS).map(k => [k, { low: 100, base: 200, high: 300 }]));
  const res = G.evaluate(p({ highImpact: true }));
  assert.equal(res.systemic, true);
  assert.equal(G.burden(res, costs, 1000, { include: { ...G.DEFAULT_POLICY.include, '55a': false } }).totals.base, 1400);
});
test('invalid profiles, thresholds, budgets and cost values are rejected', () => {
  assert.throws(() => G.evaluate(p({ budgetEur: 0 })));
  assert.throws(() => G.evaluate(base, { thresholdLog10: 31 }));
  assert.throws(() => G.burden(G.evaluate(base), {}, 1));
  assert.throws(() => G.burden(G.evaluate(base), { '53a': { low: -1, base: 0, high: 0 }, '53b': { low: 0, base: 0, high: 0 }, '53c': { low: 0, base: 0, high: 0 }, '53d': { low: 0, base: 0, high: 0 } }, 1));
});
test('scenario comparison is reproducible and fingerprints are key-order independent', () => {
  const rowsA = G.analyze([base], G.DEFAULT_POLICY, { ...G.DEFAULT_POLICY, thresholdLog10: 26 }, G.DEFAULT_COSTS);
  const rowsB = G.analyze([base], G.DEFAULT_POLICY, { ...G.DEFAULT_POLICY, thresholdLog10: 26 }, G.DEFAULT_COSTS);
  assert.deepEqual(rowsA, rowsB);
  assert.equal(G.checksum({ b: 2, a: 1 }), G.checksum({ a: 1, b: 2 }));
});
test('compute uncertainty endpoints flag a threshold-sensitive classification', () => {
  const result = G.policySensitivity(p({ computeLog10: 25.1, computeUncertainty: .2 }), { thresholdLog10: 25, include: G.DEFAULT_POLICY.include }, 0);
  assert.equal(result.lowerCompute.systemic, false);
  assert.equal(result.upperCompute.systemic, true);
});
test('Article 111(3) transition is flagged only before 2 August 2025', () => {
  assert.equal(G.evaluate(p({ marketEntryDate: '2025-08-01' })).legacyTransition, true);
  assert.equal(G.evaluate(p({ marketEntryDate: '2025-08-01' })).complianceBy, '2027-08-02');
  assert.equal(G.evaluate(p({ marketEntryDate: '2025-08-02' })).legacyTransition, false);
});
test('invalid market-entry dates are rejected', () => {
  assert.throws(() => G.evaluate(p({ marketEntryDate: '2025-02-30' })));
});
test('policy normalization accepts only known obligation keys', () => {
  const hostile = JSON.parse('{"thresholdLog10":26,"include":{"53a":false,"__proto__":{"polluted":true},"constructor":false}}');
  const policy = G.normalizePolicy(hostile);
  assert.equal(Object.getPrototypeOf(policy.include), Object.prototype);
  assert.equal(policy.include['53a'], false);
  assert.equal(policy.include['53b'], true);
  assert.equal(Object.hasOwn(policy.include, '__proto__'), false);
});
test('access-barrier signal is only a synthetic cost-at-budget flag', () => {
  const tinyBudget = p({ budgetEur: 100 });
  const rows = G.analyze([tinyBudget], G.DEFAULT_POLICY, G.DEFAULT_ALTERNATIVE, G.DEFAULT_COSTS);
  assert.equal(rows[0].barrierSignal.baselineCostAtOrAboveBudget, true);
  assert.equal(rows[0].barrierSignal.alternativeCostAtOrAboveBudget, true);
  assert.match(rows[0].barrierSignal.interpretation, /not evidence of actual market access or exit/);
});
