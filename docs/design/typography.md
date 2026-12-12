# Typography — the Didone voice of the catalogue

Status: implemented (2026-12-10). Owner: designer.
Related: [brief](brief.md) · [visual language](visual-language.md) ·
[visual language spec](../specs/visual-language.md).

Three self-hosted typefaces carry the whole site: **Playfair Display** for the
monumental voice, **Golos Text** for reading, **JetBrains Mono** for the
technical labels of a catalogue. No system display serif is ever substituted,
and body copy is never set in the mono face.

## 1. Faces, files and licences

All files live in `public/fonts/` and are vendored by
`scripts/fetch-fonts.py`; nothing is fetched from a CDN at runtime. Every file
is a valid WOFF2, split into a Cyrillic and a Latin subset (the media owner
verified this with `fonttools`: Cyrillic subsets include `І/і`, `Ў/ў`, `№`;
Latin subsets include `«»`, `—`, `·`).

| Family           | Files                                                                                                         | Weights                    | Subsets         | Licence     |
| ---------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------- | --------------- | ----------- |
| Playfair Display | `playfair-display-{cyrillic,latin}-{400,500,700}.woff2`, `playfair-display-{cyrillic,latin}-italic-400.woff2` | 400, 500, 700 + italic 400 | cyrillic, latin | SIL OFL 1.1 |
| Golos Text       | `golos-text-cyrillic.woff2`, `golos-text-latin.woff2`                                                         | variable 400–900           | cyrillic, latin | SIL OFL 1.1 |
| JetBrains Mono   | `jetbrains-mono-cyrillic.woff2`, `jetbrains-mono-latin.woff2`                                                 | variable 400–700           | cyrillic, latin | SIL OFL 1.1 |

Total vendored weight: **344 KB** for 12 files. Google serves Playfair Display
as a variable font, so the 400/500/700 Cyrillic files (and the Latin ones) are
byte-identical; each `@font-face` declares its single weight and the browser
picks the instance. Golos Text and JetBrains Mono are declared as variable
ranges (`font-weight: 400 900` / `400 700`).

### Stacks

```css
--font-display: 'Playfair Display', 'Times New Roman', Georgia, serif;
--font-body: 'Golos Text', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
```

The fallbacks exist only for the instant before the WOFF2 arrives or if a file
fails; they are never an intentional look. `body { font-synthesis: none; }`
prevents the browser from faking a weight or an italic we did not vendor.

## 2. Loading strategy

- `@font-face` in `src/styles/fonts.css`, imported first by
  `src/app/globals.css`.
- `font-display: swap` — text is never invisible.
- `unicode-range` splits Cyrillic and Latin, so a Russian page downloads the
  Cyrillic subset of Playfair/Golos first and the Latin face only when Latin
  glyphs appear (the wordmark, catalogue numbers, brand Latin lines).
- The locale layout preloads exactly four files — the first-paint faces:
    - `/fonts/playfair-display-cyrillic-400.woff2`
    - `/fonts/playfair-display-latin-400.woff2`
    - `/fonts/golos-text-cyrillic.woff2`
    - `/fonts/golos-text-latin.woff2`
- `next.config.ts` serves `/fonts/*` with
  `Cache-Control: public, max-age=31536000, immutable`.
- Mono and the heavier display weights arrive on demand, never as preloads.

## 3. Scale

| Token             | Value                                 | Family / use                                                  |
| ----------------- | ------------------------------------- | ------------------------------------------------------------- |
| `--text-wordmark` | `clamp(4.25rem, 15vw, 15rem)`         | Playfair 500 — home hero wordmark, `-0.02em`, `0.86`          |
| `--text-display`  | `clamp(2.6rem, 6.5vw, 6.5rem)`        | Playfair 500 — statement headings                             |
| `--text-h1`       | `clamp(2.4rem, 5.5vw, 5rem)`          | Playfair 500 — page `h1` (`PageHero`)                         |
| `--text-h2`       | `clamp(1.9rem, 3.6vw, 3.4rem)`        | Playfair 500 — section titles                                 |
| `--text-h3`       | `clamp(1.35rem, 2vw, 1.75rem)`        | Playfair 500 — sub-sections, object names                     |
| `--text-lead`     | `clamp(1.125rem, 1.55vw, 1.4375rem)`  | Golos 400 — lead paragraphs, `1.5`                            |
| `--text-body`     | `clamp(1.0625rem, 1.05vw, 1.1875rem)` | Golos 400 — body copy, `1.55`                                 |
| `--text-small`    | `0.875rem`                            | Golos 400 — notes, captions in prose                          |
| `--text-meta`     | `0.8125rem`                           | Mono 400 — addresses, phone clusters                          |
| `--text-label`    | `0.6875rem`                           | Mono 500 uppercase, tracking `0.16em` — kickers, nav, buttons |
| `--text-micro`    | `0.625rem`                            | Mono 500 uppercase — legal line, plate meta                   |

Line-height tokens: `--leading-display: 0.9`, `--leading-tight: 1.06`,
`--leading-body: 1.55`. Tracking: `--tracking-display: -0.02em`,
`--tracking-label: 0.16em`, `--tracking-mono: 0.04em`.

