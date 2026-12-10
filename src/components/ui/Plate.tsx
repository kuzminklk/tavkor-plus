import type {CSSProperties, ReactNode} from 'react';
import type {MediaImage} from '@/content/media';
import Crosshair from '@/components/brand/Crosshair';

/** Width of the small variant written by `scripts/fetch-images.py`. */
const SMALL_WIDTH = 900;

/**
 * Derives the small plate path from the large one: `cover.webp` → `cover-900.webp`.
 * Every `MediaImage` shipped by the media manifest has exactly that sibling, so
 * the component never has to fetch a directory listing.
 */
export function smallVariantSrc(src: string): string {
	const extension = src.lastIndexOf('.webp');
	if (extension === -1) return src;
	return `${src.slice(0, extension)}-${SMALL_WIDTH}${src.slice(extension)}`;
}

export type PlateProps = {
	/** Large plate descriptor from `src/content/media.ts` ({src, width, height}). */
	image: MediaImage;
	/**
	 * Localised alternative text describing the photograph. Pass an empty
	 * string for a purely decorative plate, which is then hidden from AT.
	 */
	alt: string;
	/** Catalogue number shown before the caption, e.g. "04". */
	index?: string;
	/** Primary caption, usually the object title (may be a link). */
	title?: ReactNode;
	/** Mono metadata line, e.g. "РУП «…» · Слоним · 2025". */
	meta?: ReactNode;
	/** Optional prose caption under the meta line. */
	caption?: ReactNode;
	/** Responsive `sizes` attribute; tune per plate slot. */
	sizes?: string;
	/** First-viewport plate: eager + high fetch priority. */
	priority?: boolean;
	/** Registration crosshairs on the frame corners (decorative). */
	crosshairs?: boolean;
	/** Paper mat + hairline frame; false renders a full-bleed/bare plate. */
	framed?: boolean;
	/** CSS aspect-ratio for a cropped plate, e.g. "4 / 3". */
	ratio?: string;
	/** object-position for a cropped plate, e.g. "center 30%". */
	position?: string;
	/** Layout classes from the consuming section (grid spans, offsets). */
	className?: string;
	style?: CSSProperties;
};

/**
 * Framed documentary plate with catalogue caption — the core visual unit of
 * «Каталог построенного». Renders a responsive `srcSet` (large + "-900" small
 * variant) from the intrinsic dimensions in the media manifest.
 *
 * Wrap the plate in `<a className="plate-link">` / next-intl `<Link>` to get
 * the image-scale and drawn-title hover behaviour.
 */
export default function Plate({
	image,
	alt,
	index,
	title,
	meta,
	caption,
	sizes = '(min-width: 64em) 50vw, 100vw',
	priority = false,
	crosshairs = true,
	framed = true,
	ratio,
	position,
	className,
	style,
}: PlateProps) {
	const hasCaption = Boolean(index || title || meta || caption);
	const hasSmallVariant = image.width > SMALL_WIDTH;
	const srcSet = hasSmallVariant
		? `${image.src} ${image.width}w, ${smallVariantSrc(image.src)} ${SMALL_WIDTH}w`
		: undefined;

	return (
		<figure
			className={['plate', !framed && 'plate--bare', className].filter(Boolean).join(' ')}
			style={style}
		>
			<div className="plate__frame">
				{crosshairs ? (
					<span className="plate__crosshairs" aria-hidden="true">
						<Crosshair
							className="plate__crosshair plate__crosshair--start-start"
							size={14}
						/>
						<Crosshair
							className="plate__crosshair plate__crosshair--start-end"
							size={14}
						/>
						<Crosshair
							className="plate__crosshair plate__crosshair--end-start"
							size={14}
						/>
						<Crosshair
							className="plate__crosshair plate__crosshair--end-end"
							size={14}
						/>
					</span>
				) : null}
				<div
					className="plate__media"
					data-cover={ratio ? 'true' : undefined}
					style={ratio ? {aspectRatio: ratio} : undefined}
				>
					{/* Plates are pre-optimized local WebP (large + "-900"); next/image
					    would re-encode them and break the offline media pipeline. */}
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img
						className="plate__img"
						src={image.src}
						srcSet={srcSet}
						sizes={sizes}
						width={image.width}
						height={image.height}
						alt={alt}
						loading={priority ? 'eager' : 'lazy'}
						decoding={priority ? 'sync' : 'async'}
						fetchPriority={priority ? 'high' : 'auto'}
						style={position ? {objectPosition: position} : undefined}
					/>
				</div>
			</div>
			{hasCaption ? (
				<figcaption
					className={`plate__caption ${index ? '' : 'plate__caption--plain'}`.trim()}
				>
					{index ? <span className="index">{index}</span> : null}
					<span className="plate__body">
						{title ? <span className="plate__title">{title}</span> : null}
						{meta ? <span className="plate__meta">{meta}</span> : null}
						{caption ? <span className="plate__text">{caption}</span> : null}
					</span>
				</figcaption>
			) : null}
		</figure>
	);
}
