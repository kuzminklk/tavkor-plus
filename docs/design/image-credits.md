# Image credits, photography and licences

Status: implemented and verified (2026-12-10). Owner: media.
Related: [brief.md](brief.md) · [visual-language.md](visual-language.md) · [typography.md](typography.md) · [source data](../content/source-data.md) · [source image inventory](../content/source-images.json) · [image selection](../content/image-selection.json) · [ADR 0004](../decisions/0004-documentary-photography-from-company-site.md) · [content policy](../specs/content-policy.md)

This file records where every pixel and every glyph on the site comes from, how
the photography was selected and treated, and what the owner still needs to
supply. It is the provenance companion to `src/content/media.ts`,
`docs/content/image-selection.json` and `scripts/fetch-images.py`.

## 1. At a glance

| Asset group                                                                               | Files                                  | Size                                     | Generator                          | Status                |
| ----------------------------------------------------------------------------------------- | -------------------------------------- | ---------------------------------------- | ---------------------------------- | --------------------- |
| Project photography — 22 covers + 82 gallery plates + 9 editorial plates = **113 plates** | 226 WebP (large + `-900` sibling each) | 29.75 MB (large 21.34 MB, small 8.42 MB) | `scripts/fetch-images.py`          | implemented, verified |
| Self-hosted webfonts                                                                      | 12 WOFF2 + `OFL.txt`                   | 306 KiB                                  | `scripts/fetch-fonts.py`           | implemented, verified |
| Brand rasters — `favicon.svg`, `icon.png`, `apple-icon.png`, `og/{ru,be,en}.png`          | 6 files                                | 675 KiB                                  | `scripts/generate-brand-assets.py` | implemented, verified |

Everything is stored in the repository and served from `public/`: the site
makes **no external image, font or brand request at runtime**. There is no
stock photography and no AI-generated imagery anywhere in the catalogue.

## 2. Provenance

### 2.1 Source

All photography is the **company's own documentary photography published by
«Тавкор Плюс» on its public project pages at <https://tavkor.by>**. It is
ordinary phone documentation of real objects — Viber-compressed JPEGs taken
between 2017 and 2026 — not a commissioned photo shoot.

- Retrieved **2026-12-10** (Europe/Minsk, UTC+3) from the 22 published project
  detail pages listed in [source data §5](../content/source-data.md).
- The crawl inventory is [docs/content/source-images.json](../content/source-images.json):
  **694 URLs** in 22 groups, one group per project page.
- **693 are still photographs and one is an MP4 video** (a clip in the
  `grain-complex-penchitsy` page gallery, `0-02-05-16a807d3…mp4`). The video is
  not used: the catalogue is made of still plates only.
- Each group is keyed by the WordPress page slug; the mapping to the 22
  catalogue slugs in `src/content/projects.ts` is recorded as `sourceKey` in
  the selection manifest, together with the exact source URL of every chosen
  plate.

Nothing was hotlinked: every chosen source was downloaded once into the
git-ignored `.cache/source-images/` and re-encoded into `public/images/`.

### 2.2 Rights

