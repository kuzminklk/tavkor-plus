type CrosshairProps = {
	/** Rendered edge length in px. */
	size?: number;
	className?: string;
};

/**
 * Registration crosshair (+) used to mark plate corners, catalogue rows and
 * section starts. Hairline strokes inherit `currentColor`, so the marks pick up
 * the token-mapped line colour of whatever surface they sit on. Decorative.
 */
export default function Crosshair({size = 14, className}: CrosshairProps) {
	return (
		<svg
			className={className}
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="none"
			aria-hidden="true"
			focusable="false"
		>
			<path
				d="M12 1V23M1 12H23"
				stroke="currentColor"
				strokeWidth="1"
				vectorEffect="non-scaling-stroke"
			/>
		</svg>
	);
}
