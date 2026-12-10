# ADR 0008 — Source-data strategy and the Instagram question

Status: accepted (2026-12-10)
Related: [source data](../content/source-data.md) · [content policy](../specs/content-policy.md)

## Context

The brief asked to take the company's existing data from its website and, if
useful, from its Instagram through the studio's Composio MCP account, then
improve structure, design and text. The source site is a small WordPress site
with five pages and 22 project pages; the company also has public registry
entries (BSCA accreditation, state employment portal) and directory listings.

## Decision

- **Primary source**: `tavkor.by` (home, about, certificates, projects, careers,
  contacts) and its 22 project detail pages, retrieved on 2026-12-10. All
  project titles, customers, years and photography come from there.
- **Secondary sources** for verified facts only: the BSCA accreditation registry
  (`BY/112 2.5555`) for legal address, UNP, registration date, director and
  laboratory scope; the state employment portal for the industry, website and
  11 vacancies cross-check; OpenStreetMap/Nominatim for approximate office
  coordinates; spravbiz.ru for cross-checking (its outdated address and hours
  were rejected).
- **Instagram**: no official account exists. Composio/ScrapeCreators profile
  probes for `tavkor_plus` and `tavkorplus` returned 404, and the only Instagram
  mentions are third-party regional accounts reposting the company's job ads.
  The plan therefore does not include Instagram content, and the site links only
  the channels the company itself publishes.
- **Rejected sources**: directory reviews/ratings, press mentions (recorded but
  not reproduced), any invented project facts. The company's WordPress content
  is improved editorially but never contradicted on facts.

## Consequences

- The catalogue contains exactly the 22 objects the company publishes, each
  traceable to a source URL recorded in `docs/content/source-data.md`.
- 694 source photos are available for the media pipeline; attribution is
  documented in [image credits](../design/image-credits.md).
- Some information a richer source might provide (employees, deadlines,
  equipment counts) is deliberately absent — better absent than invented.
- If the company later supplies an official Instagram or price list, the
  content policy and this ADR are updated before publishing it.

## Alternatives considered

- **Scrape Instagram anyway** — no official account, and third-party reposts are
  not a legitimate source for company content.
- **Keep the source site's copy verbatim** — the brief explicitly asks for
  better structure, design and text; the facts are preserved instead.
- **Use only the source site** — registries provide the legal identity and
  laboratory scope the site needs and are more reliable.
