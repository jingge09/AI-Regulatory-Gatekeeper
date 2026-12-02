# Audit of uploaded v0.1 prototype

**Audit date:** 1 December 2026  
**Source:** Uploaded standalone HTML plus the uploaded `AI_Regulatory_Gatekeeper_Source.zip`.  
**Disposition:** Retained as input evidence only; the v0.2.0 project is a reviewed rewrite, not an incremental patch to the old UI.

## Files inspected

The archive contained `build.py`, `test-results.txt`, `VALIDATION.md`, `engine.js`, `test_engine.js`, `README.md`, `index.html`, `template.html`, `test_browser.py`, `feedback_template.csv` and `browser-test-results.txt`. The standalone uploaded HTML and archived `index.html` had the same SHA-256 digest. The build script substituted `engine.js` at the `/* ENGINE */` placeholder in `template.html` to produce `index.html`.

## Re-executed test evidence

- The uploaded `test_engine.js` suite was rerun with Node v24.22.3: **14 passed, 0 failed**.
- The uploaded `test_browser.py` was rerun with Playwright 1.62.0: the browser did not start. The `/usr/bin/chromium` wrapper reported that `/usr/lib/chromium/chromium` was missing and exited 127. The archived `browser-test-results.txt` claims prior passes, but could not be independently reproduced here and is not treated as current verification.

## Material findings

1. **Open-source input was too coarse.** The old engine accepted one boolean and therefore could apply the Article 53(2) exception without separately checking license, weights, architecture information and usage information. The new profile exposes those conditions individually and exempts only the two named documentation duties for non-systemic models.
2. **Rebuttal handling was too narrow.** The old logic kept a systemic label whenever the user selected an independent high-impact flag, even if the scenario assumed a Commission-accepted rebuttal. Article 52(2)–(3) concerns the Article 51(1)(a) capability path; the v0.2 model allows the explicit accepted-rebuttal assumption to remove that path while leaving a separate Commission-designation path active.
3. **Scope was assumed rather than tested.** The old README disclosed that it assumed an in-scope GPAI provider. The new app exposes provider and EU-market assumptions and labels the screen as simplified, not a legal conclusion.
4. **Transition timing was absent.** The prior prototype did not model Article 111(3). The new one flags pre-2 August 2025 market placement and the 2 August 2027 compliance deadline; the costs still represent full-period assumptions and are not described as currently incurred.
5. **Results were mostly cost-focused.** The old UI showed duties and an incremental-cost/budget ratio but did not give a sufficiently prominent separate safety boundary or access-barrier caveat. The new app displays obligations, synthetic burdens and a threshold signal separately and disclaims safety, market exit and regulatory-quality inference.
6. **Rendering used `innerHTML`.** The old template interpolated profile labels and generated result text into HTML strings. The bundled profiles were fixed examples, so this was not a demonstrated exploit in the submitted version; it was brittle for future user-supplied profiles. The new UI constructs DOM nodes and renders text safely.
7. **Scenario export did not verify imported scenarios.** The old prototype exported JSON but had no import/round-trip flow or checksum. The new export captures inputs and engine version; import validates schema, version and fingerprint.
8. **Evidence labels needed strengthening.** Old docs correctly identified example profiles and costs as synthetic. The rewrite keeps that distinction visible in the app, method notes, tests and application draft.

## Remaining limitations

The rewrite has not received independent legal review, browser end-to-end testing, screen-reader review or user validation. This is stated in `VALIDATION_REPORT.md` and the application draft. The source audit and coded tests do not substitute for those reviews.
