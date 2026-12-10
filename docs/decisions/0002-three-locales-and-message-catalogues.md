# ADR 0002 — Three locales and message catalogues as content

Status: accepted (2026-12-10)
Related: [ADR 0001](0001-nextjs-app-router.md) · [i18n spec](../specs/i18n-and-seo.md) · [translation notes](../content/translation-notes.md)

## Context

The site must be available in Russian, Belarusian and English. The company is
Belarusian, most customers and candidates read Russian, Belarusian is the state
language and English serves partners and tender documentation. The content
volume is large (22 objects × prose) and needs to stay consistent across
languages and reviewable in git.

## Decision

- **next-intl 4** with `localePrefix: 'always'`, default locale `ru`, no locale
  cookie, alternate links enabled. `/ru`, `/be`, `/en` are first-class URLs.
- **`messages/ru.json` is the source catalogue.** Belarusian and English are
  translations that mirror its structure exactly.
- User-facing copy lives only in the catalogues; language-independent facts live
  in `src/lib/site.ts` and `src/content/*`.
- `scripts/check-i18n.mjs` enforces structural parity, array lengths, literals,
  ICU placeholders and non-empty strings in `pnpm check`.

## Consequences

- Every locale is indexable with its own canonical URL and `hreflang` set.
- Translators work on one file per language; drift is caught mechanically.
- Adding copy means editing three files at once — the check makes missing keys a
  hard failure instead of a runtime fallback.
- No runtime language switching cost: the locale is in the URL and the page is
  statically rendered.

## Alternatives considered

- **Single-language Russian site with a language switcher** — loses SEO and the
  Belarusian state-language requirement.
- **CMS-based i18n** — heavier than needed for a 3-language marketing catalogue.
- **`localePrefix: 'as-needed'`** — ambiguous canonical URLs and harder hreflang
  maintenance; always-prefixed URLs are simpler and more honest.
