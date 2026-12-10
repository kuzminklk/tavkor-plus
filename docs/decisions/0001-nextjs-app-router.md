# ADR 0001 — Next.js App Router for the site

Status: accepted (2026-12-10)
Related: [0002](0002-three-locales-and-message-catalogues.md) · [0005](0005-static-site-no-backend.md) · [0006](0006-zero-runtime-dependencies.md)

## Context

The client needs a public, fast, statically rendered corporate catalogue: 111
localized pages (9 static routes + 22 projects + 6 services, ×3 locales), real
photography, SEO metadata and no interactive backend. It will be maintained by a
small studio and deployed to Vercel, alongside sibling projects that already use
the same stack.

## Decision

Use **Next.js 16 App Router with React 19 and TypeScript strict**, statically
rendered (SSG) with no required runtime dependencies beyond the Next.js server
that Vercel provides. Data is compile-time content (TypeScript modules + JSON
message catalogues), not a CMS.

## Consequences

- Static HTML for every route and locale, good Lighthouse scores and simple
  caching.
- App Router layouts give the shared chrome, metadata and next-intl integration
  in one place.
- TypeScript content modules make project/service facts typed and testable.
- Non-trivial React knowledge required from maintainers; content edits mean a
  commit, not a dashboard. Acceptable for the current volume (22 objects).

## Alternatives considered

- **Astro** — excellent static output, but the studio's shared conventions,
  components, media pipeline and deployment knowledge are Next.js-based.
- **WordPress / headless CMS** — the source site is WordPress and its content
  quality is part of the problem; a CMS adds hosting, security and cost without
  a real editorial team.
- **Vite SPA** — worse SEO and no server rendering for the catalogue.

## Related

The site keeps the source `tavkor.by` project pages as the factual reference and
does not mirror their WordPress structure (see [ADR 0004](0004-documentary-photography-from-company-site.md)).
