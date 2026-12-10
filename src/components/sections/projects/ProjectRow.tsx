import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {projectCover} from '@/content/media';
import type {Project} from '@/content/projects';
import Plate from '@/components/ui/Plate';
import styles from './ProjectRow.module.css';

export type ProjectRowProps = {
	project: Project;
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

type ProjectCopy = {
	title: string;
	summary: string;
};

/**
 * One entry of the built catalogue: catalogue number and year in the margin, a
 * documentary cover plate, then the object title, its category tag and the
 * customer / location facts. Consecutive rows swap the plate and the text
 * column; on small screens the register stacks but keeps its index, frame and
 * mono metadata.
 *
 * The link is stretched over the whole row (`::after`), so the row is one
 * keyboard stop with a clean accessible name while the photograph, summary and
 * facts stay ordinary readable content.
 */
export default async function ProjectRow({project}: ProjectRowProps) {
	const t = await getTranslations('projects');
	const common = await getTranslations('common');

	const copy = t.raw(`items.${project.slug}`) as ProjectCopy;
	const cover = projectCover(project.slug);

	return (
		<li className={styles.item} data-category={project.category}>
			<article className={styles.row}>
				<div className={styles.index}>
					<span className="index">{project.no}</span>
					<span className={styles.year}>{project.year}</span>
				</div>

				{cover ? (
					<div className={styles.plate}>
						<Plate
							image={cover}
							alt={common('labels.photoAlt', {title: copy.title})}
							ratio="4 / 3"
							sizes="(min-width: 64em) 44vw, (min-width: 48em) 72vw, 100vw"
						/>
					</div>
				) : null}

				<div className={styles.body}>
					<span className={`tag ${styles.category}`}>
						{t(`categories.${project.category}.title`)}
					</span>

					<h2 className={styles.title}>
						<Link className={styles.link} href={`/projects/${project.slug}`}>
							{copy.title}
						</Link>
					</h2>

					<p className={styles.summary}>{copy.summary}</p>

					<dl className={styles.meta}>
						<div className={styles.metaItem}>
							<dt>{common('labels.customer')}</dt>
							<dd>{t(`customers.${project.customer}`)}</dd>
						</div>
						<div className={styles.metaItem}>
							<dt>{common('labels.location')}</dt>
							<dd>{t(`cities.${project.city}`)}</dd>
						</div>
					</dl>

					<span className={styles.action} aria-hidden="true">
						{common('actions.viewProject')}
						<ArrowIcon />
					</span>
				</div>
			</article>
		</li>
	);
}
