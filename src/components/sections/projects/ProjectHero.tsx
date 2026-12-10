import {getTranslations} from 'next-intl/server';
import type {Project} from '@/content/projects';
import {projectCover} from '@/content/media';
import ArrowLink from '@/components/ui/ArrowLink';
import Plate from '@/components/ui/Plate';
import styles from './ProjectHero.module.css';

export type ProjectHeroProps = {
	project: Project;
};

type ProjectCopy = {
	title: string;
	summary: string;
};

/**
 * Project detail opener: the catalogue entry number and kicker, the object's
 * single `h1`, its summary, then the cover plate running full-bleed beneath the
 * text — one object presented as one catalogue page. The plate is cropped to a
 * cinematic band on wide screens and to a taller documentary crop on mobile via
 * the section CSS.
 */
export default async function ProjectHero({project}: ProjectHeroProps) {
	const t = await getTranslations('projects');
	const common = await getTranslations('common');

	const copy = t.raw(`items.${project.slug}`) as ProjectCopy;
	const cover = projectCover(project.slug);

	return (
		<header className={styles.hero}>
			<div className={`container ${styles.inner}`}>
				<div className={styles.top}>
					<ArrowLink href="/projects">{t('detail.backToProjects')}</ArrowLink>
					<p className={styles.eyebrow}>
						<span className="index">{project.no}</span>
						<span className="label">{t('detail.kicker')}</span>
					</p>
				</div>

				<div className={styles.body}>
					<h1 className={styles.title}>{copy.title}</h1>
					<div className={styles.side}>
						<p className={`lead ${styles.lead}`}>{copy.summary}</p>
						<p className={styles.facts}>
							<span className="mono">{project.year}</span>
							<span aria-hidden="true"> · </span>
							<span>{t(`categories.${project.category}.title`)}</span>
						</p>
					</div>
				</div>
			</div>

			{cover ? (
				<div className={`bleed ${styles.cover}`}>
					<Plate
						image={cover}
						alt={common('labels.photoAlt', {title: copy.title})}
						ratio="16 / 7"
						position="center 55%"
						framed={false}
						crosshairs={false}
						priority
						sizes="100vw"
					/>
				</div>
			) : null}
		</header>
	);
}
