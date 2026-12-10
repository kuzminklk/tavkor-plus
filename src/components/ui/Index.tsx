import type {ReactNode} from 'react';

export type IndexProps = {
	/** Catalogue number or short code, e.g. "01" or "AZS-77". */
	children: ReactNode;
	/** Render as a block when the index sits above a title. */
	as?: 'span' | 'div';
	className?: string;
};

/**
 * Catalogue index in the accent marker colour (`--accent-ink`, AA-safe on
 * paper, lifted on dark). The `01`–`22` numbering of the built catalogue.
 */
export default function Index({children, as: Tag = 'span', className}: IndexProps) {
	return <Tag className={['index', className].filter(Boolean).join(' ')}>{children}</Tag>;
}
