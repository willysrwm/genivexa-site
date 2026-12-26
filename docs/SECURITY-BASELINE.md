# GeniVexa Website Security Baseline

Status: Required engineering policy
Scope: Public website, visitor data, newsletter integration, repository, CI and deployment configuration.

## Non-negotiable rules
1. Never commit API keys, passwords, access tokens, private keys, Brevo credentials, recovery codes or personal account secrets.
2. Use environment variables / deployment secrets for future server-side credentials. Public Vite variables are bundled into browser code and MUST NOT contain secrets.
3. Never merge into main, deploy to production, change DNS, purchase services or broaden account permissions without explicit owner approval.
4. Work on the authorized feature branch only. Review diffs before commits and keep changes narrowly scoped.
5. Treat visitor input, query parameters, external API responses and third-party content as untrusted.
6. Collect only data needed for the stated purpose. Keep GeniVexa and FormeVital mailing lists and consent separate.
7. Never claim a security check passed unless it was actually run and its result recorded.

## Current architecture observations
- The site is a Vite + React single-page application hosted on Vercel.
- The newsletter form posts directly from the browser to a Brevo-hosted form endpoint using no-cors. The browser cannot verify the server response; the UI must not claim confirmed subscription based solely on fetch resolving.
- No server-side secret should be placed in the frontend. The public Brevo form URL is not a private credential; protect the form through provider-side anti-abuse controls and monitor abuse.
- A Content Security Policy has not yet been set. Do not add a restrictive CSP until all required script, style, image, font and connection origins have been inventoried and tested; an incorrect policy can break the site.
- The current workflow grants contents: read, appropriately narrow for a build-only job. Keep CI permissions minimal.
- Automated npm audit and CodeQL checks run in GitHub Actions on the authorized feature branch; both checks succeeded on commit `ec1006760b5fce8e420db0782cf445b57c23792e`. Weekly Dependabot updates are configured.
- `package-lock.json` is now committed on the authorized feature branch (lockfileVersion 3) and was checked against the root `package.json` dependency declarations.
- The CI install step has been changed to `npm ci --no-audit --no-fund` so CI installs from the committed lockfile rather than resolving a fresh dependency tree. The updated workflow completed successfully on commit `cc74dae97890e79958c53efb20c8b9e61c4db1f1` (dependency installation, npm audit and production build all passed).
- Route testing, secret-history review, hosting-header verification and a complete security review remain to be performed.

## Hosting response headers
Configure and verify, on Preview first:
- Strict-Transport-Security (HTTPS only)
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- X-Frame-Options: DENY
- Permissions-Policy disabling browser capabilities the site does not need

Do not enable HSTS preload or a restrictive CSP without checking all domains, subdomains, integrations and deployment behavior.

## Development and release controls
- Use supported Node.js and maintained dependencies.
- Prefer reproducible installs with a committed lockfile.
- Run build, npm audit (currently configured to fail on high-severity findings), and CodeQL checks; review high/critical findings before release.
- Keep Dependabot enabled for weekly npm and GitHub Actions dependency update proposals.
- Keep GitHub Actions permissions least-privilege. Pin third-party Actions to reviewed commit SHAs when practical.
- Do not expose source maps or debugging endpoints unnecessarily in production.
- Check for accidental secrets before every release.
- Keep GitHub and Vercel access limited to minimum required permissions; enable MFA on owner accounts.
- Protect the production branch and require review/checks before merging, where available.

## Application and visitor protection
- Validate and constrain all form inputs on the server/provider side where possible; client-side validation alone is not a security boundary.
- Use appropriate anti-spam/rate-limiting and bot protection for public forms.
- Avoid rendering untrusted HTML. If rich HTML is ever needed, sanitize it with a maintained sanitizer.
- Use safe link handling for external destinations and avoid open redirects.
- Ensure privacy/cookie controls match actual tracking and data collection.
- Do not store unnecessary personal data or expose contact lists.
- Keep affiliate disclosures clear; affiliate links must not disguise destinations.

## Incident response
1. Stop risky deployments and preserve relevant logs.
2. Revoke/rotate affected tokens and credentials from the provider dashboard; never paste secrets into chat or commit them.
3. Check GitHub commit history, Actions runs, Vercel deployments, DNS and third-party integrations.
4. Restore from a known-good commit only after identifying the cause.
5. Notify affected users if required by applicable law and incident scope.
6. Document the incident, corrective action and verification.

## Required release security gate
Before production launch, verify:
- HTTPS and security headers on the actual production domain.
- No secrets in repository history, client bundles or logs.
- Dependencies and build pipeline reviewed; no unresolved high/critical exploitable vulnerabilities without documented mitigation.
- Public forms tested for validation, spam resistance, consent and correct list routing.
- Privacy and cookie behavior accurately disclosed.
- All routes, external links and user-input surfaces tested.
- GitHub/Vercel access and MFA reviewed.
- Backup/rollback path known.
- Preview and production configurations compared.

A passing build is not a security audit. Security is continuous and must be rechecked after material changes.