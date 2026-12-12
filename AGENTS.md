# AGENTS.md

## Goal

Maintain and extend **Тавкор Плюс / Tavkor Plus** — a trilingual (ru, be, en)
website for a full-cycle general contractor in Volkovysk, Belarus. The company
has built and reconstructed fuel stations (AZS), industrial and agro objects,
civil and public buildings, engineering systems and EV charging infrastructure
since 2010, and works as a general contractor with its own production base,
vehicle fleet and an accredited electrical testing laboratory.

The site is a statically rendered multi-page **catalogue of built objects**:
home, projects hub + 22 project pages, services hub + six service pages, about,
documents, careers, contacts and privacy. Three languages, no backend, no
customer data storage, no cookies and no analytics.

Visual direction: **«Каталог построенного» / The Built Catalogue** — an editorial
museum-catalogue adaptation of the CANTO art-portfolio reference: warm paper,
monumental Didone serif, the company's red used as a restrained spice, a black
colophon, documentary plates of real objects. See [docs/design/brief.md](docs/design/brief.md).

## Stack

- Next.js 16 App Router, React 19, TypeScript strict, Turbopack.
- next-intl 4 for locale routing, metadata and message catalogues.
- Hand-written CSS Modules and CSS custom properties. No Tailwind, no UI kit, no
  animation libraries.
- Self-hosted webfonts in `public/fonts` (Playfair Display display, Golos Text
  body, JetBrains Mono labels), vendored by `scripts/fetch-fonts.py`.
- Local WebP photography in `public/images`, selected from the company's own
  published project photography and documented in
  [docs/design/image-credits.md](docs/design/image-credits.md).
- Generated brand assets: `public/favicon.svg`, `public/icon.png`,
  `public/apple-icon.png` and per-locale Open Graph cards in `public/og/`.
