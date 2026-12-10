import {getTranslations} from 'next-intl/server';
import {projectCover} from '@/content/media';
import {getProject} from '@/content/projects';
import type {Service} from '@/content/services';
import Plate from '@/components/ui/Plate';
import styles from './ServiceStatement.module.css';

export type ServiceStatementProps = {
	service: Service;
};

type ServiceCopy = {
	title: string;
	tagline: string;
	description: string[];
};

/**
 * The direction's statement. The tagline is set as a monumental display line —
 * the editorial claim of the service — with the description paragraphs in a
 * narrower reading measure beside a representative object plate. The plate is
 * captioned with its own catalogue number, title and facts, so the reader can
 * see what the direction looks like in the built catalogue.
 */
export default async function ServiceStatement({service}: ServiceStatementProps) {
	const t = await getTranslations('services');
	const projectsT = await getTranslations('projects');
	const common = await getTranslations('common');

	const copy = t.raw(`items.${service.slug}`) as ServiceCopy;
	const representative = service.relatedProjects
		.map((slug) => getProject(slug))
		.find((project) => project !== undefined);
	const cover = representative ? projectCover(representative.slug) : undefined;
	const representativeCopy =
		representative && projectsT.has(`items.${representative.slug}`)
			? (projectsT.raw(`items.${representative.slug}`) as {title: string})
			: undefined;

	return (
		<section className={`section ${styles.root}`}>
			<div className={`container ${styles.grid}`}>
				<div className={styles.main}>
					<p className={`display ${styles.statement}`}>{copy.tagline}</p>
					<div className={`prose ${styles.prose}`}>
						{copy.description.map((paragraph) => (
							<p key={paragraph}>{paragraph}</p>
						))}
					</div>
				</div>

				{cover && representative && representativeCopy ? (
					<div className={styles.aside}>
						<Plate
							image={cover}
							alt={common('labels.photoAlt', {title: representativeCopy.title})}
							index={representative.no}
							title={representativeCopy.title}
							meta={[
								projectsT(`customers.${representative.customer}`),
								projectsT(`cities.${representative.city}`),
								String(representative.year),
							].join(' · ')}
							ratio="4 / 3"
							sizes="(min-width: 64em) 30vw, 100vw"
						/>
					</div>
				) : null}
			</div>
		</section>
	);
}
