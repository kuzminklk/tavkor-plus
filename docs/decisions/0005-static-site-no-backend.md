# ADR 0005 — Static multi-page site with no backend

Status: accepted (2026-12-10)
Related: [contact flow](../specs/contact-flow.md) · [site structure](../specs/site-structure.md) · [ADR 0001](0001-nextjs-app-router.md)

## Context

A construction company's website needs to present projects, services and
contacts. The company has no e-commerce, no customer portal and no content team.
Its customers contact it by phone and email; candidates call HR. The source site
uses a WordPress contact form but the new scope explicitly avoids storing
personal data.

## Decision

Build a **fully static multi-page site**:

- no backend, no database, no server actions, no API routes;
- no cookies, no analytics, no third-party scripts, no embeds;
- enquiries via `tel:`, `mailto:` and map deep links;
- the only client JavaScript is the header/mobile menu, the projects category
  filter and the reveal-on-scroll wrapper.

## Consequences

- Nothing to secure, patch or pay for beyond static hosting.
- No cookie banner and no privacy risk from analytics.
- The privacy page can honestly state that no data is collected.
- The company cannot receive structured enquiries from the site; a future lead
  form would need a documented serverless endpoint and a privacy update.

## Alternatives considered

- **Serverless contact form (Telegram/email relay)** — useful but out of scope;
  documented as a follow-up, requires a data policy change and an ADR.
- **Keep the WordPress site** — the current design and content quality are the
  reason for the rebuild.
- **Analytics** — declined: no consent banner, no third-party requests.
