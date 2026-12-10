import {getTranslations} from 'next-intl/server';
import {projectGallery} from '@/content/media';
import type {Project} from '@/content/projects';
import Plate from '@/components/ui/Plate';
import Reveal from '@/components/ui/Reveal';
import styles from './ProjectGallery.module.css';

export type ProjectGalleryProps = {
	project: Project;
};

type ProjectCopy = {
	title: string;
};

/**
 * The documentary gallery of one object. The cover plate already opened the
 * page, so the gallery lists the remaining photographs as framed plates with
 * catalogue captions (`05.01` — object number, plate number) in an asymmetric
 * grid. The section disappears when the manifest has no additional plates.
 */
export default async function ProjectGallery({project}: ProjectGalleryProps) {
	const t = await getTranslations('projects');
	const common = await getTranslations('common');

	const [cover, ...gallery] = projectGallery(project.slug);
	if (!cover || gallery.length === 0) return null;

	const copy = t.raw(`items.${project.slug}`) as ProjectCopy;
	const alt = common('labels.photoAlt', {title: copy.title});
	const meta = [
		t(`customers.${project.customer}`),
		t(`cities.${project.city}`),
		String(project.year),
	].join(' · ');

	return (
		<section className={`section section--tight ${styles.root}`}>
			<div className="container">
				<div className={styles.head}>
					<div className={styles.headMain}>
						<h2 className={styles.title}>{t('detail.galleryTitle')}</h2>
					</div>
					<p className={styles.count}>
						<span className="index">{project.no}</span>
					</p>
				</div>

				<ul className={styles.list}>
					{gallery.map((image, position) => {
						// 4n rhythm: wide landscape band → tall portrait plate →
						// tall portrait plate → wide landscape band, mirrored.
						const slot = position % 4;
						return (
							<li key={image.src} className={styles.cell}>
								<Reveal delay={(position % 2) * 90}>
									<Plate
										image={image}
										alt={alt}
										index={`${project.no}.${String(position + 1).padStart(2, '0')}`}
										title={copy.title}
										meta={meta}
										ratio={slot === 1 || slot === 2 ? '3 / 4' : '3 / 2'}
										sizes="(min-width: 64em) 50vw, 100vw"
									/>
								</Reveal>
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
