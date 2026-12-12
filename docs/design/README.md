# Design — «Каталог построенного» / The Built Catalogue

Status: implemented (design system, 2026-12-10). Page compositions are owned by
the frontend teammates; browser QA is recorded in the launch QA report.
Owner: designer.

This folder is the visual language of the Tavkor Plus website: a museum
catalogue of built objects. Warm paper, a monumental Cyrillic Didone voice, the
brand black exhibition room, a single brand-red spice, documentary plates with
catalogue captions, registration crosshairs and very generous whitespace. The
mark is a stylized reading of the company's original skyline monogram.

Read [brief.md](brief.md) first — it is the art-direction contract. Then use
this folder as the reference while building.

## Documents

| File                                     | Contents                                                                                                                     |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| [brief.md](brief.md)                     | The original art direction: reference, palette, type, grid, page-level direction                                             |
| [visual-language.md](visual-language.md) | Implemented system: tokens, surfaces and remapping, grid, plate/caption grammar, components, motion, accessibility, do/don't |
| [typography.md](typography.md)           | Faces and licences, subsets and preloads, scale, wordmark steps, specimens, loading rules                                    |
| [image-credits.md](image-credits.md)     | Photography provenance, selection, offline grade, font licences (media owner)                                                |

Related specifications: [visual language spec](../specs/visual-language.md) ·
[accessibility spec](../specs/accessibility.md) ·
[site structure](../specs/site-structure.md) ·
[ADR 0003](../decisions/0003-built-catalogue-visual-language.md) ·
[ADR 0009](../decisions/0009-brand-mark-black-red-spice.md).

## Code map

| Path                        | Contents                                                                                        |
| --------------------------- | ----------------------------------------------------------------------------------------------- |
| `src/styles/tokens.css`     | Every colour, type size, space, motion and layer token — the only file with raw colour values   |
| `src/styles/fonts.css`      | 12 `@font-face` declarations (Cyrillic/Latin subsets) and the font stacks                       |
| `src/styles/base.css`       | Reset, document type, layout utilities, prose, skip link, focus-visible, reduced motion         |
| `src/styles/components.css` | Shared primitives: type, buttons, links, tags, plate system, dark-room surfaces, media backdrop |
| `src/components/brand/`     | `Logo` (mark + wordmark), `Mark` (skyline monogram), `Wordmark` (type lockup), `Crosshair`      |
| `src/components/ui/`        | `Reveal`, `SectionHeading`, `Plate`, `ArrowLink`, `Stat`, `PageHero`, `Rule`, `Index`           |
| `src/components/layout/`    | `Header`, `Footer`, `HeaderNav`, `LanguageSwitcher`, `MobileMenu`, `BackToTop`                  |

`src/app/globals.css` imports the four stylesheets in this order: fonts → tokens
→ base → components.

## Global primitives

Use these class names directly in section CSS Modules; do not re-invent a
button, label, caption or filter style.

| Group    | Classes                                                                                                                                                                            |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Type     | `.display` `.kicker` `.kicker--plain` `.label` `.mono` `.lead` `.index`                                                                                                            |
| Rules    | `.rule` `.rule--strong` `.rule--accent`                                                                                                                                            |
| Actions  | `.btn` `.btn--primary` `.btn--outline` `.btn--text` `.btn--circle` `.btn--sm`                                                                                                      |
| Links    | `.arrow-link` `.link-underline` `.plate-link`                                                                                                                                      |
| Filters  | `.tag` `.filter-chip` (`aria-pressed="true"` for the active state)                                                                                                                 |
| Plates   | `.plate` `.plate__frame` `.plate__media` `.plate__img` `.plate__caption` `.plate__title` `.plate__meta` `.plate__text` `.plate__crosshairs` `.plate--bare`                         |
| Surfaces | `.dark-room` `.on-dark` `.media-backdrop` `.media-backdrop__scrim` `.media-backdrop__content`                                                                                      |
| Layout   | `.container` `.section` `.section--tight` `.grid` `.span-*` `.start-*` `.bleed` `.bleed-start` `.bleed-end` `.measure` `.measure-narrow` `.stack` `.stack-sm` `.stack-lg` `.prose` |
| A11y     | `.sr-only` `.skip-link` (skip link is already rendered by the layout)                                                                                                              |

## Component APIs

All components are server components except `Reveal`, `Header`, `Footer`'s
`BackToTop` and the header client parts; none of them need a provider beyond the
locale layout. Props are stable — frontend sections should treat them as the
public API of the design system.

