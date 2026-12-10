'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import {Link, usePathname} from '@/i18n/navigation';
import {site} from '@/lib/site';
import Mark from '@/components/brand/Mark';
import Wordmark from '@/components/brand/Wordmark';
import LanguageSwitcher, {type LanguageOption} from './LanguageSwitcher';
import type {NavItem} from './HeaderNav';
import styles from './MobileMenu.module.css';

export type MobileMenuLabels = {
	/** "Открыть меню" */
	open: string;
	/** "Закрыть меню" */
	close: string;
	/** "Меню" */
	menu: string;
	/** "Основная навигация" */
	nav: string;
	/** "Язык интерфейса" */
	languages: string;
	/** "Обсудить проект" */
	discuss: string;
	/** Localised brand name for the drawer home link. */
	brand: string;
};

export type MobileMenuProps = {
	items: readonly NavItem[];
	languages: readonly LanguageOption[];
	labels: MobileMenuLabels;
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const DESKTOP_QUERY = '(min-width: 60em)';

const ChevronIcon = () => (
	<svg className={styles.navArrow} viewBox="0 0 24 24" fill="none" aria-hidden="true">
		<path
			d="M3 12h17M13 5l7 7-7 7"
			stroke="currentColor"
			strokeWidth="1.25"
			vectorEffect="non-scaling-stroke"
		/>
	</svg>
);

const CloseIcon = () => (
	<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
		<path
			d="M5 5l14 14M19 5L5 19"
			stroke="currentColor"
			strokeWidth="1.25"
			vectorEffect="non-scaling-stroke"
		/>
	</svg>
);

/**
 * Mobile navigation drawer — a full-screen paper panel with the primary nav as
 * an editorial index. Accessible by design: the closed drawer is `inert`, focus
 * moves in on open and returns to the trigger on close, Escape closes, Tab is
 * trapped, the background scroll is locked, and the drawer closes on route
 * change or when the viewport grows past the desktop breakpoint.
 */
export default function MobileMenu({items, languages, labels}: MobileMenuProps) {
	const [open, setOpen] = useState(false);
	const drawerRef = useRef<HTMLDivElement>(null);
	const toggleRef = useRef<HTMLButtonElement>(null);
	const pathname = usePathname();
	const previousPath = useRef(pathname);

	const close = useCallback((restoreFocus = true) => {
		setOpen(false);
		if (restoreFocus) {
			window.requestAnimationFrame(() => toggleRef.current?.focus());
		}
	}, []);

	// A link inside the drawer navigates: close without stealing focus back.
	useEffect(() => {
		if (previousPath.current !== pathname) {
			previousPath.current = pathname;
			setOpen(false);
		}
	}, [pathname]);

	// Escape closes from anywhere; lock the page scroll while open.
	useEffect(() => {
		if (!open) return;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				event.preventDefault();
				close();
			}
		};
		document.addEventListener('keydown', onKeyDown);

		return () => {
			document.removeEventListener('keydown', onKeyDown);
			document.body.style.overflow = previousOverflow;
		};
	}, [open, close]);

	// The drawer is mobile-only: if the viewport grows, get out of the way.
	useEffect(() => {
		const query = window.matchMedia(DESKTOP_QUERY);
		const onChange = (event: MediaQueryListEvent) => {
			if (event.matches) setOpen(false);
		};
		query.addEventListener('change', onChange);
		return () => query.removeEventListener('change', onChange);
	}, []);

	// Move focus to the drawer's close button when it opens.
	useEffect(() => {
		if (!open) return;
		drawerRef.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus();
	}, [open]);

	const trapFocus = (event: React.KeyboardEvent<HTMLDivElement>) => {
		if (event.key !== 'Tab') return;
		const node = drawerRef.current;
		if (!node) return;

		const focusables = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
			(element) => element.offsetParent !== null || element === document.activeElement,
		);
		if (focusables.length === 0) return;

		const first = focusables[0];
		const last = focusables[focusables.length - 1];

		if (event.shiftKey && document.activeElement === first) {
			event.preventDefault();
			last.focus();
		} else if (!event.shiftKey && document.activeElement === last) {
			event.preventDefault();
			first.focus();
		}
	};

	const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

	return (
		<>
			<button
				ref={toggleRef}
				type="button"
				className={styles.toggle}
				aria-expanded={open}
				aria-controls="site-menu"
				aria-haspopup="dialog"
				aria-label={open ? labels.close : labels.open}
				onClick={() => (open ? close() : setOpen(true))}
			>
				<span className={styles.toggleText}>{labels.menu}</span>
				<span className={styles.toggleIcon} aria-hidden="true">
					<span />
					<span />
				</span>
			</button>

			<div
				ref={drawerRef}
				id="site-menu"
				className={styles.drawer}
				data-open={open ? 'true' : 'false'}
				role="dialog"
				aria-modal="true"
				aria-label={labels.menu}
				inert={!open}
				aria-hidden={open ? undefined : true}
				onKeyDown={trapFocus}
			>
				<div className={styles.head}>
					<Link
						href="/"
						className={styles.brand}
						aria-label={labels.brand}
						onClick={() => close(false)}
					>
						<Mark size={26} />
						<Wordmark size="sm" decorative />
					</Link>
					<button
						type="button"
						className={styles.close}
						aria-label={labels.close}
						data-autofocus
						onClick={() => close()}
					>
						<span>{labels.close}</span>
						<CloseIcon />
					</button>
				</div>

				<nav className={styles.nav} aria-label={labels.nav}>
					<ul className={styles.navList}>
						{items.map((item, position) => (
							<li key={item.key}>
								<Link
									className={styles.navLink}
									href={item.href}
									aria-current={isActive(item.href) ? 'page' : undefined}
									onClick={() => close(false)}
								>
									<span className="index">
										{String(position + 1).padStart(2, '0')}
									</span>
									<span className={styles.navLabel}>{item.label}</span>
									<ChevronIcon />
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<div className={styles.foot}>
					<div className={styles.contacts}>
						<a className={styles.contactLink} href={site.phoneHref}>
							{site.phoneDisplay}
						</a>
						<a className={styles.contactLink} href={site.emailHref}>
							{site.email}
						</a>
					</div>
					<LanguageSwitcher
						languages={languages}
						ariaLabel={labels.languages}
						className={styles.languages}
						onNavigate={() => close(false)}
					/>
					<Link
						href="/contacts"
						className={`btn btn--primary ${styles.cta}`}
						onClick={() => close(false)}
					>
						{labels.discuss}
					</Link>
				</div>
			</div>
		</>
	);
}
