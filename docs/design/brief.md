# Design brief — «Каталог построенного»

Status: direction for the visual build (owner: designer). Reference material is
local only in `.cache/reference/` (git-ignored). Do not commit the reference
screenshots.

## 1. The reference and what we take from it

Reference: **CANTO — Art Portfolio & E-commerce Website** (Behance, BY.SHIVA
STUDIO). <https://www.behance.net/gallery/258242081/CANTO-Art-Portfolio-E-commerce-Website>

Local screenshots: `.cache/reference/ref-1.webp` … `ref-6.webp`.

What the reference actually does:

- A museum catalogue, not a shop. A monumental high-contrast serif wordmark
  stands **inside** the artwork, cropped by the viewport edge, and the picture
  runs full-bleed behind it.
- Warm paper white (`#EDEDEA`-ish) as the default surface; one near-black
  full-bleed section as a deliberate "exhibition room".
- Very small uppercase sans labels with wide tracking, hairline rules,
  registration crosshairs, plate captions and catalogue numbers; enormous empty
  margins around every element.
- Art plates mounted inside thin frames with captions below, asymmetric grid,
  images sometimes cropped by the page edge.
- Motion is almost invisible: fades, image scale, a drawn underline.

What we keep: the museum/catalogue feeling, the giant serif voice, the paper and
ink palette, the small technical labels, the plate + caption grammar, the
generous whitespace, the dark room.

What we change for a construction company:

- The "art" is **built objects**: fuel stations, a grain complex, a dormitory,
  industrial foundations, EV charging hubs. The company's own documentary photos
  (no stock, no AI) are the plates.
- The catalogue is a real catalogue: 22 published objects numbered `01`–`22`,
  with customer, year, city, category.
- One restrained **brand-red** spice — the company's own red (`#E30613`) — used
  like an editorial marker: indices, the «ПЛЮС» coda, rules, hover states, active
  filters, one primary action per view. Pure brand black `#0B0A09` is the deepest
  neutral (exhibition room, footer colophon). No other hue is introduced by the
  UI.
- **The mark returns to the company's own logo.** The original «Тавкор Плюс»
  logo is a skyline monogram — four white tower slabs with bevelled rooftops,
  small red slots at their base, a thin rule and the «ТАВКОР ПЛЮС» wordmark in
  red. This project keeps that grammar but stylizes it: three ink slabs with
  bevelled rooftops, two red slots, one hairline ground, locked up with the
  catalogue's Didone wordmark whose «ПЛЮС» coda stays red.
- The serif is Cyrillic-capable: the word «ТАВКОР» is the hero image.

Concept name used in documentation: **«Каталог построенного» / The Built
Catalogue**.

## 2. Palette

Warm paper architecture. No gradients, no glass, no glow, no soft shadows.

| Token           | Value                   | Use                                                |
| --------------- | ----------------------- | -------------------------------------------------- |
| `--bg`          | `#EFEBE1`               | default paper surface                              |
| `--bg-lift`     | `#F6F2E9`               | raised paper panels, cards, plate mats             |
| `--black`       | `#0B0A09`               | the brand black; icons, exhibition room, colophon  |
| `--bg-deep`     | `var(--black)`          | the dark "exhibition room" section                 |
| `--fg`          | `#141210`               | ink type on paper                                  |
| `--fg-soft`     | `#57524A`               | secondary prose on paper                           |
| `--fg-dim`      | `#8A8378`               | captions, meta, disabled                           |
| `--paper`       | `#F1EDE4`               | type on dark surfaces                              |
| `--line`        | `rgba(20,18,16,.16)`    | hairline rules on paper                            |
| `--line-strong` | `rgba(20,18,16,.4)`     | frames, plate borders                              |
| `--line-dark`   | `rgba(241,237,228,.18)` | hairlines on dark                                  |
| `--accent`      | `#E30613`               | company red: indices, rules, active state, one CTA |
| `--accent-ink`  | `#A80910`               | red as small text on paper — 6.5:1, AA             |
| `--accent-lift` | `#FF4B45`               | red as small text/marks on the black room — 6.0:1  |

Photo grade: warm, slightly desaturated documentary grade applied **offline** in
`scripts/fetch-images.py` — not a CSS filter — so that every plate shares one
look: highlights warm (+3% red, +1% green), saturation −12…−18%, slight contrast
lift, black point at ~`#141210` not pure black. Some crops are monochrome paper
(full duotone ink/paper) for section backdrops; project covers stay in colour.
The media owner implements the grade from these numbers and documents it.

## 3. Typography

Self-hosted WOFF2 (cyrillic + latin subsets), vendored by `scripts/fetch-fonts.py`:

- **Display / headings / wordmark — Playfair Display** (400, 500, 700; italic
  400). High-contrast Didone with Cyrillic. Used large and tight: hero wordmark
  `clamp(4.25rem, 15vw, 15rem)`, letter-spacing `-0.02em`, line-height `0.86`.
- **Body and UI — Golos Text** (400, 500, 600). 17–19 px body, 1.55 line-height,
  sentence case. Buttons, nav and labels are uppercase in JetBrains Mono, 11–12
  px, tracking `0.14–0.18em`.
- **Mono meta — JetBrains Mono** (400, 500). Catalogue numbers, captions
  (`01 / AZS-77 / 2026`), labels, phone numbers, the language switcher.
- Do not substitute system serifs for Playfair Display, and do not use the
  mono face for body copy.

