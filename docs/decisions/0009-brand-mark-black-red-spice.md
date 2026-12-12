# ADR 0009 — Brand mark: stylized original monogram, black and red spice

Status: accepted (2026-12-12)
Related: [ADR 0003](0003-built-catalogue-visual-language.md) · [design brief](../design/brief.md) · [visual language](../design/visual-language.md) · [image credits](../design/image-credits.md)

## Context

The first release used a plumb-line crosshair as the brand mark — a clean
surveyor's device, but not the company's own mark. The client asked to bring the
logo closer to the original «Тавкор Плюс» logo while making it more stylized,
and to add a little black and red to the visual design "like a spice to a good
dish".

The company's original logo (published in the header of `tavkor.by`) is a
monogram of four white tower slabs with bevelled/slanted rooftops and small red
slots at their base, above the word «ТАВКОР ПЛЮС» set entirely in a pure red
sans, with a thin rule separating mark and wordmark. The favicon is the same
monogram inverted on a black disc.

## Decision

- **Mark.** Replace the plumb crosshair with a stylized reading of the original
  skyline monogram: three ink slabs of ascending height with bevelled rooftops,
  two red slots, one hairline ground (`Mark`, 32×32 geometry). It keeps the
  original's grammar — towers, slants, red gaps, black/white — but reduces it to
  the catalogue's stricter geometric language.
- **Lockup.** A `Logo` component locks the mark to the existing Playfair Display
  «ТАВКОР» wordmark, with the «ПЛЮС» coda returned to the company's red
  (`--accent-ink` on paper, `--accent-lift` on the black room). This is the
  closest, most stylized reading of the original red wordmark inside the
  catalogue's Didone voice.
- **Palette spice.** The signal-orange accent is retired. The single UI accent
  becomes the company's red: `--accent #E30613`, `--accent-ink #A80910` for
  small text on paper (AA), `--accent-lift #FF4B45` on the black room (AA). Pure
  brand black `--black #0B0A09` becomes the dark room and the footer colophon
  bar. A black-and-red `.rule--brand` becomes the signature device: under the
  header (1 px black), above the footer and in the OG cards. The red appears on
  catalogue indices, the «ПЛЮС» coda, active navigation, filter selection,
  focus/hover underlines and the footer colophon — always as a spice, never as a
  second palette.
- **Brand assets.** Favicon, app icons and OG cards are regenerated from the new
  mark by `scripts/generate-brand-assets.py`: paper monogram on the brand black
  for icons, red coda and brand rule on the paper OG cards.

## Consequences

- The site finally carries the company's own identity (skyline monogram + red)
  rather than a neutral studio mark, while staying inside the Built Catalogue
  system.
- One accent remains; black gains one more institutional surface (the footer
  colophon). No gradients, no second hue family.
- The mark is simpler than the original (3 slabs vs 4), so it stays legible at
  16 px in a tab, but it is recognisably the same idea.
- Existing screenshots and design docs were updated; the launch QA was re-run
  for the changed pages.

## Alternatives considered

- **Reuse the original SVG verbatim** — off-system: it carries a red sans
  wordmark and detailed slabs that fight the Didone catalogue language, and it
  is not licensed for unmodified reuse as a new website asset.
- **Keep the plumb crosshair** — clean, but says "surveyor", not "Тавкор Плюс".
- **Add red as a second full accent alongside orange** — two competing hues;
  fails the one-accent discipline and looks decorative rather than branded.
- **Red-only logo on paper** — the pure original red fails AA as small text; the
  red coda + ink wordmark keeps the brand note while staying readable.