Body copy never drops below **17 px** (accessibility spec: body ≥ 17 px at 1.55
line-height); prose is constrained to `--measure: 64ch`.

### Wordmark steps

| Step   | Where                         | Main size             | «ПЛЮС» size                     |
| ------ | ----------------------------- | --------------------- | ------------------------------- |
| `sm`   | header, mobile drawer         | `--wordmark-sm` 19 px | `0.4375rem`, `0.42em` tracking  |
| `md`   | default inline lockup         | `--wordmark-md` 32 px | `0.5rem`                        |
| `lg`   | footer                        | `2.25–3.5rem` clamp   | `0.625rem`                      |
| `hero` | home hero (`--text-wordmark`) | `4.25–15rem` clamp    | `clamp(0.75rem, 1.6vw, 1.5rem)` |

The lockup is always type: `ТАВКОР` in Playfair 500, `ПЛЮС` as a mono coda
right-aligned underneath and set in the brand red (`--accent-ink` on paper,
`--accent-lift` on the black room) — the one spicy note carried over from the
company's original red wordmark. It scales from 390 px to 1600 px without
clipping (`white-space: nowrap` on both lines; `hero` sizes are tuned to fit the
word `ТАВКОР` at 390 px).

## 4. Specimens

Monumental wordmark (home hero, over `.media-backdrop`):

```tsx
<Wordmark size="hero" />
// ТАВКОР
//        ПЛЮС   (red coda)
```

Section heading (kicker + display title + lead + aside):

```tsx
<SectionHeading
	kicker="Каталог · 2017–2026"
	index="04"
	title="Избранные объекты"
	lead="22 опубликованных проекта: АЗС, зерновой комплекс, общежитие…"
	aside={<ArrowLink href="/projects">Все объекты</ArrowLink>}
/>
```

Technically, these are the six type roles and nothing else:

1. **Display / wordmark** — Playfair Display 500, large, tight tracking, balance.
2. **Heading** — Playfair Display 500, `h2`/`h3` steps, sentence case.
3. **Lead** — Golos Text 400, 18–23 px, soft ink, max 64 ch.
4. **Body** — Golos Text 400, 17–19 px, 1.55, soft ink for prose.
5. **Label / kicker** — JetBrains Mono 500, 11 px, uppercase, `0.16em`, optional
   accent tick (`1.75rem × 1px`) before it.
6. **Catalogue metadata** — JetBrains Mono 400/500, 10–13 px, uppercase,
   tabular figures: indices, plate captions, phones, the legal line.

Plate caption grammar (`01 / AZS-77 / 2026` is the source-site museum notation):

```
01   Реконструкция АЗС № 32, Слоним
     РУП «Белоруснефть-Гроднооблнефтепродукт» · Слоним · 2025
```

Title in Playfair, the meta line in tracked mono caps — the two never swap.

## 5. Rules

- Playfair Display is used for every display heading, the wordmark and plate
  titles. Never for buttons, nav, captions or body copy.
- Golos Text is the only body/UI face: paragraphs, lists, buttons in sentence
  form, form-like text. Its 400/500/600 range is enough; no faux-bold.
- JetBrains Mono is for labels, metadata, catalogue numbers, phone numbers,
  language codes and the legal line. **Never body copy.**
- Labels and kickers are uppercase with `0.16em` tracking; mono meta can be
  sentence case in the legal line only.
- Figures are tabular (`font-variant-numeric: tabular-nums`) so catalogue
  numbers, years and salary floors align in columns.
- Cyrillic and Latin mix inside one line (e.g. «ТАВКОР» + `TAVKOR PLUS`); the
  `unicode-range` split makes the browser pick the right file per glyph. Do not
  wrap Latin fragments in a different family.
- Belarusian `І/і`, `Ў/ў` and `№` are present in the vendored subsets; do not
  re-encode the fonts per locale.
- One red spice per view (the coda, an index, a rule segment — never all three
  in the same block at full strength); italic Playfair 400 is reserved for editorial asides
  (footer tagline, pull quotes) — it is vendored, so never let the browser fake
  italics.

## 6. Do / Don't

| Do                                                         | Don't                                          |
| ---------------------------------------------------------- | ---------------------------------------------- |
| Set display headings large and tight («ТАВКОР» is the art) | Set body copy in Playfair or mono              |
| Use mono labels for metadata, indices and captions         | Substitute a system serif for Playfair Display |
| Keep body at ≥17 px / 1.55 and prose at 64 ch              | Stretch copy to the full 1600 px container     |
| Uppercase + `0.16em` for labels                            | Letter-space body copy                         |
| Use italic Playfair for one editorial aside per page       | Use italic for buttons, nav or long paragraphs |
| Keep numbers tabular                                       | Use the mono face for headlines                |

## 7. Licensing

Playfair Display, Golos Text and JetBrains Mono are licensed under the **SIL
Open Font License 1.1**, which permits self-hosting and redistribution. Licence
texts are recorded with the font provenance in
[image-credits.md](image-credits.md). The webfonts are fetched from Google
Fonts by `scripts/fetch-fonts.py`; no remote font requests exist at runtime.
