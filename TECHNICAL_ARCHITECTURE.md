# Technical architecture

## Overview

AI Regulatory Gatekeeper is a static browser application. It has no server component, database, account system, analytics or external calculation service. Legal-source hyperlinks are opened only when a user chooses them. User-entered profile, cost and policy data stay in page memory unless the user explicitly exports a JSON file.

```mermaid
flowchart TD
  A[User inputs] --> B[Browser UI]
  B --> C[Deterministic rule engine]
  C --> D[Duty sets and scope states]
  D --> E[Cost arithmetic and sensitivity]
  E --> F[Chart, table and rule trace]
  B --> G[JSON export or import]
  G --> B
```

## Source layout

- `index.html`: semantic document, form structure, disclosures and links.
- `styles.css`: responsive layout, focus indicators, reduced-motion behavior and visualization styles.
- `src/engine.js`: UMD-style dependency-free rule and arithmetic module. Exported as `Gatekeeper` in browsers and CommonJS in Node.
- `src/app.js`: DOM event handling, state, rendering, scenario import/export and checksum display.
- `tests/test_engine.js`: Node unit, boundary, rule validation and reproducibility checks.
- `tests/accessibility_static.py`: source-level semantic/accessibility regression checks.
- `tests/browser_smoke.py`: Playwright checks for controls, boundary behavior, export/import, mobile overflow and browser exceptions.
- `.github/workflows/ci.yml`: proposed CI workflow for rules, static accessibility, browser tests and JavaScript syntax.
- `.github/workflows/pages.yml`: proposed static GitHub Pages deployment workflow; remote Pages activation has not occurred.

## Data flow

1. `src/app.js` initializes cloned synthetic profiles, cost ranges and the counterfactual defaults from `src/engine.js`.
2. An edit updates local in-memory state. User-provided strings are rendered with `textContent` or created text nodes.
3. The UI passes each profile to `evaluate(profile, policy)` for baseline and counterfactual trigger states.
4. `obligationSet()` applies alternative-duty toggles. `burden()` sums the associated low/base/high inputs and divides each by that profile’s assumed annual budget.
5. `analyze()` returns comparison rows; the app renders cards, CSS bar comparisons, a table and linked article trace.
6. Export serializes the full model input and calculates a deterministic FNV-1a fingerprint. Import validates shape and fingerprint before restoring inputs.

## Rule engine interface

- `inScope(profile)` checks the user-selected provider and EU-market flags.
- `openSourceQualifies(profile)` checks four user-selected Article 53(2) flags.
- `evaluate(profile, policy)` applies selected Article 51 trigger logic and returns modeled IDs plus reasons and transition information.
- `obligationSet(result, policy)` applies counterfactual switches without changing the statutory trigger result.
- `burden(result, costs, budget, policy)` computes low/base/high sums and ratios.
- `analyze(profiles, baselinePolicy, alternativePolicy, costs)` produces deterministic comparison rows.
- `policySensitivity(profile, policy, margin)` evaluates the low, center and high endpoints for trigger sensitivity.
- `stableStringify()` and `checksum()` support canonical scenario fingerprints.

## Security and privacy boundaries

The app is static, does not make network requests for calculations, and contains no user accounts or server-side data collection. It does not call `eval`, build HTML from user profile strings, or execute imported JSON. The import file is limited to 1 MB, parsed as JSON and validated before assignment. Scenario files remain on the user’s device unless the user independently shares them. The FNV-1a checksum detects accidental changes; it is not cryptographic and does not authenticate an author.

GitHub Actions are configured in files but have not run against a public repository. Dependency updates, browser policy and GitHub Pages audience settings remain publication-time responsibilities.

## Design limits

The application is intentionally static and local. It does not calculate organization-specific legal status, model safety, administrative burden based on staff data, jurisdictional conflicts, timelines beyond the selected Article 111(3) transition, or empirical population effects. Screen-reader behavior and browser rendering still need real browser testing.