- Vitest for pure logic and content integrity. No end-to-end framework is
  installed; the browser audit talks to headless Chrome over the DevTools protocol
  (Node's global WebSocket, no npm dependencies) and is documented in [docs/qa](docs/qa).
- Deployment: Vercel, static/ISR output.

## Commands

```bash
pnpm dev             # local development, redirects / → a detected locale
pnpm build           # production build for all locales
pnpm start           # serve the production build
pnpm typecheck       # tsc --noEmit
pnpm lint            # eslint .
pnpm check:i18n      # message parity across ru/be/en
pnpm test            # vitest run
pnpm check           # all of the above
pnpm format          # prettier --write .
python3 scripts/fetch-fonts.py                # re-vendor webfonts
python3 scripts/fetch-images.py               # rebuild WebP plates from the selection manifest
python3 scripts/generate-brand-assets.py      # favicon, icons, OG cards
node scripts/qa/browser-audit.mjs             # headless-browser QA against a running build
```

## Conventions

**Language policy.** User-facing copy is Russian, Belarusian and English. Code,
comments, commits, README, AGENTS and all documentation are English. Russian
(`messages/ru.json`) is the source catalogue; `be.json` and `en.json` mirror its
structure exactly.

**Content belongs in `messages/`.** Do not hardcode user-facing copy in
components. Arrays and objects that describe content are read with `t.raw()` and
typed locally. Brand names, customer legal names, catalogue numbers and
decorative Latin labels are the only exceptions. Language-independent facts
(phones, addresses, UNP, coordinates, years, salaries, people) live in
`src/lib/site.ts`, `src/content/company.ts`, `src/content/projects.ts` and
`src/content/services.ts`, not in the catalogues.

**Project facts are sacred.** Everything shown about the company and its objects
comes from [docs/content/source-data.md](docs/content/source-data.md). Do not
invent projects, customers, numbers, deadlines, square metres or certificates.
Copy is editorial; facts are sourced.

**Structure and styling.** One section per file in `src/components/sections/`
with a CSS Module next to it. Compose shared primitives from
`src/styles/components.css` (`.btn` variants, `.kicker`, `.label`, `.mono`,
`.rule`, `.plate`, `.index`, `.display`, `.lead`, `.container`, `.section`,
`.dark-room`) and layout utilities from `src/styles/base.css` (`.container`,
`.section`, `.sr-only`, `.skip-link`); use the shared UI components from
`src/components/ui/` and brand components from `src/components/brand/`.
Reference design tokens from `src/styles/tokens.css`; never hardcode colours,
type sizes, spacing or motion durations. Do not add raw hex values outside
`src/styles/tokens.css` and generated assets.

**Pages.** Routes live under `src/app/[locale]/`: home, `/projects` +
`/projects/[slug]`, `/services` + `/services/[slug]`, `/about`, `/documents`,
`/careers`, `/contacts` and `/privacy`. They use the shared `PageHero` for inner
routes. Every page exports localized metadata through `pageMetadata()` and
appears in `src/app/sitemap.ts` via `src/lib/routes.ts`. Detail routes are
statically generated from `projectSlugs` / `serviceSlugs`; add the entry to
`src/content/projects.ts` or `src/content/services.ts` first, then the catalogue
copy, then the route metadata. Unknown values return the localized 404 via
`src/app/[locale]/[...rest]/page.tsx`. Adding a page means: route directory +
one `h1` + catalogue namespace in all three locales + entry in `routes` + spec/QA
update.

**Design rules — The Built Catalogue.**

- Palette: warm paper `#EFEBE1` (`--bg`), raised paper `#F6F2E9`, ink `#141210`
  (`--fg`), ink-soft `#57524A`, the brand black `#0B0A09` (`--black`, used for
  the "exhibition room" and the footer colophon) with paper type, and one
  restrained **brand-red** spice (`--accent #E30613`; small text on paper uses
  `--accent-ink #A80910`, the black room uses `--accent-lift #FF4B45`) on
  catalogue indices, the «ПЛЮС» coda, rules, active states and one primary
  action per view. No gradients, no glow, no soft shadows, no second hue
  family. Photography may of course carry its own colours.
- **Logo.** The brand mark is a stylized reading of the company's original
  skyline monogram — three ink slabs with bevelled rooftops, two red slots and a
  hairline ground (`Mark`), locked up with the Playfair wordmark whose «ПЛЮС»
  coda is set in the brand red (`Logo`). Header, mobile drawer and footer use
  `Logo`; the home hero uses the monumental `Wordmark`. The black-and-red
  `.rule--brand` is the signature device (under the header, above the footer,
  in the OG cards). Never stretch, crop or recolour the mark beyond the token
  remap; the red slots and the red coda are the only colour inside it.
- Sections alternate paper surfaces and one dark room; never two dark rooms in a
  row. Use semantic tokens, never raw hex values.
- Display headings use **Playfair Display** (Cyrillic-capable Didone), large and
  tight. Body and UI use **Golos Text**; labels, metadata and catalogue numbers
  use **JetBrains Mono** uppercase with wide tracking. Never substitute a
  system display font and never set body copy in the mono face.
- Imagery is the company's own documentary photography, locally committed as
  WebP and visually inspected: 22 project covers, project galleries, hero and
  editorial plates. Never hotlink the source site, never add stock photos or
  AI-generated imagery. Photos carry a consistent warm, slightly desaturated
  grade applied offline.
- Decorative vocabulary: plate frames with paper mats, registration crosshairs,
  1 px rules, catalogue indices (`01`–`22`), captions in mono, letter-spaced
  eyebrows, an oversized wordmark. Decorative SVG is `aria-hidden`.
- Motion is restrained: scroll reveals, image scale on hover, a drawn underline,
  a quiet sticky header. Respect `prefers-reduced-motion`.
- The full reference — palette tables, type specimens, plate system and
  do/don't — is in [docs/design/](docs/design/README.md).

**Accessibility.** Semantic landmarks, one `h1` per page, visible focus states,
keyboard-operable mobile menu, filters and any disclosure, `aria-current` on
navigation, WCAG AA contrast, `prefers-reduced-motion` respected. Do not remove
the skip link. Project photography has meaningful localized alt text; purely
decorative plates are `aria-hidden` with empty `alt`.

**Performance.** No new runtime libraries for effects; use CSS and small client
components. Preload only the core Cyrillic and Latin subsets in the locale
layout. Avoid external requests: no CDN fonts, no analytics, no third-party
scripts, no map iframes. Photography is pre-optimized WebP (large + small) with
intrinsic dimensions in `src/content/media.ts`; brand/OG assets are generated,
never fetched at runtime.

**i18n.** Locale routing uses `localePrefix: 'always'`, default locale `ru`,
`localeCookie: false` and `alternateLinks: true`. Add a key to all three
catalogues at once and run `pnpm check:i18n`; the script enforces identical
shape, array lengths, literal values, non-empty strings and ICU placeholders,
and rejects leftover placeholder copy. Preserve ICU placeholders and array
lengths across locales. Metadata must be locale-specific and include canonical +
hreflang alternates. Translate labels, never the company's facts.

**Security and privacy.** No cookies, analytics or server storage. The language
lives in the URL; enquiries happen through `tel:`, `mailto:` and map links.
External links use `rel="noreferrer"`. No third-party embeds. Never commit
secrets; deployment credentials live outside the repository (see
[docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md)).

**Git.** Work is committed in **atomic, revertible commit blocks** in English:
split multi-feature tasks into independent logical commits (for example:
foundation, design system, media, pages/copy, documentation) so any particular
change can be discarded cleanly via `git revert <sha>`. Every commit must leave
the codebase building and passing `pnpm check` on its own. Do not commit
`.next`, `node_modules`, `.env*`, `.cache`, downloaded originals, local
screenshots or generated test output. In the orchestrated build, only the Lead
runs commits.

**Deployment (Vercel).** Follow [docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md):
push verified commits to `origin main` to trigger automatic Git-integrated
production builds for `https://tavkor-plus.vercel.app` (project `tavkor-plus`,
team `kuzminklk-projects`). Never print, log or commit Vercel tokens or deploy
hooks. After deploying, wait for the deployment to reach `READY` and verify HTTP
200 responses across `/ru`, `/be`, `/en` and every route.

**Commit trailers.** Every commit authored by an AI agent must end with two Git
trailers, after a blank line:

```
Agent: <harness name>
Model: <model id>
```

Use the actual harness and model that produced the commit, placing effort/tier
qualifiers in parentheses (never `Flash Max`):

- DeepSeek Harness runs: `Agent: DeepSeek Harness` /
  `Model: DeepSeek V4.1 Flash (Max)`
- Plain model IDs when no qualifier applies: `Agent: Claude Code` /
  `Model: claude-sonnet-4-5`

`Orchestrator` is reserved for Antigravity plan/execute runs and is never added
to DeepSeek Harness trailers.

Add them with:

```bash
git commit -m "type(scope): summary" \
  --trailer "Agent: DeepSeek Harness" \
  --trailer "Model: DeepSeek V4.1 Flash (Max)"
```

Trailers are the final block of the message; never put a signature after them.
Human-authored commits may omit trailers, and agents must not add trailers on
behalf of a human author. Do not duplicate trailers when amending.

## Documentation map

- [docs/README.md](docs/README.md) — documentation index and reading order.
- `docs/specs` — behaviour and acceptance criteria for each feature.
- `docs/decisions` — architecture decision records (context, decision,
  consequences, alternatives).
- [docs/design/README.md](docs/design/README.md) — visual language, typography,
  plate system, image credits.
- [docs/content/source-data.md](docs/content/source-data.md) and
  [docs/content/translation-notes.md](docs/content/translation-notes.md) —
  company facts, sources, translation policy and glossary.
- `docs/ops` — GitHub/Vercel deployment runbook.
- `docs/qa` — verification reports and production screenshots.

Keep documentation honest: mark behaviour as planned, implemented or verified,
never record a QA result that was not measured, and fix or remove dead relative
links. Update the relevant spec and add an ADR when changing behaviour, content
policy, visual language or infrastructure.
