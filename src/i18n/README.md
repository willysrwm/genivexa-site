# GeniVexa localization foundation

This directory contains the first implementation layer for the site's internal localization system.

- `locales.js` is the single source of truth for locale names, direction and release status.
- `I18nContext.jsx` owns the selected locale, persists it safely, and updates the document's `lang` and `dir`.
- English is the only locale marked `ready` at this stage. All ten target languages are registered, including Russian (`ru`) and Arabic (`ar`, RTL), but are deliberately not selectable yet.

## Important release rule

Do not change a locale from `planned` to `ready` merely because its menu label or a few interface strings have been translated. First translate and review all public content described in `docs/localization/LOCALIZATION-PLAN.md`: shared interface, homepage, 53 catalogue entries, Solution Finder, methodology, all blog content, legal/affiliate pages, forms, accessibility labels and SEO metadata.

The context currently provides a safe migration seam and English fallback. It does not translate the site by itself. Components must be migrated to localized message/data resources, and long-form article content must receive complete locale-specific versions before any locale is enabled.

No translation API, third-party script, external request or recurring cost is introduced by this foundation.
