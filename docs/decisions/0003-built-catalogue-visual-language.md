# ADR 0003 — The Built Catalogue visual language

Status: accepted (2026-12-10); brand mark and accent palette amended by [ADR 0009](0009-brand-mark-black-red-spice.md)
Related: [design brief](../design/brief.md) · [visual language spec](../specs/visual-language.md) · [design docs](../design/visual-language.md)

## Context

The company's existing site is a generic WordPress template whose photography is
phone snapshots of construction sites. The brand needs to feel like a serious
general contractor — engineering, precision, institutions, large objects — and
must look credible next to the company's industrial customers. The requested
reference is the CANTO art-portfolio concept (Behance, BY.SHIVA STUDIO): a
museum catalogue with a monumental serif wordmark standing inside a full-bleed
artwork.

## Decision

Adapt the museum-catalogue grammar to a **catalogue of built objects**:

- treat each project as an exhibit with a plate, index number, caption and
  facts;
- a monumental Cyrillic Didone wordmark («ТАВКОР») over documentary photography;
- warm paper, ink, one dark exhibition room and a single signal-orange accent
  used as an editorial marker;
- consistent warm, slightly desaturated grade so the documentary photos read as
  one archive;
- no other hues in the UI, no gradients, no glow, no card UI, no stock polish.

The visual system lives in `src/styles/*`; the direction and its reference are
documented in [docs/design](../design/README.md).

## Consequences

- The design differentiates from local construction sites, which are mostly
  template catalogues with stock photos.
- The documentary photography becomes an asset rather than a liability: grading
  and framing turn phone photos into an archive.
- The typography carries the brand, so fonts must be self-hosted, subset and
  licensed (SIL OFL).
- The art direction is opinionated; new pages must reuse the plate/caption
  grammar and tokens instead of inventing components.

## Alternatives considered

- **Corporate blue/steel construction template** — credible but generic and
  indistinguishable from competitors.
- **Full photo-led hero** without typographic intervention — the source
  photography is not strong enough to carry it.
- **Stock construction photography** — forbidden by the content policy and
  dishonest for a company whose objects are public.

## Reference honesty

CANTO is used only as an art-direction reference; no assets, layouts or copy are
reused. Credit is recorded in [design credits](../design/README.md) and
[image credits](../design/image-credits.md).
