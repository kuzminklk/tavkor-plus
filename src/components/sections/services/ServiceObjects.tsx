import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {projectCover} from '@/content/media';
import {getProject, type Project} from '@/content/projects';
import type {Service} from '@/content/services';
import Plate from '@/components/ui/Plate';
import styles from './ServiceObjects.module.css';

export type ServiceObjectsProps = {
	service: Service;
};

type ProjectCopy = {
	title: string;
	summary: string;
};

/**
 * «Объекты направления» — the built objects that prove the service. Each row
 * is a compact catalogue entry: project number, a small framed plate, category
 * tag, title and the customer / location / year facts; the title link is
 * stretched over the row.
 */
export default async function ServiceObjects({service}: ServiceObjectsProps) {
	const t = await getTranslations('services');
	const projectsT = await getTranslations('projects');
	const common = await getTranslations('common');

	const related = service.relatedProjects
		.map((slug) => getProject(slug))
		.filter((project): project is Project => project !== undefined);

	if (related.length === 0) return null;

	return (
		<section className={`section ${styles.root}`}>
			<div className="container">
				<div className={styles.head}>
					<p className="kicker">{t('detail.kicker')}</p>
					<h2 className={styles.title}>{t('detail.objectsTitle')}</h2>
				</div>

				<ol className={styles.list}>
					{related.map((project) => {
						const copy = projectsT.raw(`items.${project.slug}`) as ProjectCopy;
						const cover = projectCover(project.slug);

						return (
							<li key={project.slug} className={styles.item}>
								<article className={styles.row}>
									<div className={styles.index}>
										<span className="index">{project.no}</span>
									</div>

									{cover ? (
										<div className={styles.plate}>
											<Plate
												image={cover}
												alt={common('labels.photoAlt', {title: copy.title})}
												ratio="4 / 3"
												crosshairs={false}
												sizes="(min-width: 64em) 14vw, 32vw"
											/>
										</div>
									) : null}

									<div className={styles.body}>
										<span className={`tag ${styles.category}`}>
											{projectsT(`categories.${project.category}.title`)}
										</span>
										<h3 className={styles.objectTitle}>
											<Link
												className={styles.link}
												href={`/projects/${project.slug}`}
											>
												{copy.title}
											</Link>
										</h3>
										<p className={styles.summary}>{copy.summary}</p>
										<dl className={styles.meta}>
											<div className={styles.metaItem}>
												<dt>{common('labels.customer')}</dt>
												<dd>
													{projectsT(`customers.${project.customer}`)}
												</dd>
											</div>
											<div className={styles.metaItem}>
												<dt>{common('labels.location')}</dt>
												<dd>{projectsT(`cities.${project.city}`)}</dd>
											</div>
											<div className={styles.metaItem}>
												<dt>{common('labels.year')}</dt>
												<dd className="mono">{project.year}</dd>
											</div>
										</dl>
									</div>
								</article>
							</li>
						);
					})}
				</ol>
			</div>
		</section>
	);
}
