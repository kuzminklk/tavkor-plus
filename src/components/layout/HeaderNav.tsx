'use client';

import {Link, usePathname} from '@/i18n/navigation';
import styles from './HeaderNav.module.css';

export type NavItem = {
	/** Stable key from `site.ts` (projects, services, …). */
	key: string;
	/** App path without locale. */
	href: string;
	/** Localised label from the catalogue. */
	label: string;
};

export type HeaderNavProps = {
	items: readonly NavItem[];
	/** Localised accessible name for the navigation landmark. */
	ariaLabel: string;
	className?: string;
};

/**
 * Primary desktop navigation. Active section is marked with `aria-current="page"`
 * (a detail route such as /projects/azs-32-slonim keeps "Projects" current).
 */
export default function HeaderNav({items, ariaLabel, className}: HeaderNavProps) {
	const pathname = usePathname();

	const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

	return (
		<nav className={[styles.nav, className].filter(Boolean).join(' ')} aria-label={ariaLabel}>
			<ul className={styles.list}>
				{items.map((item) => (
					<li key={item.key}>
						<Link
							className={styles.link}
							href={item.href}
							aria-current={isActive(item.href) ? 'page' : undefined}
						>
							{item.label}
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
}
