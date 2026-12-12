# Visual language — «Каталог построенного»

Status: implemented (design system, 2026-12-10). Page compositions are built by
the frontend owners; browser/keyboard QA is recorded in the launch QA report.
Owner: designer.
Related: [brief](brief.md) · [typography](typography.md) ·
[visual language spec](../specs/visual-language.md) ·
[accessibility spec](../specs/accessibility.md) ·
[ADR 0003](../decisions/0003-built-catalogue-visual-language.md).

The site is an **editorial museum catalogue of built objects**, not a corporate
construction template. The reference for the grammar is the CANTO art-portfolio
concept; its warm paper, monumental Didone voice, small technical labels, plate
frames, registration crosshairs and one dark "exhibition room" are adapted to
the company's own documentary photography of fuel stations, industrial
complexes, civil buildings and EV charging hubs.

> Reference: **CANTO — Art Portfolio & E-commerce Website**, BY.SHIVA STUDIO
> (<https://www.behance.net/gallery/258242081/CANTO-Art-Portfolio-E-commerce-Website>).
> Used as an art-direction reference only. No assets, layouts or copy are
> reused; the reference screenshots are local and git-ignored.

## 1. Palette

One hue family for the UI (ink/paper/black) plus a single brand red — the
company's own. Photography is the only other source of colour on the page. No
gradients, no glow, no soft shadows, no glass, no card chrome.

### Paper surfaces (default)

| Token            | Value          | Use                                                      |
| ---------------- | -------------- | -------------------------------------------------------- |
| `--black`        | `#0B0A09`      | the brand black: icons, exhibition room, footer colophon |
| `--bg`           | `#EFEBE1`      | default warm-paper surface                               |
| `--bg-lift`      | `#F6F2E9`      | raised paper: plate mats, footer, hover fills            |
| `--bg-deep`      | `var(--black)` | the dark "exhibition room" band                          |
| `--bg-deep-lift` | `#171512`      | raised surface inside the dark room                      |

### Ink and accents

| Token           | Value                   | Use                                                                          |
| --------------- | ----------------------- | ---------------------------------------------------------------------------- |
| `--fg`          | `#141210`               | ink type on paper                                                            |
| `--fg-soft`     | `#57524A`               | secondary prose, captions, metadata — **6.5:1 on `--bg`**                    |
| `--fg-dim`      | `#8A8378`               | decorative/disabled only — 3.2:1, never body text                            |
| `--paper`       | `#F1EDE4`               | type on dark surfaces — **16:1 on `--bg-deep`**                              |
| `--paper-soft`  | `rgba(241,237,228,.78)` | secondary type on dark — ≥9:1                                                |
| `--paper-faint` | `rgba(241,237,228,.56)` | decorative type on dark                                                      |
| `--accent`      | `#E30613`               | brand red marker: 1 px rules, ticks, dots, active filter marker, «ПЛЮС» coda |
| `--accent-ink`  | `#A80910`               | red as **small text on paper** — **6.5:1**                                   |
| `--accent-lift` | `#FF4B45`               | red as **small text / marks on black** — **6.0:1**                           |

Two extra accent values exist for one reason: `#E30613` is 4.1:1 on paper — it
may be used for large display type, rules, the wordmark coda and markers, but
not for 11 px labels. `--index` text uses `--accent-ink` on paper and the token
is remapped to `--accent-lift` inside `.dark-room` / `.on-dark` (where
`--accent` itself also lifts to the brighter red).

### Lines and frames

| Token                | Value                   | Use                        |
| -------------------- | ----------------------- | -------------------------- |
| `--line`             | `rgba(20,18,16,.16)`    | hairline rules on paper    |
| `--line-strong`      | `rgba(20,18,16,.4)`     | plate frames, structure    |
| `--line-dark`        | `rgba(241,237,228,.18)` | hairlines in the dark room |
| `--line-dark-strong` | `rgba(241,237,228,.42)` | frames in the dark room    |

Rules are always `1px`. Radii are always `0`. Photos carry no border except the
plate frame (1 px ink line with a 12–24 px paper mat).

## 2. Light and dark surfaces

Sections alternate **paper** and **one dark room**. Never two dark bands in a
row: the dark room is a deliberate exhibit, roughly one per page (services on
the home page, the production base on about, the contact band, the careers
numbers). The footer is raised paper closed by the black colophon bar, so the
rule holds on every route.

Inside `.dark-room` (full-bleed band) and `.on-dark` (local block) the semantic
tokens are remapped; every primitive and component written against tokens works
unchanged on paper and on ink:

| Token              | On paper      | In `.dark-room` / `.on-dark` |
| ------------------ | ------------- | ---------------------------- |
| `--fg`             | ink `#141210` | `--paper`                    |
| `--fg-soft`        | `#57524A`     | `--paper-soft`               |
| `--fg-dim`         | `#8A8378`     | `--paper-faint`              |
| `--bg`             | `#EFEBE1`     | `--bg-deep`                  |
| `--bg-lift`        | `#F6F2E9`     | `--bg-deep-lift`             |
| `--line`           | ink 16 %      | paper 18 %                   |
| `--line-strong`    | ink 40 %      | paper 42 %                   |
| `--accent`         | `#E30613`     | `--accent-lift`              |
| `--accent-ink`     | `#A80910`     | `--accent-lift`              |
| `--plate-frame-bg` | `--bg-lift`   | transparent (hairline frame) |

A dark-room plate keeps its mat _space_ but not its paper fill: the photo floats
inside an offset hairline frame. Paper mats return automatically on paper.

## 3. Grid and rhythm

- **Container**: `max-width: 1600px` (`--container`), inline padding
  `clamp(1.25rem, 4.5vw, 5rem)` (`--gutter`).
- **Grid**: 12 fluid columns, `column-gap: clamp(1rem, 2vw, 2rem)`, row gap
  `clamp(2rem, 4vw, 4rem)`. Utilities: `.grid` + `.span-2…12` + `.start-2…9`,
  collapsing to one column below 48em.
- **Section rhythm**: `padding-block: clamp(6rem, 11vw, 11rem)` (`.section`).
  `.section--tight` (4–7rem) for consecutive paper bands; never nest two
  `.section` paddings.
- **Asymmetry is a requirement.** Plates span 4–8 columns with 1–3 column
  offsets; the catalogue alternates wide plate / text column. Nothing should
  read as a symmetric card grid. `Plate` accepts layout classes from the
  section's own CSS module for the span/offset; the primitive itself only owns
  the frame, image, caption and crosshairs.
- **Registration crosshairs** (`Crosshair`, plate corners, `.kicker::before`)
  mark plate corners, catalogue rows and section starts — the surveyor's
  grammar of a builder. Decorative only: `aria-hidden`.
- **Bleed**: `.bleed` runs a plate or backdrop to the viewport edge
  (`100vw`, `margin-inline: calc(50% - 50vw)`); `html`/`body` use
  `overflow-x: clip` so the design can crop images by the page edge without
  creating horizontal scroll.
- **Mobile** keeps the editorial structure: plates still have frames, indices
  and captions; sections keep generous vertical rhythm (min 6rem at 390 px).

## 4. Plate and caption grammar

`Plate` (`src/components/ui/Plate.tsx`) is the core unit of the catalogue:

```
figure.plate
├─ .plate__frame        paper mat + 1px frame + four registration crosshairs
│  └─ .plate__media     crop box (optional aspect-ratio via `ratio`)
│     └─ img.plate__img responsive srcSet, intrinsic width/height
└─ figcaption.plate__caption
   ├─ .index             catalogue number, e.g. 04 (accent marker)
   └─ .plate__body
      ├─ .plate__title   display serif caption, usually the object title
      ├─ .plate__meta    mono caps meta:  РУП «…» · Слоним · 2025
      └─ .plate__text    optional small prose caption
```

Rules:

- Catalogue numbers are the company's published order `01`–`22`; keep them
  visible on every project plate so the catalogue reads as a register.
- Captions are always present (no hover-only information) and in mono, 10–13 px,
  tracked uppercase. The object title is the only display-serif line.
- The responsive image contract: `MediaImage` is `{src, width, height}` for the
  large plate; the small variant is derived by inserting `-900` before `.webp`
  (`cover.webp` → `cover-900.webp`). `Plate` emits
  `srcset="large {width}w, small 900w"` when the large plate is wider than
  900 px and lets the caller tune `sizes`.
- `priority` marks the first-viewport plate (eager + `fetchpriority=high`);
  everything else is lazy.
- `framed={false}` removes the mat/frame for a full-bleed plate
  (`plate--bare`); `crosshairs={false}` cleans the corners when the plate is
  already inside a framed composition.
- `ratio="4 / 3"` + `position="center 30%"` crop without re-encoding the asset.
- Hover belongs to the **link wrapper**, not the plate: wrap in
  `<Link className="plate-link">` to get the image scale (1.03 / 700 ms) and the
  drawn title underline. A plate that is not a link never scales.
- Alt text is localised per project (`01 / AZV…`, object title + "photograph"
  pattern in the catalogue); decorative editorial plates pass `alt=""`.

## 5. Components

| Component        | Where    | Notes                                                                  |
| ---------------- | -------- | ---------------------------------------------------------------------- |
| `Wordmark`       | `brand/` | type lockup «ТАВКОР» + tracked red «ПЛЮС»; steps `sm / md / lg / hero` |
| `Logo`           | `brand/` | mark + wordmark lockup used by header, drawer and footer               |
| `Mark`           | `brand/` | stylized skyline monogram: three slabs, two red slots, hairline ground |
| `Crosshair`      | `brand/` | hairline `+`, decorative, inherits surface line colour                 |
| `Reveal`         | `ui/`    | client; no-JS visible, arms only below the fold, reduced-motion aware  |
| `SectionHeading` | `ui/`    | kicker/index + display title + lead + aside in an 8/3 grid             |
| `Plate`          | `ui/`    | framed plate + caption + responsive srcSet                             |
| `ArrowLink`      | `ui/`    | mono label + drawn arrow; external variant opens `rel="noreferrer"`    |
| `Stat`           | `ui/`    | big Didone figure over a hairline rule + mono label                    |
| `PageHero`       | `ui/`    | inner-page opener: one `h1`, lead/aside, registration marks, rule      |
| `Rule` / `Index` | `ui/`    | the 1 px rule and the accent catalogue number                          |

Global primitives (use directly in section modules): `.display`, `.kicker`,
`.label`, `.mono`, `.lead`, `.index`, `.rule`, `.rule--accent`, `.btn`,
`.btn--primary`, `.btn--outline`, `.btn--text`, `.btn--circle`, `.btn--sm`,
`.arrow-link`, `.link-underline`, `.plate-link`, `.tag`, `.filter-chip`,
`.rule--brand` (black hairline + red segment),
`.plate` family, `.dark-room`, `.on-dark`, `.media-backdrop`.

### Buttons and links

- One primary action per view. `.btn--primary` is an ink block whose hover fill
  becomes `--btn-solid-hover-bg` (accent ink on paper, accent lift on ink —
  both AA with `--paper` type); `.btn--outline` is a hairline frame that fills
  with ink; `.btn--text` is a label with an arrow; `.btn--circle` is the
  museum seal for a hero call to action.
- Arrows move `0.22em` on hover; the accent only appears in motion (underline
  draw, arrow colour), never as a fill animation.
- Framed controls are at least 44 px tall (`min-block-size: 2.75rem`); inline
  text links (`.arrow-link`, `.btn--text`) get a padded hit area and are never
  the only target in a dense row.
- Filter chips use `aria-pressed`; the pressed state is an ink fill plus an
  accent dot, so colour is never the only signal.

### Header and footer

- Header: sticky paper band, 1 px bottom rule, wordmark + `Mark` left, mono
  navigation centre-right, language switcher (`RU / BE / EN`, keeps the current
  path), phone (≥75em), «Обсудить проект» outline CTA (≥60em), mobile menu
  trigger below 60em. `aria-current="page"` is set on the active section and on
  the active language; detail routes keep their parent section current.
- Mobile drawer: full-screen paper panel, closed state is `inert` + hidden,
  toggle exposes `aria-expanded` / `aria-controls` / `aria-haspopup="dialog"`,
  Escape closes and returns focus to the toggle, Tab is trapped, background
  scroll is locked, route change and desktop resize close it. Primary nav in the
  drawer is set as an editorial index (number + display-serif label).
- Footer: raised paper colophon — big wordmark + italic tagline, section links,
  both offices (localised address lines from `contacts.offices.*`, phones and
  map links from `site.ts`), UNP/registration facts, privacy, studio credit and
  a back-to-top button.

## 6. Photography and scrims

- Only the company's own documentary photography, graded offline (warm,
  slightly desaturated, black point at ink) — never a CSS filter, never stock,
  never AI. Provenance and pipeline: [image-credits.md](image-credits.md).
