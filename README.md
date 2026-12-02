# AI Regulatory Gatekeeper

**A browser-based research prototype for simulating how selected AI safety obligations and assumed resource burdens vary across hypothetical model providers.**

The project focuses on EU AI Act Articles 51, 53 and 55. It lets users compare the statutory compute presumption with a hypothetical alternative, inspect rule assumptions, compare editable organization archetypes, examine synthetic cost ranges, and export/import a reproducible JSON scenario.

> **Research tool, not legal advice.** Profiles, annual budgets and costs are synthetic. The model does not determine compliance, predict market exit, measure the quality of regulation, or estimate safety outcomes. A lower modeled cost does not establish equivalent safety or a better policy.

## Run locally

No package installation, backend, API key or telemetry is required.

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` in a current browser. The app can also be opened as `index.html`; serving it locally is recommended for reliable download behavior. Official legal source links require internet access. All calculations run client-side.

## Current status

- Working local prototype: editable hypothetical profiles, EU market/provider scope assumptions, Articles 51/53/55 rule mapping, Article 53(2) checklist, Article 111(3) transition flag, alternative threshold and duty toggles, low/base/high synthetic costs, burden comparison, compute sensitivity, source trace, and JSON export/import.
- Automated verification: 20 unit tests, 4 integration tests, 6 static accessibility checks and 5 Playwright browser tests passed in GitHub Actions. The local environment still lacks Chromium. See [`VALIDATION_REPORT.md`](VALIDATION_REPORT.md) and the [successful workflow run](https://github.com/jingge09/AI-Regulatory-Gatekeeper/actions/runs/46778659502).
- No external user study, public deployment, contributors, partnerships, legal expert review, or market validation is claimed.
- California SB 53 is not implemented.

## Use the simulator

1. Review the “Rules, assumptions & limits” section.
2. Set the counterfactual threshold and select which duty groups it retains.
3. Select or add a hypothetical provider profile. Scope flags, compute estimate, market-entry date, budget and Article 53(2) conditions are editable.
4. Edit the synthetic low/base/high cost assumptions if useful.
5. Read modeled duty sets, costs, budget ratios, source trace and the separate safety limitation. The compute sensitivity panel checks endpoints; it is not a probability estimate.
6. Export JSON to preserve the scenario. Import verifies a deterministic checksum before restoring it.

## Model scope and legal basis

The rule engine assumes a GPAI model provider and an EU-market placement when those two profile fields are selected. It models Article 51(1) systemic-risk routes as (a) high-impact capability, (b) Commission designation, and (c) Article 51(2)'s strict `> 10^25 FLOPs` presumption. An accepted rebuttal is represented only as an explicit scenario assumption. It is not self-certification.

For non-systemic models meeting all modeled Article 53(2) conditions, only Article 53(1)(a) and (b) are removed. Article 53(1)(c) copyright-policy and (d) training-content-summary duties remain. Models with systemic risk receive all four modeled Article 53 duty groups plus four Article 55 duty groups. The model also flags the Article 111(3) transition for GPAI models placed on the EU market before 2 August 2025, which must take necessary steps to comply by 2 August 2027. The duty and cost comparisons still show the full obligation set during that transition.

The controlling reference is the [`EUR-Lex consolidated Regulation (EU) 2024/1689 as of 27 July 2026`](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02024R1689-20260727). The legal map was checked against the European Commission AI Act Service Desk articles 51–55 and 111 on 1 December 2026. This does not constitute independent legal review. See [`METHODOLOGY.md`](METHODOLOGY.md) for clause-level mapping and exclusions.

## Project files

- `index.html`, `styles.css`, `src/engine.js`, `src/app.js`: standalone front end and deterministic rule engine.
- `tests/`: rule/unit, static accessibility and Playwright browser tests.
- `feedback_template.csv`, `USER_VALIDATION_PROTOCOL.md`: blank user-feedback instrument and proposed recruitment/testing protocol. No participants have been recruited or tested.
- `METHODOLOGY.md`, `TECHNICAL_ARCHITECTURE.md`, `DATA_DICTIONARY.md`, `VALIDATION_REPORT.md`: model and verification records.
- `LEGACY_AUDIT.md`: findings from the uploaded v0.1 source and tests, including the rerun browser limitation.
- `COMPETITIVE_ANALYSIS.md`: scoped scan of adjacent tools and Mozilla projects; it makes no first-in-the-world claim.

## Testing

```sh
node --test tests/*.js
python3 tests/accessibility_static.py
python3 tests/browser_smoke.py
node --check src/engine.js
node --check src/app.js
```

For the browser test, install a Playwright-compatible Chromium first (for example `python3 -m playwright install chromium`) or set `BROWSER_EXECUTABLE` to an available browser. A skipped browser suite is not a pass. Test scope and actual results are in `VALIDATION_REPORT.md`.

## Open-source and AI-development disclosure

This project was developed with substantial AI assistance during a coding and research-assistance session. The initial uploaded proof of concept was audited and then replaced with this v0.2.0 implementation. AI assistance included code drafting, legal-source discovery, test design, documentation and application copy. No independent human legal review or real user validation has yet been completed. The applicant should review, understand and edit every claim before submitting or publishing. Code is offered under the MIT License; source text in the EU legal links remains governed by its respective source terms.

## Publication status

The public repository is [`jingge09/AI-Regulatory-Gatekeeper`](https://github.com/jingge09/AI-Regulatory-Gatekeeper). The Pages deployment workflow is in `.github/workflows/pages.yml`; a live demo URL will be documented only after deployment is verified.

## License

MIT; see [`LICENSE`](LICENSE).
