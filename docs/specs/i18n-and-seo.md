# i18n and SEO

Status: implemented
Owner: frontend / content
Related: [site-structure](site-structure.md) · [../content/translation-notes.md](../content/translation-notes.md) · [../decisions/0002-three-locales-message-catalogues.md](../decisions/0002-three-locales-message-catalogues.md)

## Locales

| Locale | Code | Role                                     | Native label |
| ------ | ---- | ---------------------------------------- | ------------ |
| ru     | `ru` | source catalogue (copy is authored here) | Русский      |
| be     | `be` | Belarusian translation                   | Беларуская   |
| en     | `en` | British English translation              | English      |

Routing: `localePrefix: 'always'`, default locale `ru`, `localeCookie: false`,
`alternateLinks: true`. `/` redirects to the best matching locale; every internal
link goes through next-intl's `Link` so the prefix is preserved.

## Catalogues

- `messages/ru.json` is the source of truth for user-facing copy.
- `messages/be.json` and `messages/en.json` mirror its structure exactly.
- `scripts/check-i18n.mjs` enforces: identical key structure, identical array
  lengths, identical literal values (numbers, booleans), non-empty strings and
  identical ICU placeholders. `pnpm check:i18n` fails the build on drift.
- ICU is used for interpolation (`{year}`, `{title}`, `{amount}`) and plurals
  (`{count, plural, ...}`). Placeholder names must match across locales even
  where plural categories differ (Russian `one/few/many`, English `one/other`).
- Facts never live in the catalogues: phones, addresses, UNP, coordinates,
  years, salaries and people are in `src/lib/site.ts` and `src/content/*`.
  Catalogues carry labels and prose only.

## Metadata

Every page exports localized metadata through `pageMetadata()` in
`src/lib/seo.ts`:

- localized `<title>` and `<meta name="description">`, built from each page
  namespace's `meta.*` keys;
- canonical URL `https://tavkor-plus.vercel.app/{locale}{path}`;
- `hreflang` alternates for `ru`, `be`, `en`;
- Open Graph and Twitter cards pointing at `/og/{locale}.png`.

The locale layout sets `metadataBase`, the title template and default metadata.
Project and service detail pages generate titles from the object/service name
and descriptions from their summaries.

## Structured data

The locale layout emits schema.org `GeneralContractor` JSON-LD built from
`src/lib/site.ts`: legal name, UNP, founding date, email, address, geo, and two
`Place` entries for the Volkovysk and Minsk offices. No customer data, no
ratings, no reviews.

## Technical SEO

- `src/app/sitemap.ts` — 111 URLs with `lastModified`, change frequency,
  priority and language alternates, derived from `src/lib/routes.ts`.
- `src/app/robots.ts` — allow all, reference the sitemap, declare the host.
- `src/app/manifest.ts` — web app manifest with brand colours and icons.
- Unknown paths render a localized 404 with the site shell (the raw initial HTML
  shell is a known Next.js 16 caveat recorded in the QA report).
- No analytics, no third-party scripts, no external fonts, no map iframes.

## Acceptance criteria

- `pnpm check:i18n` passes for all three catalogues.
- Every page has a unique localized title/description and a canonical +
  hreflang set pointing at the production host.
- `/ru`, `/be`, `/en` document shells declare the correct `<html lang>`.
- `sitemap.xml` contains exactly the 111 production URLs.
- No locale leaks: an English page never renders Russian UI labels (customer
  legal names and UNP are proper nouns and stay as published).