- Photos are committed locally as WebP: large (≤2000 px) + `-900` small.
- Type over photography sits on `.media-backdrop` (ink surface) with a **flat
  ink scrim** (`.media-backdrop__scrim`, `--overlay-ink` = 42 % ink). No
  gradients are allowed, so the hero uses one flat wash; tune between
  `--overlay-ink` (42 %) and `--overlay-ink-soft` (24 %) per photo, or take the
  paper-hero fallback if paper-white type cannot stay legible.
- The monumental wordmark (`Wordmark size="hero"`, `--text-wordmark`) is the home
  page's hero image; it must never clip at 390 px.

## 7. Motion

| Token            | Value                         | Use                               |
| ---------------- | ----------------------------- | --------------------------------- |
| `--ease-out`     | `cubic-bezier(.22,.61,.36,1)` | reveals, hover                    |
| `--dur-fast`     | `160ms`                       | focus/skip link, small state      |
| `--dur`          | `320ms`                       | colour and border transitions     |
| `--dur-slow`     | `700ms`                       | plate image scale                 |
| `--reveal-dur`   | `700ms`                       | scroll reveal opacity + translate |
| `--reveal-shift` | `1rem`                        | reveal translate distance         |

- Reveals: opacity + 16 px translate, ease-out, once; stagger only inside
  lists (pass `delay` per item). The wrapper is visible without JavaScript and
  is only armed after hydration if it starts below the fold.
