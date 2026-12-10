# Accessibility

Status: implemented (verified in the launch QA report)
Owner: frontend
Related: [visual-language](visual-language.md) · [../design/visual-language.md](../design/visual-language.md)

Target: **WCAG 2.1 AA** on every route and locale, with a keyboard-complete
experience and no reliance on JavaScript for reading content.

## Structure

- Exactly one `h1` per page; headings descend in order (`h1 → h2 → h3`).
- Semantic landmarks: `header`, `nav` (labelled), `main#main`, `footer`.
- Skip link to `#main` is the first focusable element on every page.
- Lists are real lists; project facts use description semantics (`dl` or a
  table-like structure with visible labels).

## Keyboard and focus

- Every interactive element is reachable and operable by keyboard.
- Visible `:focus-visible` ring with sufficient contrast on paper and dark
  surfaces.
- The mobile menu: closed state is `inert`/hidden, Escape closes it, focus returns
  to the toggle; the toggle exposes `aria-expanded` and an accessible label.
- The projects category filter: buttons or radios with `aria-pressed`/
  radio semantics, arrow/Tab navigation, and the filtered count announced in a
  polite live region.
- No keyboard traps; no hover-only information (captions are always present).

## Colour and type

- Text contrast ≥ 4.5:1 (body) and ≥ 3:1 (large display type and UI borders that
  convey state) against paper and dark surfaces.
- The signal-orange accent is never the only carrier of meaning: active states
  also change weight, underline or a visible label.
- Body copy ≥ 17 px at 1.55 line-height; no text in images.

## Images and motion

- Project photos have localized alt text (object title + "photograph" pattern).
  Purely decorative plates are `aria-hidden` with empty `alt`.
- Meaningful SVG has an accessible name; decorative SVG and crosshairs are
  `aria-hidden`.
- All non-essential motion is disabled under `prefers-reduced-motion: reduce`
  (reveals, image scale, smooth scroll, header transitions).
- No autoplaying video or audio; no flashing content.

## Language and documents

- `<html lang>` matches the locale on every page.
- Mixed-language proper names are wrapped in `lang` attributes only where it
  matters for pronunciation (customer legal names are proper nouns).
- The privacy page is plain HTML; no PDF-only information.
- Phone numbers are real `tel:` links with readable labels; email is `mailto:`.

## Acceptance checks

- Automated: axe-core run against home, projects hub, one project detail,
  services, about, documents, careers, contacts and 404 in three locales.
- Manual: keyboard pass through header, menu, catalogue filter, project gallery
  links and footer; focus return checked; reduced-motion pass.
- Zoom to 200 % and 390 px viewport produce no horizontal scrolling or clipped
  text.
- The QA report records the tool, date, URLs and results; a failing check blocks
  launch.
