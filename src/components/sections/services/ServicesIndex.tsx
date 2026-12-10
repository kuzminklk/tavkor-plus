import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {projectCover} from '@/content/media';
import {getProject} from '@/content/projects';
import {services} from '@/content/services';
import Plate from '@/components/ui/Plate';
import styles from './ServicesIndex.module.css';

type ServiceCopy = {
	title: string;
	tagline: string;
	summary: string;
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
 * Services hub — an editorial index of the six directions. Every row is a
 * register entry: catalogue number `01`–`06`, a display-serif title, the
 * direction's tagline, a summary and a representative object plate from the
 * built catalogue. Odd and even rows mirror their columns so the index reads
 * as a spread, not as a card grid.
 */
export default async function ServicesIndex() {
	const t = await getTranslations('services');
	const projectsT = await getTranslations('projects');
	const common = await getTranslations('common');

	return (
		<section className={`section ${styles.root}`}>
			<div className="container">
				<div className={styles.head}>
					<p className="kicker">{t('labels.servicesTitle')}</p>
				</div>

				<ol className={styles.list}>
					{services.map((service) => {
						const copy = t.raw(`items.${service.slug}`) as ServiceCopy;
						const representative = service.relatedProjects
							.map((slug) => getProject(slug))
							.find((project) => project !== undefined);
						const representativeCopy = representative
							? (projectsT.raw(`items.${representative.slug}`) as ProjectCopy)
							: undefined;
						const cover = representative
							? projectCover(representative.slug)
							: undefined;

						return (
							<li key={service.slug} className={styles.item}>
								<article className={styles.row}>
									<div className={styles.index}>
										<span className="index">{service.no}</span>
									</div>

									<div className={styles.body}>
										<h2 className={styles.title}>
											<Link
												className={styles.link}
												href={`/services/${service.slug}`}
											>
												{copy.title}
											</Link>
										</h2>
										<p className="kicker">{copy.tagline}</p>
										<p className={styles.summary}>{copy.summary}</p>
										<span className={styles.action} aria-hidden="true">
											{common('actions.details')}
											<ArrowIcon />
										</span>
									</div>

									{cover && representative && representativeCopy ? (
										<div className={styles.plate}>
											<Plate
												image={cover}
												alt={common('labels.photoAlt', {
													title: representativeCopy.title,
												})}
												index={representative.no}
												title={representativeCopy.title}
												meta={[
													projectsT(
														`customers.${representative.customer}`,
													),
													projectsT(`cities.${representative.city}`),
													String(representative.year),
												].join(' · ')}
												ratio="4 / 3"
												sizes="(min-width: 64em) 32vw, (min-width: 48em) 60vw, 100vw"
											/>
										</div>
									) : null}
								</article>
							</li>
						);
					})}
				</ol>
			</div>
		</section>
	);
}
