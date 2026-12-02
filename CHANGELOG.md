# Changelog

## 0.2.0 — 2026-12-01 — local research prototype

- Replaced the original single-page proof of concept with a responsive, dependency-free app.
- Added explicit GPAI-provider/EU-market assumptions, an Article 53(2) multi-condition checklist, high-impact and designation inputs, and a Commission-accepted rebuttal assumption.
- Added Article 111(3) legacy-model transition flag, threshold counterfactuals, per-duty alternative toggles, editable hypothetical organizations, editable low/base/high synthetic cost assumptions, rule trace, comparative chart, burden ratios, and compute sensitivity endpoints.
- Added JSON scenario export/import with deterministic FNV-1a checksum, and local-only operation.
- Added 20 engine tests, four integration tests, six static accessibility checks, and five Playwright browser smoke tests. Browser tests are included but skipped here because the browser binary is unavailable.
- Added documentation, security guidance, application draft, competitive scan, and a blank user-validation protocol. No external user validation or publication is claimed.

## 0.1.0 — 2026-12-01 — uploaded proof of concept

- Initial local prototype compared selected Article 53/55 duty groups across five synthetic profiles.
- Existing Node tests: 14 passed when rerun in this environment.
- Existing Playwright browser test could not start because `/usr/bin/chromium` referenced a missing `/usr/lib/chromium/chromium` binary.
- Audit identified that one “open-source” checkbox compressed several statutory conditions and that the code used `innerHTML` for rendered scenario text. The replacement makes conditions explicit and uses DOM text nodes for dynamic user data.
