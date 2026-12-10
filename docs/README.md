# Documentation

Working documentation for the Tavkor Plus website. It covers what the site must
do, why it is built the way it is, how it looks, where the facts come from, how
it is deployed and how it was verified.

| Folder                 | Contents                                                        |
| ---------------------- | --------------------------------------------------------------- |
| [specs](specs)         | Feature specifications and acceptance criteria                  |
| [decisions](decisions) | Architecture decision records (context, decision, consequences) |
| [design](design)       | Visual language, typography, plate system, image credits        |
| [content](content)     | Company facts, sources, translation policy and glossary         |
| [ops](ops)             | Vercel deployment runbook                                       |
| [qa](qa)               | Verification reports and production screenshots                 |

Documentation is written in English. User-facing copy lives in
[`messages`](../messages). Start with [../AGENTS.md](../AGENTS.md) for
day-to-day conventions.

## Reading order for a new contributor

1. [../README.md](../README.md) — what the project is and how to run it.
2. [../AGENTS.md](../AGENTS.md) — stack, commands and conventions.
3. [content/source-data.md](content/source-data.md) — the company, its objects
   and where every fact comes from.
4. [specs/site-structure.md](specs/site-structure.md) — the nine routes and how
   the site is organised.
5. [specs/i18n-and-seo.md](specs/i18n-and-seo.md) — three locales, catalogues
   and metadata.
6. [specs/visual-language.md](specs/visual-language.md) — the Built Catalogue
   direction, then the details in [design/](design/README.md).
7. [specs/content-policy.md](specs/content-policy.md) — how copy and facts are
   written.
8. [specs/contact-flow.md](specs/contact-flow.md) — phone, email and map links,
   no backend.
9. [specs/accessibility.md](specs/accessibility.md) — WCAG AA acceptance
   criteria.
10. [decisions/0001-nextjs-app-router.md](decisions/0001-nextjs-app-router.md) —
    why the stack is what it is.
11. [ops/vercel-deployment.md](ops/vercel-deployment.md) — how releases work.
12. [qa/2026-12-11-launch.md](qa/2026-12-11-launch.md) — what was verified
    before launch.

## How to add a page or change behaviour

1. Update or add a spec in [specs](specs) first — behaviour, content keys and
   acceptance criteria.
2. If the change affects the art direction, content policy or infrastructure,
   add an ADR in [decisions](decisions).
3. Implement, then extend the [QA report](qa) with the verification that proves
   the new criteria.
4. Keep every link relative and resolvable; never document planned files as if
   they already exist.
