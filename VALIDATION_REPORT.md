# Validation report

**Prototype:** AI Regulatory Gatekeeper 0.2.0  
**Execution date:** 1 December 2026  
**Environment:** Node v24.22.3; Python 3.12.16; Playwright Python 1.62.0; container provides `/usr/bin/chromium` launcher but no working Chromium executable.  
**Status:** Local unit and static accessibility checks pass. A GitHub-hosted workflow also passed all five Playwright browser smoke tests on 2 December 2026 (commit `ba6da723021f5c3fb9d14508b31dd85d8ad34e3e`; [workflow run](https://github.com/jingge09/AI-Regulatory-Gatekeeper/actions/runs/46778659502)). Pages deployment is not yet enabled. No independent legal review or external user validation has been performed.

## 1. Summary of actual results

| Check | Actual result | What this establishes |
|---|---|---|
| Engine/unit and boundary tests: `node --test tests/test_engine.js` | **20 passed, 0 failed** | Deterministic rule outputs for tested Article 51, 53, 55 and 111(3) scenarios; threshold and date boundaries; cost arithmetic; input rejection; checksum ordering; cost-to-budget signal semantics. |
| Integration tests: `node --test tests/test_integration.js` | **4 passed, 0 failed** | Baseline/counterfactual data flow, Article 53(2) exception through cost totals, out-of-scope behavior, and scenario input round-trip. |
| Combined test run: `node --test tests/*.js` | **24 passed, 0 failed** | 20 unit plus 4 integration tests run together. Raw output: `tests/node-test-results.txt`. |
| Static accessibility checks: `python3 tests/accessibility_static.py` | **6 passed, 0 failed** | Basic HTML landmarks, label association, focus/reduced-motion hooks, text contrast palette, safe external link attributes and no obvious horizontal min-width. Static checks only. |
| Local browser smoke tests: `python3 tests/browser_smoke.py` | **Skipped (0 executed)** | The local environment lacks Playwright's Chromium binary. |
| GitHub Actions browser smoke tests | **5 passed, 0 failed** | Playwright exercised threshold boundaries, Article 53 conditions/designation, counterfactual duty and cost controls, scenario export/import, responsive overflow, keyboard focus and console errors. [Run details](https://github.com/jingge09/AI-Regulatory-Gatekeeper/actions/runs/46778659502). This is automated smoke coverage, not a manual cross-browser or assistive-technology review. |
| GitHub Actions combined CI | **Passed** | Unit/integration, static accessibility, browser smoke and syntax steps passed on commit `ba6da723021f5c3fb9d14508b31dd85d8ad34e3e`. |
| GitHub Pages deployment workflow | **Failed: Pages not enabled** | `actions/configure-pages@v5` could not find an enabled Pages site. Configure the repository's Pages source as GitHub Actions, then rerun deployment. |
| JavaScript parser: `node --check src/engine.js && node --check src/app.js` | **Pass** | Both source files parse without syntax errors. Does not verify runtime DOM behavior. |
| Local HTTP asset smoke test | **4 responses passed** | The page, engine, app and stylesheet each returned HTTP 200 with non-empty bodies from a temporary local static server. Raw output: `tests/http-smoke-results.txt`. This verifies serving, not browser rendering. |
| Legacy uploaded engine tests: `node --test test_engine.js` | **14 passed, 0 failed** | The uploaded v0.1 engine tests passed when rerun. |
| Legacy uploaded browser test: `python3 test_browser.py` | **Failed to launch browser; no tests executed** | `/usr/bin/chromium` emitted a wrapper error and could not find `/usr/lib/chromium/chromium`. The bundled old browser-test result text was not treated as current evidence. |
| Live browser review | **Not completed** | No visual, keyboard, screen-reader or cross-browser claim is made. |
| External user validation | **Not started** | No participants, feedback, adoption or partner claims are made. See `USER_VALIDATION_PROTOCOL.md`. |
| Qualified legal review | **Not completed** | Source-linked legal mapping was checked against official text and Commission pages, but is not independently validated. |

## 2. Unit and regulatory rule validation

The current 20 Node unit tests cover:

- strict `>` comparison at and just above Article 51's compute threshold;
- high-impact-capability and Commission-designation paths;
- an accepted Article 52 rebuttal removing the Article 51(1)(a) capability path while a Commission designation remains;
- all four Article 53 duty groups;
- all four modeled conditions for the limited Article 53(2) exception;
- no Article 53(a)/(b) exception for systemic-risk models;
- all four Article 55 duties;
- out-of-modeled-scope profiles;
- counterfactual duty toggles;
- low/base/high cost sums, ratio calculations and duty-removal cost arithmetic;
- invalid thresholds, budgets, negative costs and calendar dates;
- Article 111(3) date boundary on 2 August 2025;
- deterministic analysis and canonical checksum behavior;
- compute uncertainty endpoint sensitivity.
- cost-at-or-above-budget signals are labeled as synthetic thresholds and explicitly not market access evidence.

Passing these tests means the engine behaves as written for these input cases. It does not prove that its simplified legal map is complete or that any real provider is legally in scope.

## 3. Integration and reproducibility checks

Four integration tests exercise baseline/counterfactual trigger-to-duty-to-cost output, the Article 53(2) exception and its cost effect, out-of-scope output, and scenario serialization/checksum/result round-tripping. `analyze()` runs deterministically on the same input, and the FNV-1a fingerprint is key-order-independent for equivalent JSON objects. The export/import UI flow has Playwright coverage in `tests/browser_smoke.py`, but that test was not executed here, so full browser import/export is not yet verified.

## 4. Accessibility checks and gaps

The six static checks passed for semantic landmarks and heading structure, accessible labels on static controls, focus-visible/reduced-motion CSS, live status/error regions, a muted-text contrast palette, external-link safety and absence of an obvious page-level minimum width. Runtime-created profile and cost controls are programmatically labeled in source but need browser/assistive-technology validation.

Not yet tested: WCAG 2.2 AA conformance, screen readers, zoom/reflow, forced-colors, color contrast with an automated analyzer, focus order in all dynamic states, chart text alternatives in a browser, mobile browsers or keyboard-only end-to-end completion. Static checks are not an accessibility certification.

## 5. Browser and deployment evidence

The local Playwright runner reported that no executable existed at its expected cache path; the legacy runner also could not launch its system Chromium wrapper. The GitHub-hosted Playwright run subsequently installed Chromium and passed all five browser smoke tests (run linked above). This still does not substitute for manual visual inspection, multiple browser engines, screen-reader testing or full WCAG conformance testing.

The GitHub Pages deployment run failed during `actions/configure-pages@v5` because the repository has no Pages site configured. Its log recommends enabling Pages with GitHub Actions as the publishing source. After the owner changes that one-time repository setting, a new push or manual workflow run can verify deployment.

## 6. Defects addressed in the v0.2 rewrite

- Replaced one boolean open-source flag with four visible Article 53(2) conditions.
- Added separate provider/EU-market assumptions and exposed the Commission-accepted rebuttal as an assumption rather than a provider self-declaration.
- Added Article 111(3) legacy transition date flag and strict compute boundary coverage.
- Replaced string-built `innerHTML` rendering with DOM nodes and text content for names and user inputs.
- Added cost ranges and validation; removed identical fixed-cost claims as if they were empirical.
- Added policy counterfactual toggles, source trace, scenario import/export, deterministic checksum and explicit safety/burden distinction.
- Added limitations and the no-external-user/no-live-deployment statements in the interface and documents.

## 7. Reproduction commands

Run from the project root:

```sh
node --test tests/*.js
python3 tests/accessibility_static.py
python3 tests/browser_smoke.py
node --check src/engine.js && node --check src/app.js
```

Raw outputs from the executed unit, integration, static accessibility, browser-preflight, syntax and HTTP checks are included under `tests/`. The browser output explicitly records a skipped suite. This report records the actual current environment limitations rather than substituting expected results.
