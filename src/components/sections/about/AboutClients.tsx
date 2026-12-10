import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {clients} from '@/content/company';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './AboutClients.module.css';

export type AboutClientsProps = {
	locale: Locale;
};

/**
 * Clients — the company's customer organisations rendered as a catalogue
 * register: official legal names from `messages.projects.customers`, numbered
 * rows, no logos and no invented localisations.
 */
export default async function AboutClients({locale}: AboutClientsProps) {
	const t = await getTranslations({locale, namespace: 'about'});
	const customers = await getTranslations({locale, namespace: 'projects.customers'});

	return (
		<section className="section section--tight">
			<div className="container">
				<SectionHeading
					kicker={t('clients.kicker')}
					title={t('clients.title')}
					lead={t('clients.lead')}
					aside={<p className={styles.note}>{t('clients.note')}</p>}
				/>
				<Reveal>
					<ul className={styles.list}>
						{clients.map((client, index) => (
							<li key={client} className={styles.client}>
								<span className="index">
									{(index + 1).toString().padStart(2, '0')}
								</span>
								<span className={styles.name}>{customers(client)}</span>
							</li>
						))}
					</ul>
				</Reveal>
			</div>
		</section>
	);
}