The photographs are the company's own published project documentation; the
copyright remains with **ООО «Тавкор Плюс»**. The studio republishes them within
the engagement that builds the company's own website. No signed licence file is
recorded here, and this document does not assert one — see
[§9 owner follow-up](#9-owner-follow-up-and-known-limitations). No third-party
press photograph, social-media repost, stock image or AI image is used. The
certificate scans published on the source site are deliberately **not**
republished (personal signatures and low resolution — see
[source data §3](../content/source-data.md)).

### 2.3 What was reviewed and how

All 693 photographs were downloaded and reviewed as 44 per-project contact
sheets (`.cache/review/`, git-ignored), then the shortlisted candidates were
inspected at full size before the final selection. Every cover, hero and
brand plate was visually re-checked in its final graded export.

## 3. Selection rules

The catalogue needs one consistent, honest visual voice, so selection followed
these rules (they produced the 113 plates in [§5](#5-plates)):

1. **Finished and expressive views win.** A completed canopy, forecourt,
   building, silo battery, crane or fleet shot is preferred over an empty muddy
   excavation. Construction-process images are kept mainly in the galleries,
   where they document the work honestly.
2. **One cover per object, landscape where the material allows** — the cover is
   the catalogue row and the object page hero plate. Where a page only has
   ceremony photos (faces, ribbons) or unusable shots, the cover may be
   portrait or lower-resolution; such exceptions are listed in
   [§9](#9-owner-follow-up-and-known-limitations).
3. **No faces in focus, no readable licence plates as the subject, no personal
   documents.** Small incidental figures, distant cars and construction
   workers are acceptable when they are not the subject; photos where a face,
   a plate or a personal document is the focus were rejected.
4. **No unusable crops.** Plates keep their source aspect ratio. Only four
   deliberate artifact crops exist (a camera timestamp, a car window edge and
   two foreground objects) — see [§4.1](#41-deliberate-crops).
5. **One hero plate with room for type.** The home hero must carry a monumental
   paper-white «ТАВКОР» wordmark, so it needs an uncluttered mid/dark area and a
   finished object — see [§5.1](#51-hero-and-alternates).
6. **Editorial plates are reusable across sections** (`hero`, `hero-b`,
   `hero-c`, `about-base`, `about-fleet`, `quality`, `careers`, `geography`,
   `contacts`), each chosen for the section's subject rather than for one
   project page.
7. **No video frames, no press photos, no stock, no AI.** The only sources are
   the 693 stills from the company's project pages.

## 4. Offline grade and export pipeline

The «warm documentary» grade from [brief.md §2](brief.md) is applied **offline
in Python/Pillow** and baked into the WebP pixels — never a CSS filter — so all
113 plates share one catalogue look.

`python3 scripts/fetch-images.py` is the only builder. It reads
[image-selection.json](../content/image-selection.json), downloads only the
chosen source URLs (cached in `.cache/source-images/`, git-ignored), grades,
encodes, strips metadata, verifies budgets and regenerates
`src/content/media.ts` from the real plate dimensions.

| Step               | Operation                                                                                                                                       |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Crop            | Only the explicit `crop` entries recorded in the manifest (fractions of the frame).                                                             |
| 2. Resize          | Large plate: max width 2000 px; small: max width 900 px (never upscaled).                                                                       |
| 3. Warm highlights | Per-channel gain: red ×1.03, green ×1.01, blue ×0.985.                                                                                          |
| 4. Desaturate      | −14.5 % toward luminance (blend factor 0.855).                                                                                                  |
| 5. Contrast        | +6 % around mid-grey.                                                                                                                           |
| 6. Black point     | Shadows raised to ink `#141210` (20, 18, 16) instead of pure black.                                                                             |
| 7. Encode          | WebP, large budget < 350 KiB, small budget < 120 KiB; quality starts at q80 / q78 and is reduced only when a file would exceed its byte budget. |
| 8. Strip           | No EXIF, no ICC profile, no metadata in either variant.                                                                                         |

Quality is set one notch below the art-direction suggestion (q≈82 / q≈80)
because the complete photo set had to stay under the 30 MB `public/images`
budget: large plates use q80, small plates q78. At 29.75 MB the corpus has very
little headroom — adding plates requires removing others or lowering quality
globally in `scripts/fetch-images.py`.

Output naming (every `src` in `src/content/media.ts` has an exact `-900`
sibling, as the `Plate` component assumes):

| Kind            | Large                                                                 | Small              |
| --------------- | --------------------------------------------------------------------- | ------------------ |
| Project cover   | `public/images/projects/<slug>/cover.webp`                            | `…/cover-900.webp` |
| Project gallery | `public/images/projects/<slug>/01.webp`, `02.webp`, … (gallery order) | `…/01-900.webp`, … |
| Editorial       | `public/images/editorial/<key>.webp`                                  | `…/<key>-900.webp` |

Rebuild commands:

```bash
python3 scripts/fetch-images.py           # build missing plates, regenerate media.ts
python3 scripts/fetch-images.py --force   # re-encode every plate
python3 scripts/fetch-images.py --check   # verify files, dimensions, budgets, siblings, metadata
```

### 4.1 Deliberate crops

Four plates are cropped for concrete artifacts; everything else keeps the full
source frame. The fractions are recorded in the manifest and are
reproducible.

| Plate                                      | Crop (fraction)         | Reason                                                    |
| ------------------------------------------ | ----------------------- | --------------------------------------------------------- |
| `projects/azs-27-ivacevichi/cover.webp`    | right 6 %, bottom 13 %  | Removes a phone camera timestamp and the car-window edge. |
| `projects/ev-volkovysk-pankova/cover.webp` | right 20 %, bottom 16 % | Removes foreground plastic sheeting next to the chargers. |
| `projects/azs-chizhovka/cover.webp`        | bottom 12 %             | Removes a car roof at the bottom edge.                    |
| `editorial/hero-c.webp`                    | bottom 12 %             | Removes a blurred foreground object.                      |

### 4.2 Verification

`python3 scripts/fetch-images.py --check` was run after the last build and
reports:

```text
226 files for 113 plates, 29.75 MB on disk (budget 30 MB)
all plates verified: dimensions, budgets, -900 siblings, metadata stripped
```

It re-opens every file and checks WebP format, maximum widths (2000 / 900),
per-file byte budgets (350 / 120 KiB), the existence and width relationship of
the `-900` sibling, and that no EXIF or ICC profile survived. `pnpm typecheck`
validates the generated manifest against its consumers.

## 5. Plates

### 5.1 Hero and alternates

**Primary hero: `editorialImages.hero`** —
`public/images/editorial/hero.webp` (2000×900), from
<https://tavkor.by/wp-content/uploads/2024/07/img_20230205_134109-scaled.jpg>: the finished green arch canopy of **AZS № 11, Brest
(catalogue 13, 2023)**. Two thirds of the frame are an uncluttered overcast sky
and the canopy band sits below it, so the monumental paper-white «ТАВКОР»
wordmark can run across the sky. The object is complete, there are no faces in
focus and the green canopy echoes the site's single accent.

Two alternates are committed so the designer can test the hero comp without
re-fetching:

| Key      | Plate                               | Source                      | Why it is a candidate                                                |
| -------- | ----------------------------------- | --------------------------- | -------------------------------------------------------------------- |
| `hero`   | `editorial/hero.webp` (2000×900)    | AZS № 11, Brest, 2023       | Best open sky + strong finished object; primary pick.                |
| `hero-b` | `editorial/hero-b.webp` (2000×900)  | AZS № 79, Vishnevka, 2024   | Cleanest composition: wide station, deep blue sky, very uncluttered. |
| `hero-c` | `editorial/hero-c.webp` (1600×1056) | AZS № 82, Shomyslitsy, 2026 | Most dramatic cloud bank over a finished station; slightly busier.   |

If paper-white type cannot stay legible over any of these (see the flat ink
scrim rule in [visual-language.md §6](visual-language.md)), the paper-hero
fallback is a framed `hero` plate with the wordmark on paper — the alternative
recorded in [ADR 0004](../decisions/0004-documentary-photography-from-company-site.md).

### 5.2 Project covers

Exact source URLs, page URLs, crop entries and captions for every plate live in
[image-selection.json](../content/image-selection.json) (`projects.<slug>`).
This table is the audit index — catalogue order, matching
`src/content/projects.ts`.

| №   | Project slug               | Year | Cover source file (tavkor.by/uploads)              | Plate     | Gallery  |
| --- | -------------------------- | ---- | -------------------------------------------------- | --------- | -------- |
| 01  | `azs-77-senitsy`           | 2026 | `izobrazhenie_viber_2026-04-18_09-32-04-384.jpg`   | 1600×1200 | 4 plates |
| 02  | `azs-82-shomyslitsy`       | 2026 | `izobrazhenie_viber_2026-03-04_15-36-55-081.jpg`   | 1600×1200 | 3 plates |
| 03  | `service-building-mogilev` | 2026 | `izobrazhenie_viber_2025-09-05_09-18-31-080.jpg`   | 1600×1200 | 4 plates |
| 04  | `grain-complex-penchitsy`  | 2026 | `izobrazhenie_viber_2026-05-29_17-08-40-567-1.jpg` | 1600×1200 | 4 plates |
| 05  | `azs-32-slonim`            | 2025 | `izobrazhenie_viber_2025-07-11_09-19-02-911.jpg`   | 1600×1200 | 4 plates |
| 06  | `mazs-5-lida`              | 2025 | `izobrazhenie_viber_2025-08-25_08-58-38-038.jpg`   | 1600×1200 | 4 plates |
| 07  | `press-foundation`         | 2025 | `izobrazhenie_viber_2025-09-26_12-29-37-718.jpg`   | 1600×1200 | 4 plates |
| 08  | `azs-79-vishnevka`         | 2024 | `img_20240524_160710-scaled.jpg`                   | 2000×900  | 4 plates |
| 09  | `azs-8-zhodino`            | 2024 | `izobrazhenie_viber_2024-11-29_11-56-36-318.jpg`   | 1600×1200 | 4 plates |
| 10  | `dormitory-pleshchenitsy`  | 2024 | `izobrazhenie_viber_2024-08-25_15-49-17-788.jpg`   | 1600×1200 | 4 plates |
| 11  | `ev-grodno-folyush`        | 2024 | `foljush2-e1721834742855.jpg`                      | 1200×800  | 4 plates |
| 12  | `ev-volkovysk-pankova`     | 2024 | `izobrazhenie_viber_2024-08-12_16-54-12-542-1.jpg` | 960×1344  | 3 plates |
| 13  | `azs-11-brest`             | 2023 | `img_20230205_134044-scaled.jpg`                   | 2000×900  | 3 plates |
| 14  | `azs-3-minsk`              | 2023 | `1694581584706-1.webp`                             | 900×495   | 3 plates |
| 15  | `bellakt-milk-tanks`       | 2022 | `izobrazhenie_viber_2024-08-06_10-32-14-098.jpg`   | 1280×720  | 4 plates |
| 16  | `azs-14-bolshaya-kaplica`  | 2022 | `izobrazhenie_viber_2024-06-19_10-37-07-774.jpg`   | 1600×1200 | 3 plates |
| 17  | `azs-62-borovlyany`        | 2021 | `izobrazhenie_viber_2024-06-19_10-31-42-410.jpg`   | 1600×1200 | 4 plates |
| 18  | `azs-chizhovka`            | 2021 | `izobrazhenie_viber_2024-06-19_10-32-49-442.jpg`   | 1600×1056 | 3 plates |
| 19  | `azs-7-skidel`             | 2020 | `izobrazhenie_viber_2024-06-19_10-25-47-602.jpg`   | 1600×1200 | 4 plates |
| 20  | `azs-27-ivacevichi`        | 2019 | `izobrazhenie_viber_2024-06-19_10-21-39-754.jpg`   | 1504×783  | 4 plates |
| 21  | `azs-31-zelva`             | 2018 | `photo_2024-07-25_13-40-19.jpg`                    | 1280×720  | 4 plates |
| 22  | `admin-building-volkovysk` | 2017 | `izobrazhenie_viber_2024-08-07_10-15-24-667.jpg`   | 1280×960  | 4 plates |

### 5.3 Editorial plates

| Key           | Source project       | Plate     | Intended use                                              |
| ------------- | -------------------- | --------- | --------------------------------------------------------- |
| `hero`        | `azs-11-brest`       | 2000×900  | Home hero full-bleed plate behind the monumental wordmark |
| `hero-b`      | `azs-79-vishnevka`   | 2000×900  | Hero alternate — wide finished station under a clean sky  |
| `hero-c`      | `azs-82-shomyslitsy` | 1600×1056 | Hero alternate — storm light over a finished station      |
| `about-base`  | `press-foundation`   | 1600×1200 | About page: production base                               |
| `about-fleet` | `azs-8-zhodino`      | 1600×1200 | About page: own vehicle fleet and crane                   |
| `quality`     | `press-foundation`   | 1600×1200 | About/quality: engineering precision                      |
| `careers`     | `press-foundation`   | 900×1600  | Careers page: people on site, faces not shown             |
| `geography`   | `azs-32-slonim`      | 1600×1200 | About/home: geography wide caption plate                  |
| `contacts`    | `press-foundation`   | 1600×1200 | Contacts page: local production building in Volkovysk     |

## 6. Brand raster assets

All brand rasters are **generated**, never drawn by hand and never fetched at
runtime:

| File                    | Size                 | Contents                                                                                                                                                                                                                                                                             |
| ----------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `public/favicon.svg`    | 400 B, 64×64 viewBox | Stylized skyline monogram of the company's original logo: paper slabs with two red slots and a hairline ground, stamped on the brand black.                                                                                                                                          |
| `public/icon.png`       | 512×512, 11 KiB      | The same mark on paper, for the web manifest and generic icons.                                                                                                                                                                                                                      |
| `public/apple-icon.png` | 180×180, 4.4 KiB     | The same mark on paper, for iOS.                                                                                                                                                                                                                                                     |
| `public/og/ru.png`      | 1200×630, 219 KiB    | Paper-and-ink OG card: mono kicker «THE BUILT CATALOGUE», «ТАВКОР» in Playfair Display 700 with a tracked «ПЛЮС», the locale line, a framed project plate (`editorial/hero.webp`, captioned `13 / AZS-11 / 2023`), legal footer «ООО «ТАВКОР ПЛЮС» · UNP 590774183» and «EST. 2010». |
| `public/og/be.png`      | 1200×630, 219 KiB    | Same composition; locale line «Генеральны падрадчык · Ваўкавыск — Мінск».                                                                                                                                                                                                            |
| `public/og/en.png`      | 1200×630, 220 KiB    | Same composition; locale line «General contractor · Volkovysk — Minsk».                                                                                                                                                                                                              |

Locale lines are the only localised part of the cards; the facts (legal name,
UNP, founding year, the captioned object) come from
[source data](../content/source-data.md) and are not invented. Regenerate with:

```bash
python3 scripts/generate-brand-assets.py
```

The script downloads the three SIL OFL variable TTFs into the git-ignored
`.cache/fonts/` when missing and writes all six files deterministically. The
React `Mark`/`Wordmark` components in `src/components/brand/` are the designer's
live SVG/type versions; the raster assets above follow the same mark and
lockup, simplified for icon use.

## 7. Fonts and licences

### 7.1 Vendored files

Twelve WOFF2 files, 306 KiB total, self-hosted in `public/fonts/` and
referenced by `src/styles/fonts.css`. No runtime request ever leaves the site
for a font.

| Family               | Files                                                                        | Styles / subsets                                              | Licence                   |
| -------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------- |
| **Playfair Display** | `playfair-display-{cyrillic,latin}-{400,500,700,italic-400}.woff2` (8 files) | 400, 500, 700 normal + 400 italic; Cyrillic and Latin subsets | SIL Open Font License 1.1 |
| **Golos Text**       | `golos-text-{cyrillic,latin}.woff2` (2 files)                                | Variable weight 400–900; Cyrillic and Latin subsets           | SIL Open Font License 1.1 |
| **JetBrains Mono**   | `jetbrains-mono-{cyrillic,latin}.woff2` (2 files)                            | Variable weight 400–700; Cyrillic and Latin subsets           | SIL Open Font License 1.1 |

`scripts/fetch-fonts.py` downloads these from Google Fonts, verifies them and
vendors the licence notices:

- Every file is a real WOFF2 (`wOF2` signature) and non-trivial in size.
- Each subset was decoded with `fonttools` + `brotli` and checked for the glyphs
  the site sets: the Cyrillic files contain the full Cyrillic alphabet
  including Belarusian `І/і`, `Ў/ў` and `№`; the Latin files contain
  `«» — ·` and the Latin alphabet/digits.
- Playfair Display is served by Google as a variable font, so its normal 400,
  500 and 700 Cyrillic files are byte-identical (likewise the Latin ones); the
  `font-weight` descriptor in `src/styles/fonts.css` selects the instance. This
  is intentional, and git stores the identical blobs only once.

The page layout preloads exactly four of them (display 400 Cyrillic + Latin,
body Cyrillic + Latin); `pnpm typecheck` and the layout keep those paths and the
file names in sync.

### 7.2 Licences

Playfair Display, Golos Text and JetBrains Mono are licensed under the **SIL
Open Font License, Version 1.1**, which permits use, modification, embedding
and self-hosted redistribution. The copyright notices and the complete OFL text
are vendored with the fonts as the licence requires:

- [public/fonts/OFL.txt](../../public/fonts/OFL.txt) — three copyright notices
  plus the full SIL OFL 1.1 text.
- Upstream: Google Fonts / the `google/fonts` repository
  (Playfair Display © The Playfair Display Project Authors; Golos Text © The
  Golos Text Project Authors; JetBrains Mono © The JetBrains Mono Project
  Authors).

The OFL permits bundling the fonts into a website; it does not require
attribution in the UI, and none is shown.

## 8. Reference material (not an asset)

The art-direction reference is **CANTO — Art Portfolio & E-commerce Website** by
**BY.SHIVA STUDIO**
(<https://www.behance.net/gallery/258242081/CANTO-Art-Portfolio-E-commerce-Website>).
It is credited in [README.md](README.md) and
[visual-language.md](visual-language.md). It was used **only as an
art-direction reference for the museum-catalogue language**:

- no image, font, layout or copy from the reference is used as an asset;
- the reference screenshots are stored only in the git-ignored
  `.cache/reference/` and are never committed or served;
- all photography on the site is the company's own (see [§2](#2-provenance)).

## 9. Owner follow-up and known limitations

What the site owner (Тавкор Плюс) should still provide:

1. **Written confirmation** that the company's own project photography may be
   republished on the new site, and that the selected plates are acceptable
   (some show staff or cars incidentally).
2. **Original or professional photography**, especially: finished fuel stations
   shot in good light (dusk/golden hour), the grain complex, the EV charging
   hubs, the production base and the fleet. The current files are
   Viber-compressed phone photos and this is the main quality ceiling of the
   catalogue.
3. **Preferred covers and captions** — object names, dates or equipment details
   the company wants shown; captions currently come from the localized project
   titles and facts, not from photo metadata.
4. **Any removal request** — if a photo shows a person or object that must not
   be published, it can be dropped quickly (see replacement procedure below).

Known limitations, recorded honestly:

- **`azs-3-minsk` cover is 900×495** — the only finished exterior photo
  published on that project page; other shots are construction or ceremony
  photos. It is the softest cover in the catalogue and the first candidate for
  replacement.
- **`ev-volkovysk-pankova`** has thin, low-resolution material (finished charger
  photos are 782 px wide); the cover was cropped from a 1200×1600 shot.
- **A few galleries are construction-process images** (press foundation, grain
  complex, dormitory). That is intentional: the source pages document the work,
  and the galleries are the honest record behind the finished covers.
- **Phone-photo quality varies** — overcast skies, low light and mixed white
  balance. The offline grade unifies tone; it cannot restore lost detail.
- **Image budget headroom is small** — 29.75 MB of the ~30 MB budget. New
  plates require pruning or a global quality reduction in the script.
- **The hero needs an ink scrim** for paper-white type over a photographic sky,
  per [visual-language.md §6](visual-language.md); the paper-hero fallback
  exists if it does not read well.

Replacement procedure (records stay reproducible): add the new source URL to
`docs/content/source-images.json`, point the plate at it in
`docs/content/image-selection.json` (optionally with a `crop`), run
`python3 scripts/fetch-images.py --force`, then `pnpm typecheck` and update this
file. Never edit `src/content/media.ts` by hand — it is generated.

## 10. Audit trail

| Date       | Event                                                                                                                            |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-10 | Source pages crawled: 694 URLs across 22 project pages (693 stills + 1 video), inventoried in `docs/content/source-images.json`. |
| 2026-12-10 | 693 stills downloaded and reviewed on 44 contact sheets; 113 plates selected.                                                    |
| 2026-12-10 | Grade + export: 226 WebP files in `public/images/`; manifest and `media.ts` generated.                                           |
| 2026-12-10 | Fonts vendored and verified (12 WOFF2 + `OFL.txt`, 306 KiB).                                                                     |
| 2026-12-10 | Brand rasters generated (favicon, 512/180 icons, 3 locale OG cards).                                                             |
| 2026-12-10 | Verified: `fetch-images.py --check` (226 files, 29.75 MB, all checks pass) and `pnpm typecheck` (clean).                         |