| Component        | Props                                                                                                                                                                                                                                                                  |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Wordmark`       | `main?` (default «ТАВКОР»), `suffix?` (default «ПЛЮС»), `caption?`, `size?: 'sm'                                                                                                                                                                                       | 'md'                 | 'lg'                                  | 'hero'`, `as?: 'div'       | 'span'`, `decorative?: boolean`, `className?` |
| `Mark`           | `size?: number` (px, default 28), `title?: string` (omit for decorative), `className?`                                                                                                                                                                                 |
| `Crosshair`      | `size?: number` (px, default 14), `className?` — always decorative                                                                                                                                                                                                     |
| `Reveal`         | `children`, `delay?: number` (ms stagger), `threshold?: number`, `className?`, `style?`                                                                                                                                                                                |
| `SectionHeading` | `kicker?`, `index?`, `title`, `lead?`, `aside?`, `as?: 'h1'                                                                                                                                                                                                            | 'h2'                 | 'h3'`(default`h2`), `size?: 'default' | 'large'`, `align?: 'start' | 'center'`, `id?`, `className?`                |
| `Plate`          | `image: MediaImage`, `alt: string` (`''` for decorative), `index?`, `title?`, `meta?`, `caption?`, `sizes?`, `priority?`, `crosshairs?` (default `true`), `framed?` (default `true`), `ratio?` (e.g. `'4 / 3'`), `position?` (object-position), `className?`, `style?` |
| `ArrowLink`      | `href`, `children`, `external?`, `locale?`, `ariaLabel?`, `className?`                                                                                                                                                                                                 |
| `Stat`           | `value`, `label`, `note?`, `index?`, `className?`                                                                                                                                                                                                                      |
| `PageHero`       | `kicker?`, `index?`, `title` (rendered as `h1`), `lead?`, `aside?`, `children?` (full-width row under the title block), `className?`                                                                                                                                   |
| `Rule`           | `tone?: 'default'                                                                                                                                                                                                                                                      | 'strong'             | 'accent'`, `className?`               |
| `Index`          | `children`, `as?: 'span'                                                                                                                                                                                                                                               | 'div'`, `className?` |

`Plate` needs no import of section CSS: pass grid spans/offsets through
`className`, wrap it in a `<Link className="plate-link">` for the hover
behaviour, and pass `sizes` that matches the slot it occupies.

## Composing a section

One section per file in `src/components/sections/`, with a CSS Module next to it.
Build from the primitives and the UI components; keep all copy in `messages/`.

```tsx
import {getTranslations} from 'next-intl/server';
import SectionHeading from '@/components/ui/SectionHeading';
import Plate from '@/components/ui/Plate';
import ArrowLink from '@/components/ui/ArrowLink';
import Reveal from '@/components/ui/Reveal';
import {featuredProjects} from '@/content/projects';
import {projectGalleries} from '@/content/media';
import styles from './Featured.module.css';

export default async function Featured() {
	const t = await getTranslations('home.featured');
	const projects = await getTranslations('projects.items');

	return (
		<section className="section">
			<div className="container">
				<SectionHeading
					kicker={t('kicker')}
					title={t('title')}
					lead={t('lead')}
					aside={<ArrowLink href="/projects">{t('cta')}</ArrowLink>}
				/>
				<div className={`grid ${styles.plates}`}>
					{featuredProjects.slice(0, 4).map((project, position) => (
						<Reveal key={project.slug} delay={position * 90} className={styles.cell}>
							<Link className="plate-link" href={`/projects/${project.slug}`}>
								<Plate
									image={projectGalleries[project.slug][0]}
									alt={projects(`${project.slug}.title`)}
									index={project.no}
									title={projects(`${project.slug}.title`)}
									meta={`${project.year}`}
									sizes="(min-width: 64em) 25vw, 100vw"
								/>
							</Link>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}
```

## Working rules

- **Tokens only.** Colours, type sizes, spacing and motion come from
  `tokens.css`. Raw hex values are allowed only in `tokens.css` and generated
  assets. Never hardcode a 16 px gap or a 700 ms transition.
- **Copy lives in `messages/`.** Facts (phones, addresses, UNP, years, salaries,
  coordinates) live in `src/lib/site.ts` and `src/content/*`. Components only
  compose them.
- **One section, one band.** Alternate paper and one `.dark-room`; never two dark
  bands in a row. The footer is raised paper.
- **Asymmetry.** Plates span 4–8 columns with 1–3 column offsets. If a section
  reads as a symmetric card grid, it is off-brief.
- **Accessibility is part of the art direction.** Visible focus, `aria-current`,
  labelled navs, 44 px targets, no hover-only captions, reduced-motion respect.
- **Local assets only.** No CDN fonts, no stock or AI imagery, no analytics, no
  map iframes — photography and fonts are committed locally.
- **One primary action per view.** The accent marks; it does not fill the page.

## Status

- Implemented: tokens, fonts, base, primitives, brand components, UI primitives,
  header and footer, design documentation.
- Planned, owned by frontend teammates: page sections and routes.
- Verified: `pnpm typecheck`, `pnpm lint`, `pnpm build`. Browser/keyboard/
  reduced-motion QA is recorded in `docs/qa` by the QA owner.

## Reference credit

The art-direction reference is **CANTO — Art Portfolio & E-commerce Website** by
**BY.SHIVA STUDIO**
(<https://www.behance.net/gallery/258242081/CANTO-Art-Portfolio-E-commerce-Website>).
It is used only as a reference for the museum-catalogue language; no assets,
layouts or copy are reused, and the reference screenshots are local and
git-ignored. The photography is the company's own, sourced from its public
project pages (see [image-credits.md](image-credits.md)).
