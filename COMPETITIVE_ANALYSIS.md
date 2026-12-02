# Competitive and adjacent-project scan

**Prepared:** 1 December 2026  
**Purpose:** Establish the tool’s closest known comparators and a defensible project distinction.  
**Scope:** Publicly discoverable AI Act checkers, regulatory assessment tools, and Mozilla Foundation fellowship work. This is a scoped desk scan, not an exhaustive global market census.

## Summary

There are already official and independent tools for browsing AI Act text, triaging which obligations may apply, or assessing risks of automated decision systems. AI Regulatory Gatekeeper should not be pitched as the first AI regulation checker, the first impact assessment, or a compliance replacement.

Its proposed distinction is narrower: a transparent policy-design sandbox that compares a selected regulatory trigger and duty set across differently resourced **hypothetical** GPAI provider profiles, while showing statutory duties separately from editable cost assumptions and explicitly warning that a lower burden ratio is not a safety result. The distinction is a feature comparison, not a claim of global novelty. It needs feedback from target users and further testing before product-market fit can be asserted.

## Comparable tools

| Project | What it does (from public description) | Difference from Gatekeeper | Evidence / caveat |
|---|---|---|---|
| European Commission AI Act Explorer | Search and browse the Regulation by provision, chapter, recital and annex. | Legal-text navigation rather than organizational cost distribution or counterfactual policy simulation. | [AI Act Explorer](https://ai-act-service-desk.ec.europa.eu/en/ai-act-explorer). Official source; Explorer text uses consolidated Regulation dated 27 July 2026. |
| European Commission AI Act Compliance Checker | Helps users understand which rules may apply to an AI system and obligations for providers, deployers and other operators. | Broad scope/role triage. Gatekeeper focuses on selected GPAI model-provider rules and cross-profile comparisons. | [Official checker](https://ai-act-service-desk.ec.europa.eu/en/eu-ai-act-compliance-checker). It is the closest official compliance-navigation comparator. |
| EU AI Act Compliance Checker / AI Act Explorer (artificialintelligenceact.eu) | Interactive decision tree and PDF flowchart for actors and obligations across the Act; includes GPAI questions and duty explanations. | Compliance questions and obligations rather than comparative synthetic organization budgets and policy counterfactuals. | [Checker](https://artificialintelligenceact.eu/assessment/eu-ai-act-compliance-checker/). The site's own changelog records updates to GPAI and role logic; check current version before comparing. |
| EU AI Act Risk Checker (GitHub) | Browser-based triage of AI Act risk tier, obligations, responsible actors and application dates; provides article citations. | Its described purpose is legal triage across the Act. Gatekeeper is a narrower distributional-policy research model, not a compliance classifier. | [Repository](https://github.com/tomdxb0004/eu-ai-act-risk-checker). Public repository README inspected; its claims are author-described, not independently validated here. |
| Regulation AI checklist | Compliance-oriented checklist with actor selection, obligations, completion status and gap-analysis score. | Compliance workflow and gap score versus editable comparative policy scenarios, burden ranges, assumptions and duty/safety separation. | [Checklist](https://www.regulation-ai.eu/en/tools/compliance-checklist/). Public product description only; no performance claims assessed. |
| Government of Canada Algorithmic Impact Assessment (AIA) | Questionnaire used under Canada's Directive on Automated Decision-Making to assess impact level for government automated decision systems. | Public-sector use-case risk/impact assessment; Gatekeeper models selected obligations for GPAI model providers and hypothetical resource burden. | [Government guidance](https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/responsible-use-ai/automated-decision-making/algorithmic-impact-assessment.html) and [open-source JS project](https://github.com/canada-ca/aia-eia-js). Different jurisdiction and regulated actor. |

## Mozilla Foundation adjacency

- Mozilla’s 2022–2024 Senior Fellows in Trustworthy AI and Tech Policy included policy and community-governance work, including Brandi Geurkink’s *The Lifecycle of Community-Led Governance of AI Systems*. That is adjacent in values and governance questions, but the public material reviewed does not describe an EU GPAI burden-comparison simulator. [Mozilla retrospective](https://www.mozillafoundation.org/en/blog/collaboration-and-impact-on-trustworthy-ai-a-review-of-mozillas-senior-fellowships/).
- Mozilla’s 2026 Fellows include projects involving AI in court systems, journalism and public-interest data. These reflect the Foundation’s broader AI/public-interest portfolio; they are not treated as direct product competitors. [2026 cohort](https://www.mozillafoundation.org/en/what-we-do/grantmaking/fellowship/2026-mozilla-fellows/).
- Mozilla’s 2027–2028 focus area “Raising p(bloom)” explicitly frames work around AI benefits and challenges to gatekeeping associated with safety claims. Gatekeeper’s fit is a proposal to make distributional assumptions inspectable; no affiliation, invitation or endorsement is implied. [2027 call](https://www.mozillafoundation.org/en/what-we-do/grantmaking/fellowship/2027-call-for-applications/).

## Defensible contribution

The current prototype brings together five design choices in one small, source-linked research artifact:

1. Models a specific, explainable set of EU GPAI obligations rather than all AI Act roles.
2. Compares the current statutory compute presumption with a clearly labeled hypothetical threshold and obligation set.
3. Compares costs against editable, synthetic resource budgets across organization archetypes without presenting archetypes as real providers.
4. Exposes the assumed inputs, statutory source, rule result, low/base/high cost range and a deterministic export checksum.
5. Displays safety duties and financial burden as distinct outputs and does not infer safety equivalence, market exit or regulatory quality from a cost reduction.

These choices may offer a useful complementary perspective for policy researchers, open-source maintainers, small developers and civil-society groups. That usefulness is unvalidated; the proposed 3–5 person pilot is a next step, not completed traction.

## Gaps and next scan

- The tool does not yet model measured compliance costs, market concentration, model entry/exit, output safety, or interactions between national regimes.
- No direct review of all commercial products, private/internal tools, academic prototypes or non-English tools was completed.
- A future scan should include EU and U.S. regulatory impact analysis, frontier safety evaluation tools, audit cost studies, standards implementation tools, and stakeholder interviews.
- Before describing the work as distinctive in an application, ask target users which existing tools they use and what decision is still unsupported.

## Sources checked

Official sources and public project pages linked above; searched 1 December 2026. A search for “AI Act GPAI compliance tool simulator,” “AI regulatory impact assessment simulator,” and prior Mozilla AI governance fellow projects supplemented direct review. URLs and product descriptions are time-sensitive; recheck before external publication.