Suggested scale (token names for `tokens.css`):

```
--text-wordmark: clamp(4.25rem, 15vw, 15rem)
--text-display: clamp(2.6rem, 6.5vw, 6.5rem)
--text-h1: clamp(2.4rem, 5.5vw, 5rem)
--text-h2: clamp(1.9rem, 3.6vw, 3.4rem)
--text-h3: clamp(1.35rem, 2vw, 1.75rem)
--text-body: clamp(1rem, 1.1vw, 1.1875rem)
--text-small: 0.875rem
--text-label: 0.6875rem
```

## 4. Grid and rhythm

- 12-column fluid grid, `max-width: 1600px`, gutter `clamp(1.25rem, 4.5vw, 5rem)`.
- Section vertical rhythm `clamp(6rem, 11vw, 11rem)`; dark room sections have
  their own internal rhythm.
- Asymmetry is required: plates span 5–8 columns with 1–3 column offsets; the
  catalogue alternates wide image / text columns. Nothing should read as a
  symmetric card grid.
- Rules are 1 px. Radii are 0. No borders on photos except plate frames (1 px
  ink line with 12–24 px paper mat).
- Registration crosshair marks (`+`) mark plate corners, catalogue rows and
  section starts — a surveyor's grammar that suits a builder.

## 5. Components the designer must deliver (other pages reuse them)

In `src/components/ui/` and `src/components/brand/`:

- `Wordmark` — the «ТАВКОР ПЛЮС» lockup: monumental `ТАВКОР` + small `ПЛЮС`,
  optional `ИНН/УНП`-style micro-caption. It is type, not a raster image.
- `Mark` — the standalone brand mark (SVG): the stylized skyline monogram —
  three ink slabs with bevelled rooftops, two red slots and a hairline ground.
- `Logo` — mark + wordmark lockup; the «ПЛЮС» coda is set in the brand red.
- `Crosshair` / `Rule` / `Index` — small decorative/structural primitives,
  including the black-and-red `.rule--brand` signature device.
- `SectionHeading` — kicker + display title + optional lead + optional aside;
  used on every page.
- `Plate` — framed image with index, caption, optional crosshairs, optional
  `sizes` for responsive `srcSet`.
- `ArrowLink` — text link with a drawn arrow, used for "all projects", "details".
- `Reveal` — client wrapper for reduced-motion-aware scroll reveal.
- `Stat` — big number + label + note.
- Header/Footer with mobile menu, language switcher that keeps the current
  pathname, phone CTA, and the «Обсудить проект» CTA.

In `src/styles/`: tokens, fonts, base, components. Designer owns all of them.

## 6. Page-level art direction

- **Home** — paper. Header. Hero: full-bleed photograph (fuel station at dusk if
  available) greyscaled/warm-graded; `ТАВКОР` wordmark in paper white across it;
  small metadata at the edges («ГЕНЕРАЛЬНЫЙ ПОДРЯДЧИК / ВОЛКОВЫСК — МИНСК /
  С 2010 ГОДА»), a circular «КАТАЛОГ» button. Then paper intro with a huge
  statement, an index of 4 featured objects as plates, a dark room section with
  services (01–06), process as a numbered list, quality/documents as a
  typographic list, geography as a wide caption, careers teaser, contact band.
- **Projects hub** — the catalogue proper. Rows alternating plate/image with
  `01–22`, but everything is a legitimate link with title, customer, year, city,
  category filter chips (all / azs / industrial / civil / energy). The list must
  remain readable as a table at 390 px width.
- **Project detail** — full-bleed cover plate, then title + facts table, prose,
  gallery plates with captions, next project. Feels like one object in a
  catalogue.
- **Services hub/detail** — editorial index: numbered service rows with large
  titles and one representative plate; detail page has a statement, scope list,
  related objects.
- **About** — company as an institution: timeline with years, production base,
  documents, clients, people. Paper and one dark room.
- **Documents** — a document register: group title + rows, index numbers, no
  scans.
- **Careers** — serious and human: stats (8 years / 2000+ BYN / 97%), benefits,
  an open-roles list with salary floors, HR contact.
- **Contacts** — two offices as two columns with crosshair marks, department
  phones, requisites, map links; no embedded maps.
- **404** — a missing plate: `404`, one line, link home.

## 7. Motion

- Scroll reveals: opacity + 16 px translate, 600–800 ms, ease-out; stagger only
  inside lists; `prefers-reduced-motion` disables.
- Image hover on links: scale 1.0 → 1.03 over 700 ms; title underline draws.
- Header: shrinks on scroll only if it stays quiet; no parallax, no cursor
  followers, no scroll-jacking.
- Accent appears in motion (underline, marker) rather than as a fill animation.

## 8. Constraints

- No Tailwind, no UI kit, no animation library. Hand-written CSS Modules and
  semantic tokens only.
- One `h1` per page, visible focus rings, WCAG AA contrast, keyboard-operable
  menu and filters, `aria-current` on nav.
- No external requests at runtime: fonts self-hosted, images local, no CDN, no
  analytics, no map iframes.
- Mobile first: the design must stay editorial at 390 px, not collapse into a
  generic card stack.

## 9. Reference honesty

The CANTO project is © BY.SHIVA STUDIO and is used only as an art-direction
reference; no assets, layouts or copy are copied. Credit it in
[docs/design/visual-language.md](visual-language.md) and the README.
