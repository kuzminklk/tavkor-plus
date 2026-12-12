# Vercel deployment runbook

Operational runbook for publishing the Tavkor Plus site on Vercel from the
standalone GitHub repository. It contains **no secret values** — credentials live
outside the repository (see [Authentication](#authentication)).

- **Repository:** <https://github.com/kuzminklk/tavkor-plus> (public, default
  branch `main`)
- **Clone URLs:** `https://github.com/kuzminklk/tavkor-plus.git` —
  `git@github.com:kuzminklk/tavkor-plus.git` (SSH)
- **Vercel account:** `kuzminklk`, scope/team: `kuzminklk-projects`
  (`team_eKHdlzyIpIXyna81thEhuUi0`)
- **Project name:** `tavkor-plus` (`prj_99VXxisqHL2avgRZDLi53DGay6wB`)
- **App root:** the repository root (`./`). The parent monorepo path
  `web/tavkor` is **not** a Vercel root directory.
- **Framework / runtime:** Next.js preset, Node.js **24.x**.
- **Environment variables:** none required — no backend, analytics or
  third-party scripts.
- **Deployment path:** Git integration — a push to `main` triggers a production
  build.
- **Production URL:** <https://tavkor-plus.vercel.app>

## Launch status

**Launched 2026-12-11 (Europe/Minsk).** The repository is pushed to `main`,
imported into Vercel in team `kuzminklk-projects` and connected through the Git
integration: every push to `main` builds production. The verified application
deployment is `dpl_Fav4p7v7wwHXKteKicXwH6T73XJy` (**READY**, target
`production`, commit `612d42c`, branch `main`). A later docs-only commit (this
runbook together with the QA report) triggers one more production build of the
**same application code**, so the verified deployment above remains the
application baseline.

| Item                | Status                                                                                       |
| ------------------- | -------------------------------------------------------------------------------------------- |
| GitHub repository   | <https://github.com/kuzminklk/tavkor-plus> (public, default branch `main`) — created         |
| Vercel project      | `tavkor-plus`, team `kuzminklk-projects`, id `prj_99VXxisqHL2avgRZDLi53DGay6wB` — created    |
| Node.js version     | 24.x configured on the project                                                               |
| Git integration     | connected to `kuzminklk/tavkor-plus`; production branch `main`; every push builds production |
| Verified deployment | `dpl_Fav4p7v7wwHXKteKicXwH6T73XJy` — `READY`, target `production`, commit `612d42c` (`main`) |
| Deploy hook         | none configured — Git integration is the only deployment path                                |
| Production URL      | **<https://tavkor-plus.vercel.app>** — canonical production domain (project alias)           |

## Launch verification (2026-12-11)

Measured against the production domain, Europe/Minsk:

| Check             | Result                                                                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Root redirect     | `/` → `307 https://tavkor-plus.vercel.app/ru`                                                                                            |
| Route matrix      | **42/42 sampled URLs return `200`** (`ru`, `be`, `en` × 8 static routes + 3 project detail + 3 service detail)                           |
| Unknown route     | returns HTTP `404` (raw-HTML caveat recorded in the QA report)                                                                           |
| Locale shell      | correct `<html lang>` per locale; exactly one `<h1>` per page                                                                            |
| Metadata          | localized `<title>` and description; canonical and `hreflang` alternates on the production host                                          |
| Sitemap           | `sitemap.xml` lists **108 URLs** with language alternates                                                                                |
| robots.txt        | allows all crawling and references the sitemap                                                                                           |
| Open Graph images | `/og/{ru,be,en}.png` return `200 image/png`                                                                                              |
| Security headers  | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` set |
| Structured data   | `GeneralContractor` JSON-LD with both offices, UNP, phone and geo                                                                        |

Full browser-level QA evidence (screenshots, keyboard, overflow, accessibility
checks) lives in [docs/qa/2026-12-11-launch.md](../qa/2026-12-11-launch.md).

## Post-launch deployments

| Date       | Change                                                                                    | Deployment                         | Status  |
| ---------- | ----------------------------------------------------------------------------------------- | ---------------------------------- | ------- |
| 2026-12-12 | Brand iteration: stylized original monogram, red spice, black colophon (commit `5d58e52`) | `dpl_2VrgqYoxWQMa41bZnpjds2uoyQ7K` | `READY` |

Both the launch deployment and the brand iteration are production deployments of
this project; the Git integration redeploys on every push to `main`. The brand
iteration changed visuals and generated assets only — no content, routes or
infrastructure — and was re-verified with the full check suite and the browser
audit (see the post-launch section of the [QA report](../qa/2026-12-11-launch.md)).

## Project settings

| Setting               | Value                                                                    |
| --------------------- | ------------------------------------------------------------------------ |
| Team / scope          | `kuzminklk-projects`                                                     |
| Project name          | `tavkor-plus`                                                            |
| Framework preset      | **Next.js** (auto-detected)                                              |
| Root Directory        | **`./`** — the repository is the app                                     |
| Build Command         | `pnpm build` (auto-detected)                                             |
| Install Command       | `pnpm install` (auto-detected from `pnpm-lock.yaml` + `packageManager`)  |
| Output Directory      | `.next` (Next.js default, leave empty)                                   |
| Node.js Version       | **24.x**                                                                 |
| Production Branch     | `main`                                                                   |
| Environment Variables | **none required**                                                        |
| Domains               | `tavkor-plus.vercel.app` (canonical; a custom domain can be added later) |

### Canonical host

`src/lib/site.ts` resolves the site URL from `NEXT_PUBLIC_SITE_URL` when set,
otherwise from the Vercel build environment (`VERCEL_PROJECT_PRODUCTION_URL` /
`VERCEL_URL`), otherwise `https://tavkor-plus.vercel.app`. Canonical links,
`hreflang` and `og:url` therefore follow the production domain with no code
change. To pin a domain explicitly, set `NEXT_PUBLIC_SITE_URL` in Project →
Settings → Environment Variables and redeploy.

## Authentication

### Token

- **Path:** `~/.config/digital-belarus/vercel-token` — outside the repository,
  directory mode `700`, file mode `600`. The path may be referenced in
  documentation; the value must never be printed, pasted, logged or committed.
- **Scope:** account `kuzminklk` with access to team `kuzminklk-projects`.
- **Read/manage calls** (`whoami`, `list`, `inspect`, REST project calls) work
  with this token. **CLI production deployments** may answer
  `Challenge required` (TOTP) for the shared session credential — do not retry
  or bypass; deploy through the Git integration instead.

## First deploy (procedure)

1. Verify locally:

    ```bash
    pnpm check
    pnpm build
    ```

2. Push `main`:

    ```bash
    git push -u origin main
    ```

3. Connect the repository to the Vercel project through the GitHub integration
   (dashboard: Project → Settings → Git, or the REST API), with production
   branch `main` and root directory `./`.

4. Every push to `main` then produces a production deployment. Wait for it to
   reach `READY` and run [post-deploy verification](#post-deploy-verification).

## Post-deploy verification

```bash
# redirect: / -> /ru (302/307)
curl -sS -o /dev/null -w "/ -> %{http_code} %{redirect_url}\n" https://tavkor-plus.vercel.app/

# all locales × all routes must return 200
for locale in ru be en; do
  for route in "" "/projects" "/services" "/about" "/documents" "/careers" "/contacts" "/privacy"; do
    curl -sS -o /dev/null -w "/$locale$route -> %{http_code}\n" \
      "https://tavkor-plus.vercel.app/$locale$route"
  done
done

# locale shell, title, canonical and hreflang
curl -sS https://tavkor-plus.vercel.app/ru | grep -oE '<html lang="[^"]+"'
curl -sS https://tavkor-plus.vercel.app/ru | grep -oE '<title>[^<]+' | head -1
curl -sS https://tavkor-plus.vercel.app/ru | grep -oE '<link rel="canonical"[^>]*>'
curl -sS https://tavkor-plus.vercel.app/ru | grep -oE '<link rel="alternate"[^>]*hreflang[^>]*>' | head -5

# sitemap and robots
curl -sS https://tavkor-plus.vercel.app/sitemap.xml | grep -c '<loc>'
curl -sS https://tavkor-plus.vercel.app/robots.txt
```

Also verify a project detail page, a service detail page, the Open Graph images
(`/og/{ru,be,en}.png`), the unknown-route 404 and that no console errors appear
in a browser pass. Results belong in the launch QA report:
[docs/qa](../qa/README.md).

## Rollback

Rollback paths are a Git revert on `main` (the Git integration rebuilds and
promotes the reverted state) or promoting a previous immutable `READY`
deployment in the dashboard (Project → Deployments → ⋯ → Promote to Production).

### Git-based revert

```bash
git revert <commit-sha>
git push origin main
```

The Git integration builds and promotes the reverted state as a new production
deployment.

## Troubleshooting

| Symptom                                      | Cause / fix                                                                                      |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `No framework detected`                      | Set Framework Preset to **Next.js** in Project → Settings → Build & Development.                 |
| Install fails / lockfile mismatch            | Commit `pnpm-lock.yaml`; Vercel must use pnpm (detected from `packageManager`).                  |
| Build uses Node < 20.9                       | Project → Settings → General → Node.js Version → **24.x**, then redeploy.                        |
| `next-intl` plugin resolution error          | `src/i18n/request.ts` must exist and be committed — `next.config.ts` references it.              |
| Push to `main` does not trigger a deployment | Check the Git integration's production branch is `main` and the commit is on `main`.             |
| Canonical URLs point at `localhost`          | The build ran without Vercel env; verify the deployment was built on Vercel.                     |
| Old content after a deploy                   | Check the deployment's commit SHA; a failed build keeps the previous production deployment live. |

## Security rules

- Never commit `VERCEL_TOKEN`, the Vercel CLI auth file, `.env*`, a deploy hook
  URL or the contents of `~/.config/digital-belarus/`.
- The site needs no environment variables, stores no user data and sets no
  cookies; do not add secrets to the Vercel project "just in case".
- Keep `main` deployable: run `pnpm check` and `pnpm build` locally before
  pushing.
- Deployment is not allowed to change content policy: no analytics snippets, no
  third-party scripts, no external font/request sources may be added "for the
  deploy".
