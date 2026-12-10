import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {site} from '@/lib/site';
import styles from './ServicesCta.module.css';

/**
 * Closing contact band of a service page — the route's single dark room. One
 * statement, one sentence and one primary action towards the contacts page,
 * plus the direct phone line.
 */
export default async function ServicesCta() {
	const t = await getTranslations('services');
	const common = await getTranslations('common');

	return (
		<section className={`dark-room section ${styles.root}`}>
			<div className={`container ${styles.inner}`}>
				<div className={styles.main}>
					<h2 className={styles.title}>{t('detail.ctaTitle')}</h2>
					<p className={`lead ${styles.text}`}>{t('detail.ctaText')}</p>
				</div>

				<div className={styles.actions}>
					<Link className="btn btn--primary" href="/contacts">
						{t('detail.ctaAction')}
					</Link>
					<a className={`btn btn--text ${styles.phone}`} href={site.phoneHref}>
						<span>{common('actions.call')}</span>
						<span aria-hidden="true"> · </span>
						<span className="mono">{site.phoneDisplay}</span>
					</a>
				</div>
			</div>
		</section>
	);
}
