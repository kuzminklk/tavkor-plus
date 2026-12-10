export type RuleTone = 'default' | 'strong' | 'accent';

export type RuleProps = {
	/** Hairline weight/colour. `accent` is the signal orange. */
	tone?: RuleTone;
	className?: string;
};

/**
 * One-pixel rule — the catalogue's only horizontal divider. Structural and
 * decorative at once; a real `<hr>` so it is announced as a separator.
 */
export default function Rule({tone = 'default', className}: RuleProps) {
	const toneClass = tone === 'strong' ? 'rule--strong' : tone === 'accent' ? 'rule--accent' : '';

	return <hr className={['rule', toneClass, className].filter(Boolean).join(' ')} />;
}
