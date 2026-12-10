import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import {getProject, projectSlugs, projects} from '@/content/projects';
import ProjectHero from '@/components/sections/projects/ProjectHero';
import ProjectRecord from '@/components/sections/projects/ProjectRecord';
import ProjectGallery from '@/components/sections/projects/ProjectGallery';
import ProjectNext from '@/components/sections/projects/ProjectNext';
import ProjectsCta from '@/components/sections/projects/ProjectsCta';

type ProjectPageProps = {
	params: Promise<{locale: string; slug: string}>;
};

export function generateStaticParams() {
	return routing.locales.flatMap((locale) => projectSlugs.map((slug) => ({locale, slug})));
}

export async function generateMetadata({params}: ProjectPageProps): Promise<Metadata> {
	const {locale: requested, slug} = await params;
	if (!hasLocale(routing.locales, requested)) return {};

	const project = getProject(slug);
	if (!project) return {};

	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'projects'});
	const meta = await getTranslations({locale, namespace: 'meta'});

	return pageMetadata({
		locale,
		path: `/projects/${project.slug}`,
		title: t(`items.${project.slug}.title`),
		description: t(`items.${project.slug}.summary`),
		imageAlt: meta('ogAlt'),
	});
}

/**
 * One object of the built catalogue. Statically generated from
 * `projectSlugs`; an unknown slug reaches the localized 404. The page follows
 * the catalogue rhythm: hero + full-bleed cover, record sheet (facts, prose,
 * scope), documentary gallery, next object, contact band.
 */
export default async function ProjectPage({params}: ProjectPageProps) {
	const {locale: requested, slug} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();

	const locale = requested as Locale;
	setRequestLocale(locale);

	const project = getProject(slug);
	if (!project) notFound();

	const position = projects.findIndex((entry) => entry.slug === project.slug);
	const next = projects[(position + 1) % projects.length] ?? projects[0];
	if (!next) notFound();

	return (
		<>
			<ProjectHero project={project} />
			<ProjectRecord project={project} />
			<ProjectGallery project={project} />
			<ProjectNext next={next} />
			<ProjectsCta />
		</>
	);
}
