import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {site} from '@/lib/site';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './ContactBand.module.css';

export type ContactBandProps = {
	locale: Locale;
};

/**
 * Closing contact band — the catalogue's invitation. A monumental statement with
 * the single primary action, then the two offices and the e-mail as a register
 * of direct channels. Addresses and department phones stay in the footer, so
 * this band stays a statement rather than a second contacts page.
 */
export default async function ContactBand({locale}: ContactBandProps) {
	setRequestLocale(locale);
	const t = await getTranslations({locale, namespace: 'home'});
	const common = await getTranslations({locale, namespace: 'common'});
	const contacts = await getTranslations({locale, namespace: 'contacts'});

	return (
		<section className={`section ${styles.root}`} id="contact">
			<div className="container">
				<SectionHeading
					kicker={t('contact.kicker')}
					title={t('contact.title')}
					lead={t('contact.lead')}
					size="large"
					aside={
						<Link className="btn btn--primary" href="/contacts">
							{common('actions.discuss')}
						</Link>
					}
				/>

				<div className={styles.channels}>
					<p className="label">{common('labels.offices')}</p>
					<ul className={styles.offices}>
						{site.offices.map((office) => (
							<li key={office.key} className={styles.office}>
								<span className="label">
									{contacts(`offices.${office.key}.label`)}
								</span>
								<a className={styles.phone} href={office.phoneHref}>
									{office.phoneDisplay}
								</a>
							</li>
						))}
						<li className={styles.office}>
							<span className="label">{common('labels.email')}</span>
							<a className={styles.email} href={site.emailHref}>
								{site.email}
							</a>
						</li>
					</ul>
				</div>
			</div>
		</section>
	);
}
