import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {site} from '@/lib/site';
import styles from './ProjectsCta.module.css';

/**
 * Closing contact band of a project page: the one dark "exhibition room" of the
 * route. A statement, one sentence and exactly one primary action — discussing
 * a similar object with the company — plus the direct phone line.
 */
export default async function ProjectsCta() {
	const t = await getTranslations('projects');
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
