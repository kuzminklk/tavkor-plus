# Site structure

Status: implemented
Owner: frontend
Related: [i18n-and-seo](i18n-and-seo.md) · [visual-language](visual-language.md) · [../content/source-data.md](../content/source-data.md)

The site is a statically rendered, trilingual catalogue of a construction
company. It has nine static routes plus two dynamic families (22 projects, six
services), each rendered in three locales: **111 localized pages**.

## Routes

| Route                       | Contents                                                                                                                                     | `h1` source                   |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `/{locale}`                 | Home: hero wordmark, company statement + stats, featured objects, six services, process, quality/documents, geography, careers, contact band | `home.hero` brand + claim     |
| `/{locale}/projects`        | Catalogue of 22 objects with category filters and per-object rows                                                                            | `projects.hero.title`         |
| `/{locale}/projects/{slug}` | One object: cover plate, facts, description, scope, photo gallery, next object, CTA                                                          | `projects.items.<slug>.title` |
| `/{locale}/services`        | Six directions as an editorial index                                                                                                         | `services.hero.title`         |
| `/{locale}/services/{slug}` | One direction: statement, description, scope, related objects, next direction, CTA                                                           | `services.items.<slug>.title` |
| `/{locale}/about`           | Company story, timeline, production base, quality system, clients, CTA                                                                       | `about.hero.title`            |
| `/{locale}/documents`       | Document register (attestations, ISO, conformity, laboratory) and CTA                                                                        | `documents.hero.title`        |
| `/{locale}/careers`         | Team stats, principles, benefits, 11 open roles with salary floors, apply block                                                              | `careers.hero.title`          |
| `/{locale}/contacts`        | Two offices, department phones, requisites, map links, CTA                                                                                   | `contacts.hero.title`         |
| `/{locale}/privacy`         | Privacy policy: no cookies, no analytics, no stored personal data                                                                            | `privacy.hero.title`          |
| unknown path under a locale | Localized 404 with home/catalogue links                                                                                                      | `notFound.title`              |

Locales are always prefixed (`/ru`, `/be`, `/en`); `/` redirects to a detected
locale by next-intl's middleware. There is no unprefixed content route.

## Page patterns

- **Home** is a composition of section components from
  `src/components/sections/home/`; every other page reuses the shared `PageHero`
  (kicker, display title, lead, optional aside) and a shared CTA band pattern.
- **Catalogue** (`/projects`) is a document, not a card grid: numbered rows
  (`01`–`22`) with cover plate, title, customer, year, city and category. The
  category filter is a small client component; the full list is server-rendered
  so the catalogue works without JavaScript, and filtering is progressive.
- **Detail pages** are statically generated from `src/content/projects.ts` and
  `src/content/services.ts`. Unknown slugs call `notFound()` and reach the
  localized 404.
- **Fact blocks** (customer, year, city, category, scope, document groups,
  people, vacancies) read language-independent data from `src/content/*` and
  localized labels from the catalogues.

## Data flow

```
src/lib/site.ts            offices, phones, UNP, coordinates, studio credit
src/content/projects.ts    22 project facts: slug, no, year, category, customer/city keys, featured
src/content/services.ts    6 service slugs + related project slugs
src/content/company.ts     people, vacancies, timeline, document groups, clients
src/content/media.ts       WebP manifest: per-project galleries, editorial plates
messages/{ru,be,en}.json   every user-facing string, mirrored shape
```

`src/lib/routes.ts` derives the sitemap URL set from static routes + dynamic
slugs. Adding an object or a service means editing the content file first; the
sitemap, static params and tests follow.

## Acceptance criteria

- All 111 URLs return `200` in production; `/` redirects to `/ru` (307/302).
- Every page has exactly one `h1`, a localized `<title>` and meta description,
  a canonical URL and `hreflang` alternates for all three locales.
- `sitemap.xml` lists all 111 URLs with language alternates; `robots.txt`
  references it.
- The projects filter is keyboard-operable, exposes pressed state and preserves
  a readable editorial layout at 390 px.
- No page depends on client JavaScript to reveal its main content.
- Unknown locale and unknown slug render the localized 404 shell with the site
  header and footer.
