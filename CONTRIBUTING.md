# Contributing

Thank you for considering a contribution. This is a public-interest research prototype; accuracy, traceability, accessibility and clear uncertainty labels matter more than feature volume.

## Before proposing a change

- Open an issue for material legal, methodological or data-model changes so the rationale and scope can be discussed.
- Do not submit real company cost, compute or market-exit claims without a source, permission and methods note. Never replace synthetic profiles with named companies without verified public evidence and careful caveats.
- Keep legal text separate from interpretation and policy assumptions. Cite the clause and link to the current primary source.
- Do not claim that reduced modeled cost means equivalent safety, improved regulatory quality or real-world market entry.
- Do not include personal, confidential or sensitive information in scenarios, feedback or issue reports.

## Development workflow

1. Fork the repository and create a focused branch.
2. Keep the app dependency-free unless a dependency has a clear accessibility, security or maintenance benefit.
3. Add or update unit, boundary and reproducibility tests for rule changes. Add a browser test for user-facing changes.
4. Run `node --test tests/*.js`, `python3 tests/accessibility_static.py`, and `python3 tests/browser_smoke.py` where Chromium is available. State any skipped checks honestly.
5. Update `METHODOLOGY.md`, `DATA_DICTIONARY.md`, `CHANGELOG.md` and the validation record when behavior or legal mappings change.
6. Use text nodes or safe DOM APIs for user-controlled content; do not introduce unsafe HTML injection, remote analytics or data uploads.
7. In the pull request, list the actual commands run, results, limitations and any AI assistance used.

## Legal review

Rule changes should identify the applicable version of the law, article and paragraph. A code test confirms implementation behavior; it does not establish that the legal interpretation is correct. Where reviewers disagree, preserve the disagreement and label the implementation assumption pending legal review.

## Community conduct

Be respectful and specific. Critique code, evidence and claims rather than people. Do not publish identifiable user research notes without explicit consent.
