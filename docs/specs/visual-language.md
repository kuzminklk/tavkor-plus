# Visual language (specification)

Status: implemented
Owner: designer
Related: [../design/brief.md](../design/brief.md) · [../design/visual-language.md](../design/visual-language.md) · [../design/typography.md](../design/typography.md) · [accessibility](accessibility.md)

The site is an editorial **catalogue of built objects** — «Каталог
построенного» / The Built Catalogue. It adapts the museum-catalogue language of
the CANTO art-portfolio reference to real construction photography, without
copying its assets, layouts or copy.

## Required properties

- **Palette**: warm paper `--bg`, raised paper, ink, one near-black dark room,
  and one brand-red accent — the company's own — used as an editorial spice, with
  the brand black for the deepest surfaces. No gradients, no glow, no soft
  shadows, no second hue family.
- **Typography**: Playfair Display (Cyrillic Didone) for display and the
  monumental wordmark; Golos Text for body/UI; JetBrains Mono for labels,
  catalogue numbers, captions and metadata. Self-hosted WOFF2 subsets only.
- **Grid**: 12-column fluid grid, asymmetric plates, 1 px rules, registration
  crosshairs, catalogue indices `01`–`22`, plate frames with paper mats and
  captions in mono.
- **Imagery**: the company's own documentary photography, consistently graded,
  locally committed WebP with large + small variants; no stock or AI imagery.
- **Motion**: reveals, image scale, underline draw only; `prefers-reduced-motion`
  disables them.
- **Voice of the interface**: sparse, precise, technical captions; huge
  whitespace; one primary action per view.

## Token and component contract

- All colours, type sizes, spacing and motion live in `src/styles/tokens.css`.
- Shared primitives live in `src/styles/components.css`; section styles are CSS
  Modules and consume tokens only.
- Brand: `Logo` (mark + wordmark lockup), `Mark` (stylized skyline monogram) and
  `Wordmark` (type lockup with the red «ПЛЮС» coda) in
  `src/components/brand/`; the plate/caption grammar lives in
  `src/components/ui/Plate.tsx`.
- Pages reuse `PageHero`, `SectionHeading`, `Plate`, `ArrowLink`, `Stat`,
  `Reveal`; no page invents its own button, label or caption style.

## Acceptance criteria

- No raw hex values outside `src/styles/tokens.css` and generated assets.
- Every page reads as the same catalogue: plate + caption grammar, index numbers,
  paper/dark-room rhythm, mono metadata.
- The wordmark is type, not a raster image; it scales from 390 px to 1600 px
  without clipping.
- Mobile keeps the editorial structure (asymmetry, captions, indices) rather
  than collapsing into a generic card stack.
- Contrast and focus requirements in [accessibility](accessibility.md) are met.
- No external requests: fonts, images and scripts are local.
