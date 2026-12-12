## About

### Description

«Тавкор Плюс» (Tavkor Plus) is the website of a full-cycle general contractor
based in Volkovysk, Belarus. Founded in 2010, the company has built and
reconstructed fuel stations (AZS), industrial and agro objects, civil and public
buildings, engineering systems and EV charging infrastructure across Belarus,
working with organisations of the «Белоруснефть» system — and it runs its own
production base, vehicle fleet and accredited electrical testing laboratory.

The site is a fast, statically pre-rendered **catalogue of built objects** in
Russian, Belarusian and English: a home page, a catalogue of 22 published
projects with individual pages, six service directions with individual pages, a
company page, a document register, careers with 11 open roles, contacts and a
privacy page — 111 localized pages in total. No backend, no cookies, no
analytics, no customer data storage.

The visual language — **«Каталог построенного» / The Built Catalogue** — is an
editorial, museum-catalogue adaptation of the CANTO art-portfolio reference:
warm paper (`#EFEBE1`), ink (`#141210`), the brand black (`#0B0A09`) for the
exhibition room and the footer colophon, and the company's own red (`#E30613`)
used as a restrained spice on catalogue indices, the «ПЛЮС» coda and the
black-and-red brand rule. The mark is a stylized reading of the company's
original skyline monogram — three ink slabs with two red slots — locked up with
a monumental Playfair Display wordmark; registration crosshairs, catalogue
indices `01`–`22`, plate-and-caption photography and the company's own
documentary project photography, consistently graded.

![Tavkor Plus landing page](docs/qa/screenshots/desktop-home.jpg)

### Technologies

Development: Visual Studio Code, Artificial intelligence assistance  
Framework: Next.js 16 (App Router), React 19, TypeScript (strict)  
Internationalisation: next-intl 4 — Russian (`ru`), Belarusian (`be`), English (`en`)  
Styling: hand-written CSS Modules, CSS custom properties, design tokens  
Design system: Playfair Display (Cyrillic Didone) display, Golos Text body, JetBrains Mono labels; plate-and-caption catalogue grammar  
Graphics: self-hosted WOFF2 subsets, local graded WebP photography, generated SVG/PNG brand and Open Graph assets  
Formatting and checks: Prettier, ESLint, TypeScript, Vitest, custom i18n parity script  
Deployment: Vercel (fully static pre-rendering, no runtime dependencies)  
Version control: Git, GitHub

### Documentation

- [AGENTS.md](AGENTS.md) — project guide for artificial-intelligence agents
- [docs/specs](docs/specs) — feature specifications and acceptance criteria
- [docs/decisions](docs/decisions) — architecture decision records
- [docs/design](docs/design) — visual language, typography, plate system, image credits
- [docs/content](docs/content) — company source data, translation policy and glossary
- [docs/qa](docs/qa) — verification reports and production screenshots
- [docs/ops](docs/ops) — deployment and operations

## State

### Path

Built with DeepSeek Harness (`DeepSeek V4.1 Flash`) and an Agent Team (lead,
designer, media engineer, two translators, three frontend builders, QA).

1. Researched the company across its public website, project pages, the BSCA
   accreditation registry and the state employment portal; recorded every fact
   and its source in [docs/content/source-data.md](docs/content/source-data.md)
2. Defined the catalogue structure: 22 projects in 4 categories, 6 service
   directions, documents, careers, two offices
3. Built the «Каталог построенного» design system: paper/ink palette,
   Playfair Display wordmark, brand-red spice and black colophon, plate-and-caption grammar
4. Selected and graded the company's documentary photography (694 source photos
   → 22 covers + galleries + editorial plates), self-hosted fonts, generated
   brand and Open Graph assets
5. Authored the Russian source catalogue and translated it into Belarusian and
   English with enforced structural parity
6. Built the home page, the project catalogue and detail pages, the services
   hub and detail pages, and the company pages — statically rendered in three
   locales
7. Added SEO (per-locale metadata, hreflang, sitemap, robots, JSON-LD),
   accessibility and reduced-motion support
8. Verified with typecheck, lint, i18n parity, unit tests, production build and
   a headless-browser audit
9. Published the repository on GitHub and launched production on Vercel on
   2026-12-11 with automatic deploys from `main` (verified deployment
   `dpl_Fav4p7v7wwHXKteKicXwH6T73XJy`, commit `612d42c`)
10. **Brand iteration (2026-12-12):** replaced the plumb-line crosshair with a
    stylized version of the company's original skyline monogram, returned the
    «ПЛЮС» coda to the company's red, retired the orange accent in favour of
    that red plus the brand black, and added the black colophon bar and the
    black-and-red brand rule; brand assets and OG cards regenerated

### Pages

