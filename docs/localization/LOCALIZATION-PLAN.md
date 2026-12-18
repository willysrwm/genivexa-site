# GeniVexa localization plan

## Product decision

GeniVexa will use one compact language selector in the header. There will be no separate “Translate” button and no visible “Language” label. English remains the default language. Choosing a completed locale will immediately switch the current page, preserve the current route where a localized equivalent exists, and remember the visitor's preference.

The selector must not imply that a language is available before the site's content has actually been translated and reviewed in that language. A locale is enabled only after it passes the release gates below.

## Target languages

| Locale | Display name | Direction | Release status |
| --- | --- | --- | --- |
| en | English | LTR | Source language |
| fr | Français | LTR | Planned |
| mg | Malagasy | LTR | Planned |
| ru | Русский | LTR | Planned |
| es | Español | LTR | Planned |
| pt | Português | LTR | Planned |
| de | Deutsch | LTR | Planned |
| ar | العربية | RTL | Planned |
| hi | हिन्दी | LTR | Planned |
| zh-CN | 简体中文 | LTR | Planned |
| ja | 日本語 | LTR | Planned |
| sw | Kiswahili | LTR | Planned |

Russian is a first-class target locale, not an afterthought. Arabic requires right-to-left layout support, not just translated words.

## Technical direction

- Use a small, static, application-owned localization layer; do not send every page view to a translation API.
- Keep English as the canonical source copy and store reviewed translations in locale resources.
- Keep product/provider names, URLs, prices, legal facts, evidence labels and affiliate disclosures semantically faithful. Never translate or alter URLs.
- Persist the selected locale in local storage and update the document's `lang` and `dir` attributes.
- Keep the selected locale when visitors navigate between routes. If a route has no published translation, show the English source with a clear language fallback rather than a blank page or misleading translation claim.
- Support interpolation and plural forms; do not concatenate translated sentence fragments.
- Keep long-form article content and structured catalogue data in locale-aware data resources rather than scattering conditional strings throughout components.
- Dynamic third-party news needs a separate, disclosed translation/caching policy. Do not silently claim a live machine translation is editorially reviewed.
- Do not add a paid translation API, create recurring costs, or expose provider credentials in client-side code without explicit approval.

## Content coverage required before enabling a locale

A locale is not considered complete until all applicable content below has been translated and reviewed:

1. Header, navigation, footer, cookie controls and shared interface messages.
2. Homepage, calls to action, forms, validation and success/error messages.
3. Tool directory: categories, filters, search, sort controls, all 53 tool descriptions and feature lists.
4. Solution Finder: challenge descriptions, shortlist labels, evidence explanations and disclaimers.
5. Testing Methodology and Evaluation Lab public-facing explanations.
6. Blog index, article titles, excerpts, article bodies, captions and article controls.
7. About, affiliate disclosure, privacy policy and legal notice.
8. Accessibility labels, page titles, meta descriptions and language metadata.

Legal and affiliate text requires especially careful review. Translation must not change the substance of disclosures or legal meaning.

## Locale release gates

A locale can be enabled only when:

- Required page and data resources are present; no unexplained missing keys remain.
- A coverage audit reports all public routes and catalogue entries accounted for.
- Native-level or otherwise qualified language review has checked meaning, terminology, tone and readability.
- Navigation, forms, mobile layout and long text have been checked, including Arabic RTL where applicable.
- The selected language survives navigation and refresh, and switching back to English works.
- SEO metadata and canonical/hreflang decisions have been reviewed for the localized URL strategy.

## Rollout

Build the localization foundation first, then complete and review languages in deliberate batches. English remains available at all times. Do not expose unfinished locales as if the whole site were translated. The target remains all eleven languages listed above, including Russian.
