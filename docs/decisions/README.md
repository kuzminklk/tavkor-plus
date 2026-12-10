# Architecture decision records

Each ADR records a decision that is costly to reverse: context, the decision
itself, its consequences and the alternatives that were rejected. ADRs are
immutable once accepted; a later decision supersedes an earlier one with a new
record and an explicit link.

| ADR                                                       | Decision                                                               | Status   |
| --------------------------------------------------------- | ---------------------------------------------------------------------- | -------- |
| [0001](0001-nextjs-app-router.md)                         | Next.js App Router with static rendering                               | accepted |
| [0002](0002-three-locales-and-message-catalogues.md)      | Three locales; RU source catalogue with mirrored BE/EN                 | accepted |
| [0003](0003-built-catalogue-visual-language.md)           | The Built Catalogue visual language (CANTO-inspired adaptation)        | accepted |
| [0004](0004-documentary-photography-from-company-site.md) | Documentary photography from the company's own published project pages | accepted |
| [0005](0005-static-site-no-backend.md)                    | Static multi-page site, no backend, no cookies, no analytics           | accepted |
| [0006](0006-zero-runtime-dependencies.md)                 | Zero runtime dependencies and self-hosted assets                       | accepted |
| [0007](0007-vercel-git-integration.md)                    | Vercel deployment through the GitHub integration                       | accepted |
| [0008](0008-source-data-and-instagram.md)                 | Source-data strategy and the absent official Instagram                 | accepted |

## Writing an ADR

Copy [_template.md](_template.md), number it sequentially, keep it short and
opinionated, and add a row above. When a decision changes, do not edit the old
record — write a new one and mark the old one `superseded by NNNN`.
