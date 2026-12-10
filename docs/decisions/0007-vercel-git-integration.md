# ADR 0007 — Vercel deployment via Git integration

Status: accepted (2026-12-10)
Related: [deployment runbook](../ops/vercel-deployment.md) · [qa report](../qa/README.md)

## Context

The studio deploys every client site on Vercel under the shared team
`kuzminklk-projects`, with GitHub as the source of truth. The project needs a
public production URL and a repeatable release procedure. The shared Vercel
session token is known to hit a TOTP challenge for sensitive actions such as
CLI production deploys.

## Decision

- Create a standalone public GitHub repository `kuzminklk/tavkor-plus` with
  `main` as the production branch.
- Create the Vercel project `tavkor-plus` in team `kuzminklk-projects`, import
  the repository through the Vercel GitHub integration and deploy production on
  every push to `main`.
- No deploy hook and no environment variables: the site is static and needs no
  secrets at build time. The canonical host resolves from the Vercel environment
  in `src/lib/site.ts`.
- Deploy only after `pnpm check` and `pnpm build` pass locally and the browser
  audit records a clean result.

## Consequences

- Releases are `git push`; previews come from branches.
- Rollback is a Git revert or promoting a previous immutable deployment.
- The shared token remains a read/manage credential only; no attempt is made to
  bypass the TOTP challenge.

## Alternatives considered

- **CLI production deploys** — blocked by the shared credential's TOTP
  challenge; fragile.
- **Deploy hooks** — an extra secret to manage for no real gain over Git
  integration.
- **Netlify/Cloudflare Pages** — the studio's accounts and runbooks are on
  Vercel.
