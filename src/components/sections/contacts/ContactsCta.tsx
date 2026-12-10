import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {site} from '@/lib/site';
import styles from './ContactsCta.module.css';

export type ContactsCtaProps = {
	locale: Locale;
};

/**
 * Contacts closing band — the page's one dark room. The published switchboard
 * number, the mailbox and the single primary action; no form, no stored data.
 */
export default async function ContactsCta({locale}: ContactsCtaProps) {
	const t = await getTranslations({locale, namespace: 'contacts.cta'});
	const common = await getTranslations({locale, namespace: 'common'});

	return (
		<section className={`dark-room section ${styles.root}`}>
			<div className="container">
				<div className={styles.inner}>
					<div className={styles.head}>
						<h2 className={styles.title}>{t('title')}</h2>
						<p className={styles.text}>{t('text')}</p>
					</div>
					<div className={styles.directory}>
						<p className="label">{common('labels.phone')}</p>
						<a className={styles.phone} href={site.phoneHref}>
							{site.phoneDisplay}
						</a>
						<a className={styles.email} href={site.emailHref}>
							{site.email}
						</a>
					</div>
				</div>
				<div className={styles.actions}>
					<a className="btn btn--primary" href={site.phoneHref}>
						{t('action')}
					</a>
					<a className="btn btn--outline" href={site.emailHref}>
						{common('actions.email')}
					</a>
				</div>
			</div>
		</section>
	);
}
