import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {footerNav, site} from '@/lib/site';
import ArrowLink from '@/components/ui/ArrowLink';
import Logo from '@/components/brand/Logo';
import BackToTop from './BackToTop';
import styles from './Footer.module.css';

/**
 * Footer — the catalogue's colophon: the brand lockup and tagline, site
 * sections, the two offices (localised address lines, phones from `site.ts`),
 * company facts (UNP, registration date), privacy and the studio credit. A black
 * colophon bar closes the page, opened by the black-and-red brand rule.
 */
export default async function Footer() {
	const t = await getTranslations('common');
	const a11y = await getTranslations('a11y');
	const contacts = await getTranslations('contacts');

	// `footer.nav` names the secondary navigation landmark; fall back to the
	// main-nav label only if a catalogue is missing the key.
	const footerNavLabel = t.has('footer.nav') ? t('footer.nav') : a11y('mainNav');

	const offices = site.offices.map((office) => ({
		...office,
		label: contacts(`offices.${office.key}.label`),
		note: contacts(`offices.${office.key}.note`),
		lines: contacts.raw(`offices.${office.key}.lines`) as string[],
		mapLabel: contacts('offices.mapLinks.osm'),
	}));

	const year = new Date().getFullYear();

	return (
		<footer className={styles.root}>
			<div className={`container ${styles.inner}`}>
				<span className={`rule--brand ${styles.brandRule}`} aria-hidden="true" />

				<div className={styles.top}>
					<div className={styles.brandCol}>
						<Link href="/" className={styles.wordmarkLink} aria-label={t('brand.full')}>
							<Logo size="lg" />
						</Link>
						<p className={styles.tagline}>{t('tagline')}</p>
					</div>

					<nav className={styles.navCol} aria-label={footerNavLabel}>
						<ul className={styles.navList}>
							{footerNav.map((item) => (
								<li key={item.key}>
									<Link className="link-underline" href={item.href}>
										{t(`nav.${item.key}`)}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<div className={styles.officesCol}>
						<h2 className={`label ${styles.colTitle}`}>{t('labels.offices')}</h2>
						<div className={styles.offices}>
							{offices.map((office) => (
								<div key={office.key} className={styles.office}>
									<h3 className={styles.officeLabel}>{office.label}</h3>
									<address className={styles.address}>
										{office.lines.map((line) => (
											<span key={line}>{line}</span>
										))}
									</address>
									{office.note ? (
										<p className={styles.note}>{office.note}</p>
									) : null}
									<a className={styles.contactLink} href={office.phoneHref}>
										{office.phoneDisplay}
									</a>
									<ArrowLink
										className={styles.mapLink}
										href={office.maps.osm}
										external
										ariaLabel={`${office.label}: ${office.mapLabel}`}
									>
										{office.mapLabel}
									</ArrowLink>
								</div>
							))}
						</div>
					</div>

					<div className={styles.contactCol}>
						<h2 className={`label ${styles.colTitle}`}>{t('nav.contacts')}</h2>
						<a className={styles.contactLink} href={site.phoneHref}>
							{site.phoneDisplay}
						</a>
						<a className={styles.contactLink} href={site.emailHref}>
							{site.email}
						</a>
					</div>
				</div>
			</div>

			<div className={styles.colophon}>
				<div className={`container ${styles.colophonInner}`}>
					<span className={styles.colophonMark} aria-hidden="true" />
					<p className={styles.copyright}>{t('footer.copyright', {year})}</p>
					<p className={styles.meta}>{t('footer.unip')}</p>
					<p className={styles.meta}>{t('footer.registered')}</p>
					<Link className={`link-underline ${styles.legalLink}`} href="/privacy">
						{t('footer.legal')}
					</Link>
					<a
						className={`link-underline ${styles.legalLink}`}
						href={site.studio.url}
						target="_blank"
						rel="noreferrer"
					>
						{t('footer.studio')}
					</a>
					<BackToTop className={styles.backToTop} label={t('footer.backToTop')} />
				</div>
			</div>
		</footer>
	);
}
