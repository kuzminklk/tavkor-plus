import type {ReactNode} from 'react';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';

export type ArrowLinkProps = {
	/** Internal app path (`/projects`, `''` for home) or absolute URL when external. */
	href: string;
	children: ReactNode;
	/** Render an absolute external link (new tab, `rel="noreferrer"`). */
	external?: boolean;
	/** Target locale for internal links (language switcher, cross-locale links). */
	locale?: Locale;
	/** Accessible name when the visible text is decorative or abbreviated. */
	ariaLabel?: string;
	className?: string;
};

const ArrowIcon = () => (
	<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
		<path
			d="M3 12h17M13 5l7 7-7 7"
			stroke="currentColor"
			strokeWidth="1.25"
			vectorEffect="non-scaling-stroke"
		/>
	</svg>
);

const ExternalIcon = () => (
	<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
		<path
			d="M7 17 17 7M9 7h8v8"
			stroke="currentColor"
			strokeWidth="1.25"
			vectorEffect="non-scaling-stroke"
		/>
	</svg>
);

/**
 * Text link with a drawn arrow and a hairline underline that draws in on hover.
 * The quiet way to leave a section — "all objects", "details", the studio
 * credit. Lives on the shared `.arrow-link` primitive.
 */
export default function ArrowLink({
	href,
	children,
	external = false,
	locale,
	ariaLabel,
	className,
}: ArrowLinkProps) {
	const classes = ['arrow-link', className].filter(Boolean).join(' ');

	if (external) {
		return (
			<a
				className={classes}
				href={href}
				aria-label={ariaLabel}
				target="_blank"
				rel="noreferrer"
			>
				<span>{children}</span>
				<ExternalIcon />
			</a>
		);
	}

	return (
		<Link className={classes} href={href} locale={locale} aria-label={ariaLabel}>
			<span>{children}</span>
			<ArrowIcon />
		</Link>
	);
}
