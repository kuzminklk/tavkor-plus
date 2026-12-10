import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {people} from '@/content/company';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './ContactsPeople.module.css';

export type ContactsPeopleProps = {
	locale: Locale;
};

/** Public name of a person in the current locale, falling back to the official form. */
function personName(
	person: {name: string; nameBe?: string; nameEn?: string},
	locale: Locale,
): string {
	if (locale === 'be' && person.nameBe) return person.nameBe;
	if (locale === 'en' && person.nameEn) return person.nameEn;
	return person.name;
}

/**
 * Leadership and departments — the company's published people with their role
 * labels and direct phones. Names are locale-aware (`nameBe` / `nameEn` when
 * the catalogue provides them); the accounting line is published without a
 * personal name, so the row shows the department only.
 */
export default async function ContactsPeople({locale}: ContactsPeopleProps) {
	const t = await getTranslations({locale, namespace: 'contacts.people'});

	return (
		<section className="section section--tight">
			<div className="container">
				<SectionHeading title={t('title')} />
				<Reveal>
					<ul className={styles.list}>
						{people.map((person, index) => {
							const name = personName(person, locale);
							return (
								<li key={person.key} className={styles.row}>
									<span className={`index ${styles.rowIndex}`}>
										{(index + 1).toString().padStart(2, '0')}
									</span>
									<div className={styles.body}>
										<span className={styles.role}>
											{t(`roles.${person.role}`)}
										</span>
										{name ? <span className={styles.name}>{name}</span> : null}
									</div>
									<a className={styles.phone} href={person.phoneHref}>
										{person.phoneDisplay}
									</a>
								</li>
							);
						})}
					</ul>
				</Reveal>
			</div>
		</section>
	);
}
