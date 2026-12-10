# Verification reports

Every release is verified against a local production build and, after deploy,
against the production domain. Reports record only what was actually measured:
commands, environment, route matrix, measured values, defects and screenshots.

| Report                                       | Scope                                                                                                                                                            |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [2026-12-11-launch.md](2026-12-11-launch.md) | Launch verification: unit tests, typecheck/lint/i18n, 108 sitemap URLs, browser audit (14 routes × 3 locales), keyboard, overflow, accessibility and screenshots |

## Screenshots

Curated launch screenshots live in [screenshots](screenshots). They are captured
from the local production build at 1440×900 (desktop, full page) and 390×844
(mobile) with the audit script after images have decoded.

| File                                     | What it shows                                  |
| ---------------------------------------- | ---------------------------------------------- |
| `screenshots/desktop-home.jpg`           | Home, hero wordmark over the graded hero plate |
| `screenshots/desktop-projects.jpg`       | Projects catalogue, filters and first rows     |
| `screenshots/desktop-project-detail.jpg` | Project detail: cover, passport, gallery       |
| `screenshots/desktop-services.jpg`       | Services index                                 |
| `screenshots/desktop-about.jpg`          | About page and timeline                        |
| `screenshots/desktop-careers.jpg`        | Careers page and open roles                    |
| `screenshots/mobile-home.jpg`            | Home at 390 px                                 |
| `screenshots/mobile-projects.jpg`        | Catalogue at 390 px                            |
| `screenshots/mobile-menu.jpg`            | Mobile menu open, paper drawer                 |

## How to reproduce

```bash
pnpm install
pnpm check                 # typecheck, lint, i18n parity, unit tests
pnpm build
pnpm start -p 3456         # in one terminal

# in another terminal
node scripts/qa/browser-audit.mjs --base http://127.0.0.1:3456 \
  --out docs/qa/screenshots
```

The audit writes a machine-readable report to `docs/qa/browser-audit.json` next
to the screenshot directory and exits non-zero if any check fails. It talks to
headless Chrome over the DevTools protocol; there are no extra npm dependencies.
Native lazy images need focus emulation in headless Chrome — the script enables
it and scrolls the page before asserting on images, so screenshots and image
checks reflect what a real browser renders.

## Known caveats

- The audit runs against a **local** production build. Canonical URLs, hreflang
  and OG URLs are production-host URLs by design (`src/lib/site.ts`), so those
  checks read the production host even locally.
- Next.js 16.4.6 serves the localized not-found page with the correct HTTP 404
  status but the raw initial HTML shell is Next's English error document in some
  cases; the hydrated page is the localized 404. Recorded in the launch report.
- Screenshots are capped at 6000 px height for size; very long pages are
  truncated at the cap (the cap is noted in the report if it applies).
