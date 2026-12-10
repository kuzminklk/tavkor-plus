import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {localeNames, routing} from '@/i18n/routing';
import {mainNav, site} from '@/lib/site';
import Mark from '@/components/brand/Mark';
import Wordmark from '@/components/brand/Wordmark';
import HeaderNav, {type NavItem} from './HeaderNav';
import LanguageSwitcher, {type LanguageOption} from './LanguageSwitcher';
import MobileMenu from './MobileMenu';
import styles from './Header.module.css';

/**
 * Quiet sticky header: brand lockup, primary navigation, language switcher,
 * phone and the «Обсудить проект» CTA. Below the desktop breakpoint the nav
 * collapses into the accessible mobile drawer.
 */
export default async function Header() {
	const t = await getTranslations('common');
	const a11y = await getTranslations('a11y');

	const navItems: NavItem[] = mainNav.map((item) => ({
		key: item.key,
		href: item.href,
		label: t(`nav.${item.key}`),
	}));

	const languages: LanguageOption[] = routing.locales.map((locale) => ({
		locale,
		short: localeNames[locale].short,
		native: localeNames[locale].native,
	}));

	const brandName = t('brand.full');

	return (
		<header className={styles.root}>
			<div className={`container ${styles.inner}`}>
				<Link href="/" className={styles.brand} aria-label={brandName}>
					<Mark className={styles.mark} size={28} />
					<Wordmark size="sm" decorative />
				</Link>

				<HeaderNav className={styles.nav} items={navItems} ariaLabel={a11y('mainNav')} />

				<div className={styles.actions}>
					<LanguageSwitcher
						className={styles.languages}
						languages={languages}
						ariaLabel={a11y('languageSwitcher')}
					/>
					<a
						className={styles.phone}
						href={site.phoneHref}
						aria-label={`${t('actions.call')}: ${site.phoneDisplay}`}
					>
						<span className={styles.phoneLabel}>{t('actions.call')}</span>
						<span className={styles.phoneNumber}>{site.phoneDisplay}</span>
					</a>
					<Link href="/contacts" className={`btn btn--outline ${styles.cta}`}>
						{t('actions.discuss')}
					</Link>
					<MobileMenu
						items={navItems}
						languages={languages}
						labels={{
							open: a11y('openMenu'),
							close: a11y('closeMenu'),
							menu: a11y('menu'),
							nav: a11y('mainNav'),
							languages: a11y('languageSwitcher'),
							discuss: t('actions.discuss'),
							brand: brandName,
						}}
					/>
				</div>
			</div>
		</header>
	);
}
