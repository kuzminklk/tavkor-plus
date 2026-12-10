import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {services} from '@/content/services';
import SectionHeading from '@/components/ui/SectionHeading';
import ArrowLink from '@/components/ui/ArrowLink';
import styles from './ServicesIndex.module.css';

export type ServicesIndexProps = {
	locale: Locale;
};

type ServiceCopy = {
	title: string;
	tagline: string;
	summary: string;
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
 * «Направления» — the six services as an editorial table of contents, not a
 * card grid. Each row is one link: catalogue number, display-serif direction,
 * tagline, short summary and the drawn arrow. Hairlines separate the rows, so
 * the band reads like the contents page of the catalogue.
 */
export default async function ServicesIndex({locale}: ServicesIndexProps) {
	setRequestLocale(locale);
	const t = await getTranslations({locale, namespace: 'home'});
	const servicesT = await getTranslations({locale, namespace: 'services'});

	return (
		<section className={`section ${styles.section}`} id="services">
			<div className="container">
				<SectionHeading
					kicker={t('services.kicker')}
					title={t('services.title')}
					lead={t('services.lead')}
					aside={<ArrowLink href="/services">{t('services.cta')}</ArrowLink>}
				/>

				<ol className={styles.list}>
					{services.map((service) => {
						const copy = servicesT.raw(`items.${service.slug}`) as ServiceCopy;

						return (
							<li key={service.slug} className={styles.item}>
								<Link className={styles.row} href={`/services/${service.slug}`}>
									<span className={`index ${styles.number}`}>{service.no}</span>
									<span className={styles.heading}>
										<span className={styles.title}>{copy.title}</span>
										<span className={`label ${styles.tagline}`}>
											{copy.tagline}
										</span>
									</span>
									<span className={styles.summary}>{copy.summary}</span>
									<span className={styles.arrow} aria-hidden="true">
										<ArrowIcon />
									</span>
								</Link>
							</li>
						);
					})}
				</ol>
			</div>
		</section>
	);
}
