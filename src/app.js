/* SPDX-License-Identifier: MIT */
(function () {
  'use strict';
  const G = window.Gatekeeper;
  const clone = x => JSON.parse(JSON.stringify(x));
  const $ = id => document.getElementById(id);
  const state = { orgs: clone(G.DEFAULT_ORGS), costs: clone(G.DEFAULT_COSTS), alternative: clone(G.DEFAULT_ALTERNATIVE), selected: 0, nextProfileId: 1 };
  const profileTypes = ['Open-source organization', 'Small company', 'Nonprofit', 'Academic lab', 'Large company', 'Independent developer', 'Other'];
  const checkboxFields = [
    ['isGpaiProvider', 'Acts as a GPAI model provider', 'Simplified provider-role assumption'],
    ['euMarket', 'Model is placed on the EU market', 'Simplified territorial-scope assumption'],
    ['highImpact', 'High-impact capabilities criterion applies', 'Article 51(1)(a); reviewer-selected assumption'],
    ['designated', 'Commission designation applies', 'Article 51(1)(b); reviewer-selected assumption'],
    ['rebuttalAccepted', 'Commission accepts a substantiated Article 52 rebuttal', 'Rebuts the Article 51(1)(a) capability path; not self-certification'],
    ['freeLicense', 'Free/open-source licence allows access, use, modification and distribution', 'Article 53(2) condition, simplified'],
    ['weightsPublic', 'Model weights are publicly available', 'Article 53(2) condition'],
    ['architecturePublic', 'Architecture information is publicly available', 'Article 53(2) condition'],
    ['usagePublic', 'Model usage information is publicly available', 'Article 53(2) condition']
  ];
  const money = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(Number(n) || 0);
  const pct = x => (Number(x) * 100).toFixed(1) + '%';
  function el(tag, attrs, text) {
    const n = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => { if (k === 'class') n.className = v; else if (k === 'checked') n.checked = Boolean(v); else if (k === 'value') n.value = v; else if (k.startsWith('aria-') || k.startsWith('data-') || k === 'scope' || k === 'type' || k === 'id' || k === 'for' || k === 'min' || k === 'max' || k === 'step' || k === 'role' || k === 'title') n.setAttribute(k, v); else n[k] = v; });
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function updateProfileSelect() {
    const select = $('profile-select'), old = state.selected;
    select.replaceChildren();
    state.orgs.forEach((p, i) => select.append(el('option', { value: i }, p.name || 'Unnamed hypothetical profile')));
    state.selected = Math.min(old, Math.max(0, state.orgs.length - 1));
    select.value = String(state.selected);
    $('remove-profile').disabled = state.orgs.length <= 1;
  }
  function field(labelText, input, help, wide) {
    const wrap = el('div', { class: 'field' + (wide ? ' wide' : '') });
    const label = el('label', { for: input.id }, labelText);
    wrap.append(label, input);
    if (help) wrap.append(el('small', {}, help));
    return wrap;
  }
  function makeInput(id, value, type, attrs) {
    const input = el('input', Object.assign({ id, type: type || 'text', value }, attrs || {}));
    return input;
  }
  function renderProfileEditor() {
    updateProfileSelect();
    const p = state.orgs[state.selected], wrap = $('profile-editor');
    wrap.replaceChildren();
    wrap.append(field('Hypothetical profile name', makeInput('org-name', p.name, 'text', { maxlength: 80 }), 'Do not enter confidential real-organization information.'));
    const type = el('select', { id: 'org-type' });
    profileTypes.forEach(x => type.append(el('option', { value: x }, x)));
    type.value = p.type;
    wrap.append(field('Organization archetype', type, 'A descriptive label only; it does not change legal triggers.'));
    wrap.append(field('Training compute estimate · log₁₀ FLOPs', makeInput('org-compute', p.computeLog10, 'number', { min: 0, max: 40, step: 0.1 }), 'Enter a scenario value. The threshold check uses strict greater-than.'));
    wrap.append(field('First placed on EU market', makeInput('org-market-date', p.marketEntryDate || '', 'date'), 'Article 111(3): qualifying GPAI models placed before 2 August 2025 have until 2 August 2027 to take necessary compliance steps.'));
    wrap.append(field('Compute estimate margin · ± log₁₀ FLOPs', makeInput('org-compute-uncertainty', p.computeUncertainty, 'number', { min: 0, max: 5, step: 0.1 }), 'Sensitivity only; not a statistical confidence interval.'));
    wrap.append(field('Assumed annual resource budget · EUR', makeInput('org-budget', p.budgetEur, 'number', { min: 1, step: 1000 }), 'Synthetic denominator for the burden ratio.'));
    const set = el('fieldset', { class: 'fieldset' });
    set.append(el('legend', {}, 'Scope, systemic risk and open-source assumptions'));
    const checks = el('div', { class: 'check-grid' });
    checkboxFields.forEach(([key, label, note]) => {
      const line = el('label', { class: 'checkline' });
      const box = el('input', { type: 'checkbox', id: 'org-' + key, checked: p[key] });
      line.append(box, el('span', {}, label + ' — ' + note));
      checks.append(line);
    });
    set.append(checks); wrap.append(set);
  }
  function renderPolicyToggles() {
    const wrap = $('policy-rules'); wrap.replaceChildren();
    Object.entries(G.OBLIGATIONS).forEach(([id, rule]) => {
      const line = el('label', { class: 'rule-toggle' });
      const box = el('input', { type: 'checkbox', checked: state.alternative.include[id] !== false, 'data-rule': id });
      const text = el('span'); text.append(document.createTextNode(rule.short), el('small', {}, 'Article ' + rule.article));
      line.append(box, text); wrap.append(line);
    });
  }
  function renderCostEditor() {
    const wrap = $('cost-table'); wrap.replaceChildren();
    const heading = el('div', { class: 'cost-row' });
    heading.append(el('strong', {}, 'Obligation'), ...['Low estimate', 'Base estimate', 'High estimate'].map(x => el('strong', {}, x)));
    wrap.append(heading);
    Object.entries(G.OBLIGATIONS).forEach(([id, rule]) => {
      const row = el('div', { class: 'cost-row' });
      row.append(el('strong', {}, rule.article + ' · ' + rule.short));
      ['low', 'base', 'high'].forEach(level => {
        const box = makeInput('cost-' + id + '-' + level, state.costs[id][level], 'number', { min: 0, step: 500, 'data-cost-rule': id, 'data-cost-level': level, 'aria-label': rule.short + ' ' + level + ' assumed annual cost in euro' });
        const label = el('label', { for: box.id }, level);
        const pair = el('div', { class: 'cost-input' }); pair.append(label, box); row.append(pair);
      });
      wrap.append(row);
    });
  }
  function getPolicy() {
    const v = Number($('alt-threshold').value);
    if (!Number.isFinite(v) || v < 20 || v > 30) throw new Error('Counterfactual threshold must be from 20 to 30 log10 FLOPs.');
    const include = {};
    document.querySelectorAll('[data-rule]').forEach(box => { include[box.dataset.rule] = box.checked; });
    return { thresholdLog10: v, include };
  }
  function validateCosts() {
    for (const [id, row] of Object.entries(state.costs)) {
      for (const k of ['low', 'base', 'high']) if (!Number.isFinite(Number(row[k])) || Number(row[k]) < 0) throw new Error('Every cost input must be a non-negative number.');
      if (Number(row.low) > Number(row.base) || Number(row.base) > Number(row.high)) throw new Error('Cost estimates must satisfy low ≤ base ≤ high for every obligation.');
    }
  }
  function syncProfileFromInputs() {
    const p = state.orgs[state.selected];
    p.name = $('org-name').value.trim() || 'Unnamed hypothetical profile';
    p.type = $('org-type').value;
    p.computeLog10 = Number($('org-compute').value);
    p.marketEntryDate = $('org-market-date').value;
    p.computeUncertainty = Number($('org-compute-uncertainty').value);
    p.budgetEur = Number($('org-budget').value);
    checkboxFields.forEach(([key]) => { p[key] = $('org-' + key).checked; });
  }
  function currentScenario() {
    return { schema: 'ai-regulatory-gatekeeper/scenario-v1', engineVersion: G.VERSION,
      baseline: { thresholdLog10: 25, include: clone(G.DEFAULT_POLICY.include) }, alternative: getPolicy(), organizations: clone(state.orgs), costs: clone(state.costs) };
  }
  function renderSummary(rows) {
    const changed = rows.filter(x => x.changedStatus).length;
    const applicable = rows.filter(x => x.applicable).length;
    const over = rows.filter(x => x.applicable && x.alternativeBurden.ratios.base >= 1).length;
    const cards = [
      ['Profiles in scenario', rows.length, 'Hypothetical profiles only'],
      ['Modeled systemic-status changes', changed, 'Baseline compared with alternative'],
      ['Potential cost-to-budget signal · alternative', over + ' / ' + applicable, 'Assumed cost ≥ assumed budget; not actual exclusion']
    ];
    const wrap = $('summary-cards'); wrap.replaceChildren();
    cards.forEach(([label, value, note]) => { const c = el('div', { class: 'summary-card' }); c.append(el('span', { class: 'label' }, label), el('strong', {}, value), el('small', {}, note)); wrap.append(c); });
  }
  function renderChart(rows) {
    const chart = $('burden-chart'); chart.replaceChildren();
    const max = Math.max(.01, ...rows.flatMap(x => [x.baselineBurden.ratios.base, x.alternativeBurden.ratios.base]));
    rows.forEach(r => {
      const line = el('div', { class: 'chart-row' }); line.append(el('div', { class: 'chart-label' }, r.organization));
      const bars = el('div', { class: 'chart-bars' });
      [['baseline', r.baselineBurden.ratios.base, 'Baseline'], ['alternative', r.alternativeBurden.ratios.base, 'Alternative']].forEach(([kind, value, label]) => {
        const row = el('div', { class: 'barline' }); const track = el('div', { class: 'bar-track', title: label + ': ' + pct(value) });
        const bar = el('div', { class: 'bar-fill ' + (kind === 'baseline' ? 'baseline-fill' : 'alternative-fill') });
        bar.style.width = Math.min(100, (value / max) * 100) + '%'; bar.setAttribute('aria-hidden', 'true'); track.append(bar);
        row.append(track, el('span', { class: 'bar-value' }, pct(value))); bars.append(row);
      });
      line.append(bars); chart.append(line);
    });
    chart.setAttribute('aria-label', rows.map(r => r.organization + ': baseline ' + pct(r.baselineBurden.ratios.base) + ', alternative ' + pct(r.alternativeBurden.ratios.base)).join('; '));
  }
  function chips(r) {
    const wrap = el('div');
    wrap.append(el('span', { class: 'status-chip ' + (r.applicable ? 'on' : 'off') }, r.applicable ? 'In modeled scope' : 'Out of modeled scope'));
    wrap.append(el('span', { class: 'status-chip ' + (r.systemic ? 'on' : '') }, r.systemic ? 'Systemic-risk trigger' : 'No systemic-risk trigger'));
    if (r.legacyTransition) wrap.append(el('span', { class: 'status-chip' }, 'Transition: comply by 2 Aug 2027'));
    return wrap;
  }
  function renderTable(rows) {
    const body = $('results-table'); body.replaceChildren();
    rows.forEach(r => {
      const tr = el('tr'), name = el('td'); name.append(el('div', { class: 'profile-name' }, r.organization), el('small', {}, r.type)); tr.append(name);
      const status = el('td'); status.append(el('strong', {}, 'Baseline'), chips(r.baseline), el('br'), el('strong', {}, 'Alternative'), chips(r.alternative)); tr.append(status);
      const obligations = el('td', { class: 'obligation-list' });
      const alternativeIds = G.obligationSet(r.alternative, state.alternative);
      obligations.append(el('strong', {}, 'Baseline: ' + (r.baseline.ids.length ? r.baseline.ids.map(x => G.OBLIGATIONS[x].article).join(', ') : 'none')),
        el('br'), el('strong', {}, 'Alternative: ' + (alternativeIds.length ? alternativeIds.map(x => G.OBLIGATIONS[x].article).join(', ') : 'none'))); tr.append(obligations);
      const c0 = el('td', { class: 'numeric' }, money(r.baselineBurden.totals.base) + ' base'); c0.append(el('br'), el('small', {}, money(r.baselineBurden.totals.low) + '–' + money(r.baselineBurden.totals.high) + ' range')); tr.append(c0);
      const c1 = el('td', { class: 'numeric' }, money(r.alternativeBurden.totals.base) + ' base'); c1.append(el('br'), el('small', {}, money(r.alternativeBurden.totals.low) + '–' + money(r.alternativeBurden.totals.high) + ' range')); tr.append(c1);
      const delta = el('td', { class: 'numeric ratio-delta' }, pct(r.baselineBurden.ratios.base) + ' → ' + pct(r.alternativeBurden.ratios.base));
      delta.append(el('br'), el('small', {}, (r.baseBurdenDeltaEur >= 0 ? '+' : '−') + money(Math.abs(r.baseBurdenDeltaEur)) + ' assumed annual cost')); tr.append(delta);
      const signal = el('td');
      const signalText = value => value ? 'Potential access-barrier signal' : 'No cost-to-budget signal';
      signal.append(el('div', {}, 'Baseline: ' + signalText(r.barrierSignal.baselineCostAtOrAboveBudget)),
        el('div', {}, 'Alternative: ' + signalText(r.barrierSignal.alternativeCostAtOrAboveBudget)),
        el('small', {}, 'Synthetic threshold only; not evidence of actual access or exit.'));
      tr.append(signal);
      body.append(tr);
    });
  }
  function renderTrace(rows) {
    const wrap = $('rule-trace'); wrap.replaceChildren();
    rows.forEach(r => {
      const line = el('div', { class: 'trace-row' }); line.append(el('h4', {}, r.organization + ' — ' + r.baseline.reason + ' / ' + r.alternative.reason));
      const grid = el('div', { class: 'trace-scenarios' });
      [['Baseline', r.baseline], ['Alternative', r.alternative]].forEach(([label, res]) => {
        const box = el('div'); box.append(el('strong', {}, label + ': ' + (res.applicable ? (res.systemic ? 'systemic-risk trigger modeled' : 'no systemic-risk trigger modeled') : 'not in modeled scope')));
        const list = el('ul');
        const ids = label === 'Alternative' ? G.obligationSet(res, state.alternative) : res.ids;
        ids.forEach(id => { const li = el('li'); const a = el('a', { href: G.SOURCES[id].url, target: '_blank', rel: 'noreferrer' }, G.OBLIGATIONS[id].article + ' · ' + G.OBLIGATIONS[id].short); li.append(a); list.append(li); });
        if (!ids.length) list.append(el('li', {}, 'No modeled obligations in this scenario.'));
        box.append(list); grid.append(box);
      });
      line.append(grid); wrap.append(line);
    });
  }
  function renderUncertainty() {
    const i = state.selected, p = state.orgs[i], margin = Number($('compute-margin').value);
    if (!p || !Number.isFinite(margin) || margin < 0 || margin > 5) { $('uncertainty-result').textContent = 'Enter a margin from 0 to 5.'; return; }
    try {
      const policy = getPolicy(), band = G.policySensitivity(p, policy, margin);
      const marks = [band.lowerCompute.systemic, band.center.systemic, band.upperCompute.systemic];
      const stable = marks.every(x => x === marks[0]);
      $('uncertainty-result').textContent = (stable ? 'Stable across these endpoints: ' : 'Trigger changes across these endpoints: ') + ['lower', 'central', 'upper'].map((x, j) => x + ' = ' + (marks[j] ? 'triggered' : 'not triggered')).join(' · ') + '. For ' + p.name + '.';
    } catch (err) { $('uncertainty-result').textContent = err.message; }
  }
  function fingerprint() { try { return G.checksum(currentScenario()); } catch (_) { return 'invalid'; } }
  function renderResults() {
    const error = $('error-message'); error.hidden = true; error.textContent = '';
    try {
      const policy = getPolicy(); validateCosts(); state.orgs.forEach(G.validateOrg);
      const rows = G.analyze(state.orgs, G.DEFAULT_POLICY, policy, state.costs);
      renderSummary(rows); renderChart(rows); renderTable(rows); renderTrace(rows); renderUncertainty();
      $('checksum-display').textContent = 'Scenario fingerprint: FNV-1a ' + fingerprint() + ' · engine ' + G.VERSION;
      $('export-button').disabled = false;
    } catch (err) {
      error.hidden = false; error.textContent = err.message;
      $('export-button').disabled = true;
      $('checksum-display').textContent = 'Scenario fingerprint: unavailable until inputs are valid.';
    }
  }
  function renderAll() { renderPolicyToggles(); renderProfileEditor(); renderCostEditor(); renderResults(); }
  function bindProfileInputs() {
    const wrap = $('profile-editor');
    wrap.addEventListener('input', e => { if (e.target.id === 'org-name') { syncProfileFromInputs(); updateProfileSelect(); } else syncProfileFromInputs(); renderResults(); });
    wrap.addEventListener('change', e => { syncProfileFromInputs(); updateProfileSelect(); renderResults(); });
  }
  $('profile-select').addEventListener('change', e => { syncProfileFromInputs(); state.selected = Number(e.target.value); renderProfileEditor(); renderResults(); });
  $('add-profile').addEventListener('click', () => {
    const id = 'profile-custom-' + state.nextProfileId++;
    state.orgs.push(G.org('New hypothetical profile', 'Other', 24, 200000, { id })); state.selected = state.orgs.length - 1; renderProfileEditor(); renderResults(); $('org-name').focus(); $('org-name').select();
  });
  $('remove-profile').addEventListener('click', () => {
    if (state.orgs.length <= 1) return;
    state.orgs.splice(state.selected, 1); state.selected = Math.max(0, state.selected - 1); renderProfileEditor(); renderResults();
  });
  $('alt-threshold').addEventListener('input', renderResults);
  $('policy-rules').addEventListener('change', renderResults);
  $('compute-margin').addEventListener('input', renderUncertainty);
  $('cost-table').addEventListener('input', e => {
    if (!e.target.dataset.costRule) return;
    state.costs[e.target.dataset.costRule][e.target.dataset.costLevel] = Number(e.target.value); renderResults();
  });
  $('reset-button').addEventListener('click', () => {
    state.orgs = clone(G.DEFAULT_ORGS); state.costs = clone(G.DEFAULT_COSTS); state.alternative = clone(G.DEFAULT_ALTERNATIVE); state.selected = 0; state.nextProfileId = 1;
    $('alt-threshold').value = 26; $('compute-margin').value = .5; renderAll(); $('export-status').textContent = 'Example restored.';
  });
  $('export-button').addEventListener('click', () => {
    try {
      const scenario = currentScenario();
      const file = { ...scenario, checksum: 'fnv1a-' + G.checksum(scenario), exportedAt: new Date().toISOString(), note: 'Synthetic scenario; not legal advice or observed market data.' };
      const blob = new Blob([JSON.stringify(file, null, 2) + '\n'], { type: 'application/json' });
      const url = URL.createObjectURL(blob), a = el('a', { href: url, download: 'ai-regulatory-gatekeeper-scenario.json' }); document.body.append(a); a.click(); a.remove(); URL.revokeObjectURL(url);
      $('export-status').textContent = 'Scenario exported. Checksum ' + file.checksum + '.';
    } catch (err) { $('export-status').textContent = 'Could not export: ' + err.message; }
  });
  $('import-file').addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw new Error('Scenario file is larger than 1 MB.');
      const parsed = JSON.parse(await file.text());
      if (parsed.schema !== 'ai-regulatory-gatekeeper/scenario-v1' || parsed.engineVersion !== G.VERSION || !Array.isArray(parsed.organizations) || !parsed.organizations.length || !parsed.costs || !parsed.alternative || !parsed.baseline) throw new Error('This is not a supported scenario for engine version ' + G.VERSION + '.');
      const { checksum, exportedAt, note, ...scenario } = parsed;
      if (!checksum || checksum !== 'fnv1a-' + G.checksum(scenario)) throw new Error('Scenario checksum does not match; the file may be incomplete or edited.');
      if (Number(scenario.baseline.thresholdLog10) !== 25 || Object.keys(G.OBLIGATIONS).some(id => scenario.baseline.include[id] !== true)) throw new Error('Scenario baseline does not match the current statutory model.');
      scenario.organizations.forEach(G.validateOrg);
      if (Object.keys(scenario.costs).length !== Object.keys(G.OBLIGATIONS).length || Object.keys(G.OBLIGATIONS).some(id => !scenario.costs[id])) throw new Error('Scenario must include all eight cost assumptions.');
      state.orgs = clone(scenario.organizations); state.costs = clone(scenario.costs); state.alternative = clone(scenario.alternative); state.selected = 0;
      state.nextProfileId = 1 + Math.max(0, ...state.orgs.map(p => { const match = /^profile-custom-(\d+)$/.exec(p.id || ''); return match ? Number(match[1]) : 0; }));
      $('alt-threshold').value = state.alternative.thresholdLog10; renderAll(); $('export-status').textContent = 'Scenario imported and checksum verified.';
    } catch (err) { $('export-status').textContent = 'Import failed: ' + err.message; }
    finally { e.target.value = ''; }
  });
  bindProfileInputs(); renderAll();
})();
