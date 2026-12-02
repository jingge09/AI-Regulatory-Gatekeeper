# Security policy

## Supported scope

This is a static client-side research prototype. It is not designed to accept confidential, personal, classified or commercially sensitive data. It stores scenario state in memory; a JSON download is written only when the user asks the browser to export it. There is no project-controlled server, analytics endpoint, account service or third-party calculation API.

## Reporting an issue

For a non-sensitive bug, open a GitHub issue after the repository is public. For a suspected security or privacy issue, do not include exploit details or affected user data in a public issue. Contact the project maintainer through the private contact method listed in the public repository once established. The repository and private security contact are not yet public.

## Current safeguards

- User-entered strings are rendered with DOM text nodes or `textContent`; user data is not interpolated into `innerHTML`.
- Imported files are parsed as JSON, limited to 1 MB, schema-checked and fingerprint-checked. No imported code is evaluated.
- Policy normalization uses an allowlist of known obligation IDs.
- The app does not transmit input data. External links open only after user action and use `rel="noreferrer"`.
- The deterministic FNV-1a checksum is not cryptographic, is not an author signature and does not protect a file against a deliberate edit with a recomputed checksum.

## Limitations and maintenance

Static HTML hosting, GitHub Actions and dependency/action updates introduce their own risks. The deployment workflow uses major-version GitHub Actions tags and should be reviewed or pinned before a high-assurance release. The application has not had a penetration test, browser security audit or external threat-model review. Do not describe it as security-certified.

Report a concern privately; avoid submitting real user data or company-confidential details. During development, include only synthetic scenario examples in issues and pull requests.
