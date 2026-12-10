# ADR 0004 — Documentary photography from the company's own site

Status: accepted (2026-12-10)
Related: [image credits](../design/image-credits.md) · [content policy](../specs/content-policy.md) · [design brief](../design/brief.md)

## Context

A construction catalogue needs imagery. Options were professional photo
production (not available in this scope), stock photography, AI-generated
imagery, or the company's own published photography. The source site publishes
694 project photos across its 22 project pages — phone shots taken between 2017
and 2026, visually uneven but authentic and showing the actual objects.

## Decision

Use **only the company's own documentary photography** taken from its public
project pages on `tavkor.by`, downloaded on 2026-12-10 and committed locally as
graded WebP:

- one cover + 3–5 gallery plates per project, plus editorial plates;
- a consistent offline grade (warm, slightly desaturated, paper-black point) to
  unify the archive;
- large (≤2000 px) and small (≤900 px) variants with intrinsic dimensions;
- no hotlinking, no stock, no AI generation, no people's faces in focus.

Whenever the company provides professional originals, they replace the selected
plates through the same manifest and script.

## Consequences

- Honest imagery that matches the content policy: every photo is a real object
  by the contractor.
- Visual consistency is achieved by grading and framing rather than by the
  source quality.
- Some sections (hero) depend on a small number of strong photos; the design has
  a paper-hero fallback if a full-bleed plate weakens the page.
- The selection and the grade are reproducible via
  `docs/content/image-selection.json` and `scripts/fetch-images.py`.

## Alternatives considered

- **Stock photography** — dishonest for a project catalogue, explicitly
  forbidden by the studio's conventions.
- **AI-generated construction imagery** — forbidden by convention and
  misleading for a contractor.
- **No photography, pure typography** — loses the catalogue's core evidence.

## Follow-up

Ask the company for original photo sets (especially finished stations shot in
good light) and permissions; document the replacement in image credits.
