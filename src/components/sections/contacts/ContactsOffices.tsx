import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {site} from '@/lib/site';
import Crosshair from '@/components/brand/Crosshair';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './ContactsOffices.module.css';

export type ContactsOfficesProps = {
	locale: Locale;
};

const MAP_KINDS = ['google', 'yandex', 'osm'] as const;

/**
 * The two offices as two marked columns: localised address lines from the
 * catalogue, the phone as published in `site.ts`, and outbound map links built
 * from the office coordinates. No embedded maps, no third-party requests.
 */
export default async function ContactsOffices({locale}: ContactsOfficesProps) {
	const contacts = await getTranslations({locale, namespace: 'contacts'});
	const common = await getTranslations({locale, namespace: 'common'});

	const offices = site.offices.map((office) => ({
		...office,
		label: contacts(`offices.${office.key}.label`),
		lines: contacts.raw(`offices.${office.key}.lines`) as string[],
		note: contacts(`offices.${office.key}.note`),
	}));

	return (
		<section className="section section--tight">
			<div className="container">
				<SectionHeading title={contacts('offices.title')} />
				<div className={styles.grid}>
					{offices.map((office, index) => (
						<Reveal key={office.key} delay={index * 80}>
							<article
								className={styles.office}
								aria-labelledby={`contacts-office-${office.key}`}
							>
								<span className={styles.marks} aria-hidden="true">
									<Crosshair className={styles.markStart} size={14} />
									<Crosshair className={styles.markEnd} size={14} />
								</span>
								<h3
									className={styles.officeLabel}
									id={`contacts-office-${office.key}`}
								>
									{office.label}
								</h3>
								<address className={styles.address}>
									{office.lines.map((line) => (
										<span key={line}>{line}</span>
									))}
								</address>
								<p className={styles.note}>{office.note}</p>
								<div className={styles.channel}>
									<p className="label">{common('labels.phone')}</p>
									<a className={styles.phone} href={office.phoneHref}>
										{office.phoneDisplay}
									</a>
								</div>
								<ul className={styles.maps}>
									{MAP_KINDS.map((kind) => (
										<li key={kind}>
											<a
												className={`link-underline ${styles.mapLink}`}
												href={office.maps[kind]}
												target="_blank"
												rel="noreferrer"
											>
												{contacts(`offices.mapLinks.${kind}`)}
											</a>
										</li>
									))}
								</ul>
							</article>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}
