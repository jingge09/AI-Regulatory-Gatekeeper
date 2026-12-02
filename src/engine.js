/* SPDX-License-Identifier: MIT */
/* Deterministic scenario engine. This is a research model, not a legal classifier. */
(function (root) {
  'use strict';
  const VERSION = '0.2.0';
  const AS_OF_DATE = '2026-12-01';
  const ACT_URL = 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02024R1689-20260727';
  const SOURCES = {
    scope: { title: 'EU AI Act, Article 2(1)(a), (e)', url: ACT_URL, kind: 'statute' },
    threshold: { title: 'EU AI Act, Article 51(1)', url: ACT_URL, kind: 'statute' },
    highImpact: { title: 'EU AI Act, Article 51(1)(a)', url: ACT_URL, kind: 'statute' },
    designation: { title: 'EU AI Act, Article 51(1)(b)', url: ACT_URL, kind: 'statute' },
    rebuttal: { title: 'EU AI Act, Article 52(2)–(3)', url: ACT_URL, kind: 'statute' },
    '53a': { title: 'EU AI Act, Article 53(1)(a)', url: ACT_URL, kind: 'statute' },
    '53b': { title: 'EU AI Act, Article 53(1)(b)', url: ACT_URL, kind: 'statute' },
    '53c': { title: 'EU AI Act, Article 53(1)(c)', url: ACT_URL, kind: 'statute' },
    '53d': { title: 'EU AI Act, Article 53(1)(d)', url: ACT_URL, kind: 'statute' },
    '55a': { title: 'EU AI Act, Article 55(1)(a)', url: ACT_URL, kind: 'statute' },
    '55b': { title: 'EU AI Act, Article 55(1)(b)', url: ACT_URL, kind: 'statute' },
    '55c': { title: 'EU AI Act, Article 55(1)(c)', url: ACT_URL, kind: 'statute' },
    '55d': { title: 'EU AI Act, Article 55(1)(d)', url: ACT_URL, kind: 'statute' }
  };
  const OBLIGATIONS = {
    '53a': { article: '53(1)(a)', short: 'Technical documentation', detail: 'Maintain model documentation on training, testing and evaluation for authorities.' },
    '53b': { article: '53(1)(b)', short: 'Downstream information', detail: 'Provide integration documentation to downstream AI system providers.' },
    '53c': { article: '53(1)(c)', short: 'Copyright policy', detail: 'Put in place a policy to comply with EU copyright and related-rights law.' },
    '53d': { article: '53(1)(d)', short: 'Training-content summary', detail: 'Publish a sufficiently detailed summary of training content.' },
    '55a': { article: '55(1)(a)', short: 'Evaluation and adversarial testing', detail: 'Perform model evaluations, including adversarial testing, and document results.' },
    '55b': { article: '55(1)(b)', short: 'Systemic-risk assessment and mitigation', detail: 'Assess and mitigate possible systemic risks at Union level.' },
    '55c': { article: '55(1)(c)', short: 'Serious-incident tracking and reporting', detail: 'Track, document and report relevant serious incidents and corrective measures.' },
    '55d': { article: '55(1)(d)', short: 'Cybersecurity protection', detail: 'Ensure adequate cybersecurity protection for the model and its infrastructure.' }
  };
  const DEFAULT_COSTS = {
    '53a': { low: 4000, base: 12000, high: 30000 }, '53b': { low: 3000, base: 9000, high: 24000 },
    '53c': { low: 2500, base: 8000, high: 20000 }, '53d': { low: 2500, base: 8000, high: 20000 },
    '55a': { low: 12000, base: 40000, high: 110000 }, '55b': { low: 10000, base: 35000, high: 100000 },
    '55c': { low: 5000, base: 15000, high: 45000 }, '55d': { low: 8000, base: 25000, high: 70000 }
  };
  const DEFAULT_POLICY = { thresholdLog10: 25, include: Object.fromEntries(Object.keys(OBLIGATIONS).map(k => [k, true])) };
  const DEFAULT_ALTERNATIVE = { thresholdLog10: 26, include: Object.fromEntries(Object.keys(OBLIGATIONS).map(k => [k, true])) };
  const DEFAULT_ORGS = [
    org('Open-weights research collective', 'Open-source organization', 23.8, 90000, { id: 'profile-open-research', freeLicense: true, weightsPublic: true, architecturePublic: true, usagePublic: true }),
    org('University research lab', 'Academic lab', 24.7, 360000, { id: 'profile-university', freeLicense: false, weightsPublic: false, architecturePublic: true, usagePublic: true }),
    org('Small AI startup', 'Small company', 25.4, 480000, { id: 'profile-small-company', freeLicense: false, weightsPublic: false, architecturePublic: false, usagePublic: true }),
    org('Nonprofit model developer', 'Nonprofit', 25.8, 240000, { id: 'profile-nonprofit', freeLicense: true, weightsPublic: true, architecturePublic: true, usagePublic: true }),
    org('Large AI provider', 'Large company', 27.2, 50000000, { id: 'profile-large-company', freeLicense: false, weightsPublic: false, architecturePublic: false, usagePublic: true })
  ];
  function org(name, type, computeLog10, budgetEur, extra) {
    return Object.assign({ id: 'profile-unassigned', name, type, computeLog10, computeUncertainty: 0, marketEntryDate: '2025-08-03',
      budgetEur, isGpaiProvider: true, euMarket: true, highImpact: false, designated: false, rebuttalAccepted: false,
      freeLicense: false, weightsPublic: false, architecturePublic: false, usagePublic: false }, extra || {});
  }
  function validateOrg(p) {
    if (!p || typeof p !== 'object') throw new Error('Organization profile is required.');
    for (const k of ['computeLog10', 'computeUncertainty', 'budgetEur']) if (!Number.isFinite(Number(p[k]))) throw new Error('Invalid ' + k + '.');
    if (Number(p.budgetEur) <= 0 || Number(p.computeUncertainty) < 0) throw new Error('Budget must be positive and compute uncertainty cannot be negative.');
  }
  function inScope(p) { return Boolean(p.isGpaiProvider && p.euMarket); }
  function openSourceQualifies(p) { return Boolean(p.freeLicense && p.weightsPublic && p.architecturePublic && p.usagePublic); }
  function normalizePolicy(policy, thresholdOverride) {
    const source = policy && policy.include && typeof policy.include === 'object' ? policy.include : {};
    const include = {};
    Object.keys(OBLIGATIONS).forEach(id => { include[id] = source[id] !== false; });
    const thresholdLog10 = thresholdOverride === undefined ? Number(policy && policy.thresholdLog10 !== undefined ? policy.thresholdLog10 : DEFAULT_POLICY.thresholdLog10) : Number(thresholdOverride);
    return { thresholdLog10, include };
  }
  function evaluate(p, policy) {
    validateOrg(p);
    const config = normalizePolicy(policy);
    const threshold = Number(config.thresholdLog10);
    if (!Number.isFinite(threshold) || threshold < 20 || threshold > 30) throw new Error('Threshold must be between 20 and 30 log10 FLOPs.');
    const applicable = inScope(p);
    const marketEntryDate = p.marketEntryDate || null;
    if (marketEntryDate && (!/^\d{4}-\d{2}-\d{2}$/.test(marketEntryDate) || new Date(marketEntryDate + 'T00:00:00Z').toISOString().slice(0, 10) !== marketEntryDate)) throw new Error('EU market entry date must be a valid date in YYYY-MM-DD format.');
    const legacyTransition = Boolean(applicable && marketEntryDate && marketEntryDate < '2025-08-02');
    const computePresumption = applicable && Number(p.computeLog10) > threshold;
    const capabilityTrigger = Boolean(p.highImpact || computePresumption);
    const designationTrigger = Boolean(p.designated);
    const rebuttedComputePresumption = Boolean(computePresumption && p.rebuttalAccepted);
    const rebuttedCapabilityCondition = Boolean(capabilityTrigger && p.rebuttalAccepted);
    const systemic = Boolean(applicable && (designationTrigger || (capabilityTrigger && !p.rebuttalAccepted)));
    const openSource = openSourceQualifies(p);
    const openSourceException = Boolean(applicable && openSource && !systemic);
    let reason = 'No modeled systemic-risk trigger';
    if (!applicable) reason = 'Outside the modeled GPAI-provider and EU-market scope';
    else if (p.designated) reason = 'Commission designation assumed in this scenario';
    else if (rebuttedCapabilityCondition) reason = 'Commission acceptance of a substantiated Article 52(2) rebuttal assumed';
    else if (p.highImpact) reason = 'High-impact-capability criterion assumed in this scenario';
    else if (computePresumption) reason = 'Compute-based presumption applies';
    const ids = [];
    if (applicable) {
      const exemptAB = openSourceException;
      if (!exemptAB) ids.push('53a', '53b');
      ids.push('53c', '53d');
      if (systemic) ids.push('55a', '55b', '55c', '55d');
    }
    return { applicable, computePresumption, rebuttedComputePresumption, capabilityTrigger, rebuttedCapabilityCondition, designationTrigger, systemic, openSourceQualifies: openSource,
      openSourceException, legacyTransition, complianceBy: legacyTransition ? '2027-08-02' : null, asOfDate: AS_OF_DATE,
      reason, ids: ids.sort(), thresholdLog10: threshold };
  }
  function obligationSet(result, policy) {
    const include = normalizePolicy(policy).include;
    return result.ids.filter(id => include[id]);
  }
  function burden(result, costs, budget, policy) {
    if (!(Number(budget) > 0)) throw new Error('Budget must be positive.');
    const ids = obligationSet(result, policy);
    const totals = { low: 0, base: 0, high: 0 };
    ids.forEach(id => {
      const row = costs[id];
      if (!row) throw new Error('Missing cost assumption for ' + id + '.');
      for (const level of ['low', 'base', 'high']) {
        const val = Number(row[level]);
        if (!Number.isFinite(val) || val < 0) throw new Error('Invalid ' + level + ' cost for ' + id + '.');
        totals[level] += val;
      }
    });
    return { ids, totals, ratios: { low: totals.low / budget, base: totals.base / budget, high: totals.high / budget } };
  }
  function analyze(orgs, baselinePolicy, alternativePolicy, costs) {
    return orgs.map(p => {
      const before = evaluate(p, baselinePolicy), after = evaluate(p, alternativePolicy);
      const b0 = burden(before, costs, p.budgetEur, baselinePolicy), b1 = burden(after, costs, p.budgetEur, alternativePolicy);
      const added = b1.totals.base - b0.totals.base;
      return { organization: p.name, type: p.type, applicable: before.applicable, baseline: before, alternative: after,
        baselineBurden: b0, alternativeBurden: b1,
        changedStatus: before.systemic !== after.systemic,
        changedObligations: before.ids.filter(x => !after.ids.includes(x)).concat(after.ids.filter(x => !before.ids.includes(x))).sort(),
        baseBurdenDeltaEur: added,
        barrierSignal: { baselineCostAtOrAboveBudget: b0.totals.base >= p.budgetEur,
          alternativeCostAtOrAboveBudget: b1.totals.base >= p.budgetEur,
          interpretation: 'Synthetic cost-to-budget threshold only; not evidence of actual market access or exit.' } };
    });
  }
  function policySensitivity(p, policy, margin) {
    const delta = Math.max(0, Number(margin) || 0);
    const low = normalizePolicy(policy, Math.max(20, Number(policy.thresholdLog10) - delta));
    const high = normalizePolicy(policy, Math.min(30, Number(policy.thresholdLog10) + delta));
    return { lowerCompute: evaluate(Object.assign({}, p, { computeLog10: Number(p.computeLog10) - Number(p.computeUncertainty || 0) }), low),
      center: evaluate(p, policy),
      upperCompute: evaluate(Object.assign({}, p, { computeLog10: Number(p.computeLog10) + Number(p.computeUncertainty || 0) }), high) };
  }
  function stableStringify(value) {
    if (Array.isArray(value)) return '[' + value.map(stableStringify).join(',') + ']';
    if (value && typeof value === 'object') return '{' + Object.keys(value).sort().map(k => JSON.stringify(k) + ':' + stableStringify(value[k])).join(',') + '}';
    return JSON.stringify(value);
  }
  function checksum(value) {
    const s = typeof value === 'string' ? value : stableStringify(value);
    let hash = 2166136261;
    for (let i = 0; i < s.length; i++) { hash ^= s.charCodeAt(i); hash = Math.imul(hash, 16777619); }
    return ('00000000' + (hash >>> 0).toString(16)).slice(-8);
  }
  const api = { VERSION, AS_OF_DATE, SOURCES, OBLIGATIONS, DEFAULT_COSTS, DEFAULT_POLICY, DEFAULT_ALTERNATIVE, DEFAULT_ORGS, org, validateOrg, inScope, openSourceQualifies,
    evaluate, obligationSet, burden, analyze, policySensitivity, normalizePolicy, stableStringify, checksum };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Gatekeeper = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
