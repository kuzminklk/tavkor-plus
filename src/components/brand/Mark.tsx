type MarkProps = {
	/** Rendered edge length in px. */
	size?: number;
	/** Optional accessible name; without it the mark is decorative. */
	title?: string;
	className?: string;
	/** `true` renders the paper-on-black stamp used by favicons and OG cards. */
	stamp?: boolean;
};

/**
 * Brand mark — a stylized version of the company's original skyline monogram:
 * three ink slabs of ascending height with bevelled rooftops, separated by two
 * red slots, standing on a hairline ground. The original mark is four towers
 * with small red bars at their base; this is the catalogue's stricter reading of
 * the same idea — no outline, no gloss, one red spice.
 *
 * The slabs inherit `currentColor`, so the mark inverts inside `.dark-room`;
 * the slots always use the brand red token.
 */
export default function Mark({size = 28, title, className, stamp = false}: MarkProps) {
	const labelled = Boolean(title);

	return (
		<svg
			className={className}
			width={size}
			height={size}
			viewBox="0 0 32 32"
			fill="none"
			role={labelled ? 'img' : undefined}
			aria-hidden={labelled ? undefined : true}
			aria-label={title}
			focusable="false"
		>
			{title ? <title>{title}</title> : null}
			{stamp ? <rect width="32" height="32" fill="currentColor" /> : null}
			{/* Three slabs — short, tall, medium — with bevelled rooftops. */}
			<path d="M5 18H9V28H5Z" fill={stamp ? 'var(--black)' : 'currentColor'} />
			<path d="M11 28V11L16 6V28H11Z" fill={stamp ? 'var(--black)' : 'currentColor'} />
			<path d="M18 28V15L23 11V28H18Z" fill={stamp ? 'var(--black)' : 'currentColor'} />
			{/* Red slots between the slabs. */}
			<rect x="9.25" y="23" width="1.25" height="5" fill="var(--accent)" />
			<rect x="16.25" y="20" width="1.25" height="8" fill="var(--accent)" />
			{/* Ground line: the plinth the catalogue stands on. */}
			<path
				d="M3 29H29"
				stroke={stamp ? 'var(--black)' : 'currentColor'}
				strokeWidth="1"
				vectorEffect="non-scaling-stroke"
			/>
		</svg>
	);
}