| Route                                                                                                                                                                                                                                                                                                                                                                                                                       | Contents                                                                                                            |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `/{locale}`                                                                                                                                                                                                                                                                                                                                                                                                                 | Home: hero wordmark, statement and stats, featured objects, services, process, quality, geography, careers, contact |
| `/{locale}/projects`                                                                                                                                                                                                                                                                                                                                                                                                        | Catalogue of 22 objects, filterable by category                                                                     |
| `/{locale}/projects/{azs-77-senitsy,azs-82-shomyslitsy,service-building-mogilev,grain-complex-penchitsy,azs-32-slonim,mazs-5-lida,press-foundation,azs-79-vishnevka,azs-8-zhodino,dormitory-pleshchenitsy,ev-grodno-folyush,ev-volkovysk-pankova,azs-11-brest,azs-3-minsk,bellakt-milk-tanks,azs-14-bolshaya-kaplica,azs-62-borovlyany,azs-chizhovka,azs-7-skidel,azs-27-ivacevichi,azs-31-zelva,admin-building-volkovysk}` | 22 project detail pages                                                                                             |
| `/{locale}/services`                                                                                                                                                                                                                                                                                                                                                                                                        | Six service directions                                                                                              |
| `/{locale}/services/{azs,genpodryad,industrial,civil,engineering,energy}`                                                                                                                                                                                                                                                                                                                                                   | Six service detail pages                                                                                            |
| `/{locale}/about`                                                                                                                                                                                                                                                                                                                                                                                                           | Company story, timeline, production base, quality system, clients                                                   |
| `/{locale}/documents`                                                                                                                                                                                                                                                                                                                                                                                                       | Attestations, ISO standards, laboratory accreditation, conformity certificates                                      |
| `/{locale}/careers`                                                                                                                                                                                                                                                                                                                                                                                                         | Team facts, benefits and 11 open roles with salary floors                                                           |
| `/{locale}/contacts`                                                                                                                                                                                                                                                                                                                                                                                                        | Two offices, department phones, requisites, map links                                                               |
| `/{locale}/privacy`                                                                                                                                                                                                                                                                                                                                                                                                         | Data policy: no cookies, no analytics, no stored personal data                                                      |

### To-dos

- Replace the selected documentary photography with professional originals when
  the company supplies them (same manifest and script)
- Confirm office working hours, postal code and the exact fleet composition with
  the company before publishing them
- Wire a lead form to a serverless Telegram endpoint (optional; requires a
  privacy-policy update and an ADR — the current flow is phone and email only)
- Add automated Lighthouse and visual-regression checks to CI
- Consider a custom domain (`tavkor.by` remains the company's production site)

## Usage

### Requirements

Node.js 24+, pnpm 11+.

### Install

```bash
pnpm install
```

### Run

```bash
pnpm dev          # http://localhost:3000 → redirects to /ru
```

### Build

```bash
pnpm build        # production build, all three locales pre-rendered
pnpm start        # serve the production build
```

### Check

```bash
pnpm check        # typecheck + lint + locale parity + unit tests
pnpm format       # write Prettier formatting
```

### Regenerate art

```bash
python3 scripts/fetch-fonts.py            # vendor Playfair Display / Golos Text / JetBrains Mono
python3 scripts/fetch-images.py           # rebuild graded WebP plates from the selection manifest
python3 scripts/generate-brand-assets.py  # favicon, icons and per-locale OG cards
node scripts/qa/browser-audit.mjs         # headless-browser QA (requires a running build)
```

The photo selection is recorded in
[`docs/content/image-selection.json`](docs/content/image-selection.json) and the
grade is described in [docs/design/image-credits.md](docs/design/image-credits.md).

### Visit

Production: [https://tavkor-plus.vercel.app](https://tavkor-plus.vercel.app)

The site is deployed on Vercel (project `tavkor-plus`, team
`kuzminklk-projects`) and the GitHub repository is connected: every push to
`main` triggers a production deployment. Launch verification (2026-12-11):
deployment `dpl_Fav4p7v7wwHXKteKicXwH6T73XJy` is `READY` at commit `612d42c`,
42/42 sampled routes return `200`, the sitemap lists 108 URLs, and all security
headers are present. See [docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md)
and the [launch QA report](docs/qa/2026-12-11-launch.md).

### Clone

```bash
git clone https://github.com/kuzminklk/tavkor-plus
```

## Structure

```text
messages/            ru.json (source), be.json, en.json — every user-facing string
public/
  fonts/             Playfair Display, Golos Text, JetBrains Mono WOFF2 subsets
  images/            graded WebP project and editorial photography
  og/                per-locale Open Graph images
  brand/             brand asset sources
scripts/             i18n check, font/image/brand generators, QA browser audit
src/app/[locale]/    locale layout; home, projects, services, about, documents,
                     careers, contacts, privacy and 404 routes
src/components/
  brand/             logo lockup, skyline mark, wordmark, crosshair
  layout/            header, footer, page hero
  sections/          home, projects, services, about, documents, careers, contacts
  ui/                plate, section heading, stat, arrow link, reveal
src/content/         language-independent data: projects, services, company, media
src/i18n/            routing, request config, navigation helpers
src/lib/             site constants, navigation, routes, SEO helpers
src/styles/          fonts, design tokens, base layer, shared primitives
tests/               unit tests for content, metadata, structure and i18n parity
docs/                specs, decisions, design, content, qa, ops
```

## Content & language policy

The user-facing content is Russian, Belarusian and English; code, comments and
documentation are English. Russian is the primary catalogue and the source for
translations; Belarusian and English mirror it exactly and `pnpm check:i18n`
enforces parity. Every company fact is sourced in
[docs/content/source-data.md](docs/content/source-data.md); the site never
invents projects, numbers, customers, deadlines or prices. Customer legal names
stay in their official Russian form in all three locales. See
[docs/specs/content-policy.md](docs/specs/content-policy.md) and
[docs/content/translation-notes.md](docs/content/translation-notes.md).

## Credits

Design direction inspired by the [CANTO — Art Portfolio & E-commerce
Website](https://www.behance.net/gallery/258242081/CANTO-Art-Portfolio-E-commerce-Website)
concept (BY.SHIVA STUDIO) and adapted to a construction catalogue; no assets,
layouts or copy are reused. The brand mark is an original stylized reading of
the company's own published skyline monogram, re-drawn for this site. Photography: the company's own published project
photos from <https://tavkor.by>, re-graded and documented in
[docs/design/image-credits.md](docs/design/image-credits.md). Typefaces:
Playfair Display, Golos Text and JetBrains Mono, SIL Open Font License.
Company data: the company's public website and the BSCA accreditation registry
(`BY/112 2.5555`). Studio: [Digital Belarus](https://digital-belarus.vercel.app).

## License

MIT — see [LICENSE](LICENSE).
