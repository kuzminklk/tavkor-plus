import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Service} from '@/content/services';
import ArrowLink from '@/components/ui/ArrowLink';
import styles from './ServiceNext.module.css';

export type ServiceNextProps = {
	next: Service;
};

type ServiceCopy = {
	title: string;
	tagline: string;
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
 * The direction that follows in the published order — a single stretched link
 * closed by the way back to the services index. The tagline keeps the mono
 * caption rhythm of the catalogue.
 */
export default async function ServiceNext({next}: ServiceNextProps) {
	const t = await getTranslations('services');
	const common = await getTranslations('common');

	const copy = t.raw(`items.${next.slug}`) as ServiceCopy;

	return (
		<section className={`section--tight ${styles.root}`}>
			<div className="container">
				<div className={styles.head}>
					<p className="kicker">{t('detail.nextService')}</p>
					<ArrowLink href="/services">{t('detail.backToServices')}</ArrowLink>
				</div>

				<article className={styles.row}>
					<div className={styles.index}>
						<span className="index">{next.no}</span>
					</div>

					<div className={styles.body}>
						<h2 className={styles.title}>
							<Link className={styles.link} href={`/services/${next.slug}`}>
								{copy.title}
							</Link>
						</h2>
						<p className="kicker">{copy.tagline}</p>
						<span className={styles.action} aria-hidden="true">
							{common('actions.details')}
							<ArrowIcon />
						</span>
					</div>
				</article>
			</div>
		</section>
	);
}
