'use client';

import {useLocale} from 'next-intl';
import {Link, usePathname} from '@/i18n/navigation';
import styles from './LanguageSwitcher.module.css';

export type LanguageOption = {
	locale: 'ru' | 'be' | 'en';
	/** Short code shown in the switcher: RU / BE / EN. */
	short: string;
	/** Native name, used as the link's accessible name. */
	native: string;
};

export type LanguageSwitcherProps = {
	languages: readonly LanguageOption[];
	/** Localised accessible name for the list ("Язык интерфейса"). */
	ariaLabel: string;
	/** Extra classes (header cluster, drawer row). */
	className?: string;
	/** Called after choosing a language (the mobile drawer closes itself). */
	onNavigate?: () => void;
};

/**
 * Language switcher that keeps the reader on the same page: `usePathname`
 * returns the path without the locale prefix, so the equivalent route in the
 * target locale is linked directly. The active language is `aria-current`.
 */
export default function LanguageSwitcher({
	languages,
	ariaLabel,
	className,
	onNavigate,
}: LanguageSwitcherProps) {
	const pathname = usePathname();
	const activeLocale = useLocale();

	return (
		<ul className={[styles.list, className].filter(Boolean).join(' ')} aria-label={ariaLabel}>
			{languages.map(({locale, short, native}) => (
				<li key={locale} className={styles.item}>
					<Link
						className={styles.link}
						href={pathname}
						locale={locale}
						aria-label={native}
						aria-current={locale === activeLocale ? 'true' : undefined}
						onClick={onNavigate}
					>
						{short}
					</Link>
				</li>
			))}
		</ul>
	);
}
