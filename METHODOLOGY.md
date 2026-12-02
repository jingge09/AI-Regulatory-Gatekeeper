# Methodology and legal rule map

**Model version:** 0.2.0  
**Legal text review date:** 1 December 2026  
**Primary text:** Regulation (EU) 2024/1689, consolidated EUR-Lex text dated 27 July 2026; amended in part by Regulation (EU) 2026/1744.  
**Purpose:** Explore selected regulatory design and assumed resource-burden scenarios. This document is not legal advice.

## 1. Analytical question

How do selected GPAI provider duties change across hypothetical organizational profiles when a policy designer changes the compute threshold or duty set? The model shows (a) modeled scope and trigger states, (b) duties, (c) editable assumed cost ranges, (d) a budget-normalized burden proxy, and (e) a separate qualitative safety-duty display. It does not estimate actual compliance expenditure, safety performance, market entry/exit, regulatory quality or causal effects.

## 2. Unit of analysis

One hypothetical GPAI model-provider profile under one baseline or counterfactual policy. Profile inputs describe a model/provider scenario, not a legal finding about an actual company. Costs are estimated annual incremental cost inputs per obligation and are identical across profiles until edited.

## 3. Scope assumption

For the modeled duties to appear, the profile must select both (1) “acts as a GPAI model provider” and (2) “model is placed on the EU market.” This simplifies the Act’s provider and territorial scope. It does not resolve whether a particular actor is a provider, whether a model meets the GPAI definition, whether an own model has been placed on the market, whether a research exclusion applies, or how the Act applies to a complex supply chain. Third-country provider establishment is not required by this simplified toggle; the model does not encode all Article 2 details.

## 4. Article 51 trigger logic

Under Article 51(1), a GPAI model is classified as systemic risk if either it has high-impact capabilities evaluated using appropriate technical tools and methodologies (point (a)), or the Commission makes a designation decision (point (b)). Article 51(2) presumes high-impact capabilities when cumulative training compute is **greater than** 10^25 FLOPs. The current model uses training compute as log10 FLOPs and a strict `>` comparison.

The profile has separate high-impact-capability and Commission-designation assumptions. A rebuttal is applied only when a scenario author checks “Commission accepts a substantiated Article 52 rebuttal.” Under Article 52(2)–(3), a provider may submit substantiated arguments that, exceptionally, a model does not present systemic risks despite meeting Article 51(1)(a); the Commission may reject insufficient arguments. In this simplified engine, an accepted rebuttal removes the Article 51(1)(a) capability path, whether the capability was directly assumed or presumed by compute. It does not override the separate Commission designation path. The UI clarifies that a provider cannot self-certify this result. Notification and the complete Article 52 procedure are not implemented.

The counterfactual threshold is an analyst-defined policy variable from 10^20 to 10^30 FLOPs. It is not law. The same independent triggers remain active under the counterfactual, so changing the compute threshold alone does not remove those paths.

## 5. Article 53 duty mapping

Each duty group maps to one provision:

| ID | Provision | Modeled duty |
|---|---|---|
| 53a | Article 53(1)(a) | Technical documentation of the model, training/testing process and evaluation for authorities |
| 53b | Article 53(1)(b) | Information and documentation for downstream AI-system providers |
| 53c | Article 53(1)(c) | Policy to comply with EU copyright and related-rights law |
| 53d | Article 53(1)(d) | Public, sufficiently detailed summary of training content |

Article 53(2) exception logic is represented by four scenario flags: free/open-source licence permitting access, use, modification and distribution; public weights; public architecture information; and public usage information. Only if every flag is true and the model is not systemic-risk does the engine omit 53a and 53b. It retains 53c and 53d. This checkbox model is an educational simplification, not a legal qualification test. Other consequences, such as Article 54 authorized-representative requirements, are outside scope.

## 6. Article 55 duty mapping

All four Article 55(1) groups are added when systemic risk is modeled:

- 55a: model evaluation, including adversarial testing;
- 55b: assessment and mitigation of systemic risks;
- 55c: tracking, documentation and reporting of serious incidents and corrective measures;
- 55d: adequate cybersecurity for the model and physical infrastructure.

Descriptions are concise summaries, not verbatim legal text. The EUR-Lex provision is controlling.

## 7. Transitional timing

Article 111(3) provides that providers of GPAI models placed on the market before 2 August 2025 must take necessary steps to comply by 2 August 2027. A model-entry date before 2 August 2025 triggers a visible transition flag (as of the prototype’s fixed legal reference date, 1 December 2026). The obligation comparison and cost panel still display the full obligation set; costs are not prorated or described as currently incurred. A future release must update the fixed reference date and verify any legal amendments.

## 8. Cost and burden model

Each duty has user-editable synthetic annual cost values: low, base and high. The user must maintain `low ≤ base ≤ high`. The engine sums applicable costs:

`assumed total cost = sum(assumed cost for each modeled duty)`

`assumed burden ratio = assumed total cost / assumed annual resource budget`

The ratio is dimensionless. It can support relative scenario comparison only under the inputs. It is **not** an estimate of actual market exclusion, affordability, regulatory capture, company survival or safety equivalence. If duty settings change, the engine changes the cost sum but not safety. No cost value comes from a company, survey, audit or empirical dataset.

The table's “potential access-barrier signal” is a simple boolean: whether the selected scenario's base synthetic cost is at least the profile's assumed budget. It is only a flag for inspecting an extreme assumption. A below-budget result does not prove that no barrier exists, and an above-budget result does not establish actual exclusion or exit.

## 9. Uncertainty

The prototype’s compute sensitivity control evaluates lower and upper endpoints using the selected compute estimate ± its stated margin and the alternative threshold ± the sensitivity margin. It reports whether modeled trigger status changes at those endpoints. It does not assign probabilities or calculate a confidence interval. Low/base/high costs are scenario ranges, not sampled distributions. No Monte Carlo simulation is performed.

## 10. Reproducibility

Scenario JSON stores the engine version, policy inputs, profiles and cost assumptions. A deterministic FNV-1a checksum is computed over canonical key-sorted scenario JSON, excluding export timestamp and checksum. This is a reproducibility/integrity fingerprint, **not** a cryptographic security signature. Calculations are deterministic and local; no random sampling or external API is used.

## 11. Legal sources

- [Consolidated Regulation (EU) 2024/1689, EUR-Lex, 27 July 2026](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02024R1689-20260727)
- [Regulation (EU) 2026/1744, Digital Omnibus on AI](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng)
- European Commission AI Act Service Desk: [Article 51](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-51), [Article 52](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-52), [Article 53](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-53), [Article 55](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-55), [Article 111](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111).

The Service Desk’s explanatory summaries are not legally binding. No qualified legal reviewer has independently validated this map. See `VALIDATION_REPORT.md` for exactly what has and has not been checked.
