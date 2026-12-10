# ADR 0006 — Zero runtime dependencies and self-hosted assets

Status: accepted (2026-12-10)
Related: [visual language spec](../specs/visual-language.md) · [design docs](../design/typography.md) · [ADR 0003](0003-built-catalogue-visual-language.md)

## Context

The studio's sibling projects follow strict constraints: performance budgets,
privacy, no CDN fonts, no UI frameworks, no analytics. The catalogue is
image-heavy; every extra runtime dependency is a cost and a maintenance risk.

## Decision

- **Styling**: hand-written CSS Modules and CSS custom properties. No Tailwind,
  no UI kit, no CSS-in-JS runtime.
- **Interaction**: small client components only (header/menu, filter, reveal).
  No animation libraries, no carousel libraries, no icon packages.
- **Fonts**: Playfair Display, Golos Text and JetBrains Mono, self-hosted WOFF2
  subsets in `public/fonts`, vendored by `scripts/fetch-fonts.py`.
- **Images**: local WebP, pre-sized, with intrinsic dimensions; no image CDN, no
  external image references.
- **Scripts**: Python/Pillow and Node scripts reproduce all generated assets.

## Consequences

- The runtime dependency set is Next.js, React and next-intl only.
- The visual system must be maintained by the studio itself; that is the
  intended trade-off (the design is the differentiator).
- Font and image assets add repository weight (bounded: images < 30 MB, fonts
  < 1 MB) but remove runtime requests.

## Alternatives considered

- **Tailwind** — faster to write but produces a generic look and diverges from
  the studio's documented conventions.
- **Google Fonts CDN** — third-party request, privacy and availability risk.
- **Framer Motion** — the motion budget is small enough for CSS plus a 20-line
  IntersectionObserver component.