- Hover: plate image `scale(1.03)` over 700 ms; arrow links draw their underline
  and move the arrow; language/nav links change ink only.
- No parallax, no glass, no cursor followers, no scroll-jacking, no autoplay.
- `prefers-reduced-motion: reduce` disables reveals, image scale, smooth scroll
  and all transitions globally (`base.css`); the JavaScript paths also check the
  media query.

## 8. Accessibility

Target WCAG 2.1 AA (full acceptance criteria in
[accessibility spec](../specs/accessibility.md)):

- One `h1` per page (`PageHero` owns it on inner routes); landmarks are
  `header`, labelled `nav`, `main#main`, `footer`; the skip link is the first
  focusable element and is part of the layout, not a component that can be
  dropped.
- `:focus-visible` ring is 2 px `--accent-ink`, remapped to `--accent-lift` on
  dark; the skip link uses a paper ring on ink.
- Contrast: body `--fg` (15.7:1) and `--fg-soft` (6.5:1) on paper; `--paper`
  (16:1) and `--paper-soft` (≥9:1) on ink; accent text only via
  `--accent-ink`/`--accent-lift`. `--fg-dim` is decorative only.
- Active states are never accent-only: filter chips fill with ink, nav items go
  full ink, current language gets an ink underline.
- Mobile menu contract as described above.
- Decorative SVG (crosshairs, mark, arrows) is `aria-hidden`; meaningful SVGs
  take a `title`. Photos take localised alt text; decorative plates `alt=""`.
- No text baked into images; no autoplaying media.

## 9. Do / Don't

| Do                                                           | Don't                                                        |
| ------------------------------------------------------------ | ------------------------------------------------------------ |
| Use `.dark-room` for one exhibit band per page               | Put two dark bands in a row, or make the footer ink          |
| Frame plates with a paper mat and a 1 px line                | Round corners, add drop shadows or borders on photos         |
| Set metadata in tracked mono caps                            | Set body copy in mono, or captions in the body sans          |
| Use `--accent-ink` for red text                              | Use `#E30613` for 11 px labels (fails AA)                    |
| Alternate plate widths (4–8 cols, 1–3 col offsets)           | Build a symmetric grid of equal cards                        |
| Keep one primary action per view                             | Use red as a fill for multiple buttons                       |
| Compose sections from `src/styles/components.css` primitives | Invent a new button, label, caption or filter style per page |
| Put copy in `messages/*.json`                                | Hardcode user-facing copy in components                      |
| Respect `prefers-reduced-motion` everywhere                  | Add parallax, scroll-jacking or entrance libraries           |
| Reference tokens from `tokens.css`                           | Hardcode a hex value outside `tokens.css`                    |
