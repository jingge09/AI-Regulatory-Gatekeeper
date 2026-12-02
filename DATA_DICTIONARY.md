# Data dictionary

All profile values currently bundled with the application are synthetic. No actual provider, company, nonprofit or lab is represented.

## Scenario export top level

| Field | Type | Meaning |
|---|---|---|
| `schema` | string | Scenario format identifier: `ai-regulatory-gatekeeper/scenario-v1`. |
| `engineVersion` | string | Rule-engine version used to create the file. |
| `baseline` | object | Baseline threshold (25 log10 FLOPs) and included-duty map. |
| `alternative` | object | Counterfactual threshold and per-duty inclusion map. |
| `organizations` | array | Hypothetical provider profiles and editable assumptions. |
| `costs` | object | Low/base/high annual synthetic cost values per obligation ID, in EUR. |
| `checksum` | string | FNV-1a fingerprint over canonical scenario JSON. Integrity convenience, not a cryptographic signature. |
| `exportedAt` | ISO timestamp | Export time; excluded from fingerprint. |
| `note` | string | Synthetic-data and not-legal-advice notice. |

## Organization profile

| Field | Type / unit | Meaning |
|---|---|---|
| `id` | string | Local profile key; does not identify a real organization. |
| `name` | string | User-editable hypothetical label. Avoid confidential information. |
| `type` | category | Descriptive archetype only; does not affect rule evaluation. |
| `computeLog10` | number, log10 FLOPs | Hypothetical cumulative training compute estimate. Boundary check uses strict `>`. |
| `computeUncertainty` | number, ± log10 FLOPs | User-provided estimate margin for sensitivity display; not statistical uncertainty. |
| `marketEntryDate` | ISO date | Assumed first placement on EU market; used only for Article 111(3) transition flag. |
| `budgetEur` | number, EUR/year | Assumed resource budget denominator for burden ratios. Synthetic input. |
| `isGpaiProvider` | boolean | User assumption that actor is a GPAI model provider. Not a legal finding. |
| `euMarket` | boolean | User assumption that the model is placed on the EU market. Simplifies scope. |
| `highImpact` | boolean | Scenario assumption that Article 51(1)(a) criterion is met. |
| `designated` | boolean | Scenario assumption that Commission designation under Article 51(1)(b) applies. |
| `rebuttalAccepted` | boolean | Scenario assumption that the Commission accepts a substantiated Article 52(2) rebuttal to the Article 51(1)(a) capability path. Not self-certification; a separate Commission designation remains active. |
| `freeLicense` | boolean | Article 53(2) license condition assumed true. |
| `weightsPublic` | boolean | Article 53(2) public weights condition assumed true. |
| `architecturePublic` | boolean | Article 53(2) public architecture information condition assumed true. |
| `usagePublic` | boolean | Article 53(2) public usage information condition assumed true. |

## Obligation IDs

`53a` = Article 53(1)(a); `53b` = 53(1)(b); `53c` = 53(1)(c); `53d` = 53(1)(d); `55a` = 55(1)(a); `55b` = 55(1)(b); `55c` = 55(1)(c); `55d` = 55(1)(d). Exact short descriptions and official links are in `src/engine.js` and `METHODOLOGY.md`.

## Computed output fields

| Field | Meaning |
|---|---|
| `applicable` | Both user scope toggles are true. Simplified modeled scope only. |
| `computePresumption` | In modeled scope and `computeLog10 > thresholdLog10`. |
| `systemic` | In scope and at least one modeled Article 51 trigger remains after rebuttal assumption. |
| `openSourceException` | In scope, all four open-source flags true, and not systemic. Removes only 53a/53b. |
| `legacyTransition` | EU-market-entry date before 2025-08-02. Displays a due-by date of 2027-08-02. |
| `ids` | Statutory duty groups implied by the simplified trigger/exception scenario. |
| `totals.low/base/high` | Sums of selected assumed costs in EUR. |
| `ratios.low/base/high` | Corresponding total divided by assumed annual budget. |
| `barrierSignal` | Separate baseline and alternative booleans indicating assumed base cost ≥ assumed budget, plus an interpretation string. This synthetic threshold is not evidence of actual access barriers or exclusion. |

## Feedback CSV

The blank `feedback_template.csv` uses anonymous participant IDs and separates task completion from ratings and comments. Consent is a condition to retaining de-identified notes; do not put names or contact information in the CSV.
