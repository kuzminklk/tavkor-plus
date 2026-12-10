import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './ContactsRequisites.module.css';

export type ContactsRequisitesProps = {
	locale: Locale;
};

const REQUISITE_KEYS = ['unip', 'registered', 'address', 'email'] as const;

/**
 * Legal requisites — the company's registered identity as a ledger: UNP first in
 * the display serif, then registration, legal address and mailbox as mono rows.
 */
export default async function ContactsRequisites({locale}: ContactsRequisitesProps) {
	const t = await getTranslations({locale, namespace: 'contacts.requisites'});

	return (
		<section className="section section--tight">
			<div className="container">
				<SectionHeading title={t('title')} />
				<div className={styles.layout}>
					<Reveal className={styles.listWrap}>
						<ul className={styles.list}>
							{REQUISITE_KEYS.map((key, index) => (
								<li key={key} className={index === 0 ? styles.primary : styles.row}>
									{t(key)}
								</li>
							))}
						</ul>
					</Reveal>
					<p className={styles.note}>{t('note')}</p>
				</div>
			</div>
		</section>
	);
}
