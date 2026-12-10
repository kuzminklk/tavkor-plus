import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {getProject, type Project} from '@/content/projects';
import {projectCover} from '@/content/media';
import Plate from '@/components/ui/Plate';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import ArrowLink from '@/components/ui/ArrowLink';
import styles from './FeaturedProjects.module.css';

export type FeaturedProjectsProps = {
	locale: Locale;
};

/**
 * The five home-page plates, in catalogue order. They stay a subset of the
 * `featured` objects tracked in `src/content/projects.ts`; the composition uses
 * one wide plate, a staggered pair and a tall civil-object plate so the grid
 * never reads as a card deck.
 */
const FEATURED_SLUGS = [
	'azs-77-senitsy',
	'grain-complex-penchitsy',
	'azs-32-slonim',
	'dormitory-pleshchenitsy',
	'ev-grodno-folyush',
] as const;

const PLACEMENT = ['plateA', 'plateB', 'plateC', 'plateD', 'plateE'] as const;

const RATIOS = ['4 / 3', '4 / 3', '4 / 3', '3 / 4', '4 / 3'] as const;

const SIZES = [
	'(min-width: 64em) 56vw, 100vw',
	'(min-width: 64em) 32vw, 100vw',
	'(min-width: 64em) 24vw, 100vw',
	'(min-width: 64em) 34vw, 100vw',
	'(min-width: 64em) 24vw, 100vw',
] as const;

/**
 * «Избранные объекты» — the catalogue's index page in miniature. Five framed
 * plates with catalogue number, object title and the customer / location / year
 * caption, laid out asymmetrically: a wide object, a staggered pair, then a
 * three-plate row with a tall civil-object plate in the middle.
 */
export default async function FeaturedProjects({locale}: FeaturedProjectsProps) {
	setRequestLocale(locale);
	const t = await getTranslations({locale, namespace: 'home'});
	const projects = await getTranslations({locale, namespace: 'projects'});
	const common = await getTranslations({locale, namespace: 'common'});

	const selected = FEATURED_SLUGS.map((slug) => getProject(slug)).filter(
		(project): project is Project => Boolean(project),
	);

	return (
		<section className="section" id="featured">
			<div className="container">
				<SectionHeading
					kicker={t('featured.kicker')}
					title={t('featured.title')}
					lead={t('featured.lead')}
					aside={<ArrowLink href="/projects">{t('featured.cta')}</ArrowLink>}
				/>

				<div className={styles.grid}>
					{selected.map((project, index) => {
						const cover = projectCover(project.slug);
						const title = projects(`items.${project.slug}.title`);
						const placement = PLACEMENT[index];

						if (!cover || !placement) return null;

						const meta = (
							<>
								{projects(`customers.${project.customer}`)}
								<br />
								{`${projects(`cities.${project.city}`)} · ${project.year}`}
							</>
						);

						return (
							<Reveal
								key={project.slug}
								className={styles[placement]}
								delay={index * 70}
							>
								<Link className="plate-link" href={`/projects/${project.slug}`}>
									<Plate
										image={cover}
										alt={common('labels.photoAlt', {title})}
										index={project.no}
										title={title}
										meta={meta}
										ratio={RATIOS[index]}
										sizes={SIZES[index]}
									/>
								</Link>
							</Reveal>
						);
					})}
				</div>
			</div>
		</section>
	);
}
