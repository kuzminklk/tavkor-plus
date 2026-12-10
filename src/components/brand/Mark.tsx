type MarkProps = {
	/** Rendered edge length in px. */
	size?: number;
	/** Optional accessible name; without it the mark is decorative. */
	title?: string;
	className?: string;
};

/**
 * Brand mark — a plumb-line crosshair: the builder's surveying grammar.
 * Drawn as SVG with `currentColor` hairlines and a single signal-orange centre,
 * so it inverts inside `.dark-room`.
 */
export default function Mark({size = 28, title, className}: MarkProps) {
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
			{/* Crosshair: horizontal hairline and plumb line. */}
			<path
				d="M2 12H30"
				stroke="currentColor"
				strokeWidth="1"
				vectorEffect="non-scaling-stroke"
			/>
			<path
				d="M16 2V22"
				stroke="currentColor"
				strokeWidth="1"
				vectorEffect="non-scaling-stroke"
			/>
			{/* Plumb bob. */}
			<circle
				cx="16"
				cy="26"
				r="2.25"
				stroke="currentColor"
				strokeWidth="1"
				vectorEffect="non-scaling-stroke"
			/>
			{/* Signal-orange centre — the only colour in the mark. */}
			<rect x="14.5" y="10.5" width="3" height="3" fill="var(--accent)" />
		</svg>
	);
}
