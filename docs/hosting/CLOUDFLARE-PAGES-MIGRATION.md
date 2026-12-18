# Cloudflare Pages migration assessment

## Purpose

This document records a reversible preview-deployment plan for GeniVexa. It does not authorize or perform a production migration, a DNS change, a domain transfer, or the closure of the existing Vercel project.

## Current repository assessment

- Application: React 18 single-page application built with Vite.
- Build command: `npm run build`.
- Expected static output directory: `dist` (Vite default; confirm in the first Cloudflare preview build).
- Client-side routes are declared in `src/App.jsx`.
- `public/_redirects` contains `/* /index.html 200`, the SPA fallback intended for Cloudflare Pages.
- `vercel.json` is Vercel-specific and is not the Cloudflare routing configuration.
- The current repository tree has no `functions/`, `api/`, or server entry point. The inspected application therefore appears suitable for static hosting without a server runtime.
- The current preview's latest commit has a successful Vercel status, but that is not evidence of a Cloudflare build or a complete browser/end-to-end test.

## External services that remain external

The application currently calls external services from the visitor's browser:

- Unsplash API for the homepage gallery. Its client identifier is present in browser code; treat it as a public client key, not a server secret, and monitor the provider's usage limits and terms.
- RSS2JSON for live AI-news feeds.
- Brevo's hosted form endpoint for newsletter submissions. The current request uses `no-cors`, so the page cannot verify Brevo's response. Changing the hosting provider does not fix this limitation.
- Google Analytics is loaded only after the site's consent logic grants analytics consent.
- Images and fonts are also loaded from external providers.

These dependencies do not currently require Cloudflare Pages Functions. Their availability, CORS behavior, provider limits, and privacy disclosures still need separate verification.

## First Cloudflare Pages preview settings

Use these settings only for a preview deployment connected to the existing feature branch:

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Production branch for this test | `feat/english-first-lightweight-homepage` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | Repository root |
| Environment variables | None identified as required by the inspected Vite build; re-check if future code introduces build-time variables |

Do not point the public production domain at this preview.

## Preview verification checklist

1. Confirm the Cloudflare build completes and publishes the preview URL.
2. Open the homepage and every client-side route directly, including refreshes on `/outils`, `/solution-finder`, `/testing-methodology`, `/blog`, and individual article URLs.
3. Check desktop and mobile layouts.
4. Check the gallery and AI-news sections when their external providers respond and when they fail.
5. Check newsletter form behavior, but do not treat the current browser success message as proof of subscription; confirm receipt in Brevo.
6. Check cookie-consent behavior and confirm analytics does not load before consent.
7. Check images, fonts, sitemap, robots file, metadata, and browser console/network errors.
8. Compare the Cloudflare preview with the existing Vercel preview before considering any production change.

## Migration safeguards

- Keep GitHub as the source repository.
- Keep the existing Vercel preview available during evaluation.
- Do not change DNS, custom domains, or production hosting as part of the preview test.
- Do not add paid services or recurring costs without explicit approval.
- Do not merge the draft pull request or deploy production without explicit approval.
- Reassess Cloudflare Pages versus Workers if server-side features are added later. The current inspected app appears to be a static SPA; that assessment must be revisited when architecture changes.
