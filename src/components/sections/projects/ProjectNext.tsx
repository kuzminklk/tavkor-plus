import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {projectCover} from '@/content/media';
import type {Project} from '@/content/projects';
import ArrowLink from '@/components/ui/ArrowLink';
import Plate from '@/components/ui/Plate';
import styles from './ProjectNext.module.css';

export type ProjectNextProps = {
	next: Project;
};

type ProjectCopy = {
	title: string;
};

const ArrowIcon = () => (
	<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
		<path
			d="M3 12h17M13 5l7 7-7 7"
			stroke="currentColor"
			strokeWidth="1.25"
			vectorEffect="non-scaling-stroke"
		/>
	</svg>
);

/**
 * The catalogue keeps going: the next object in the published order, presented
 * as a quiet closing plate with its number, title and mono facts, plus the way
 * back to the whole register. The title link is stretched over the plate, so
 * the whole entry is one keyboard stop.
 */
export default async function ProjectNext({next}: ProjectNextProps) {
	const t = await getTranslations('projects');
	const common = await getTranslations('common');

	const copy = t.raw(`items.${next.slug}`) as ProjectCopy;
	const cover = projectCover(next.slug);

	return (
		<section className={`section--tight ${styles.root}`}>
			<div className="container">
				<div className={styles.head}>
					<p className="kicker">{t('detail.nextTitle')}</p>
					<ArrowLink href="/projects">{t('detail.backToProjects')}</ArrowLink>
				</div>

				<article className={styles.row}>
					<div className={styles.index}>
						<span className="index">{next.no}</span>
					</div>

					<div className={styles.body}>
						<h2 className={styles.title}>
							<Link className={styles.link} href={`/projects/${next.slug}`}>
								{copy.title}
							</Link>
						</h2>
						<p className={styles.meta}>
							<span>{t(`categories.${next.category}.title`)}</span>
							<span aria-hidden="true"> · </span>
							<span>{t(`cities.${next.city}`)}</span>
							<span aria-hidden="true"> · </span>
							<span className="mono">{next.year}</span>
						</p>
						<span className={styles.action} aria-hidden="true">
							{common('actions.viewProject')}
							<ArrowIcon />
						</span>
					</div>

					{cover ? (
						<div className={styles.plate}>
							<Plate
								image={cover}
								alt={common('labels.photoAlt', {title: copy.title})}
								ratio="3 / 2"
								sizes="(min-width: 64em) 26vw, 100vw"
							/>
						</div>
					) : null}
				</article>
			</div>
		</section>
	);
}
