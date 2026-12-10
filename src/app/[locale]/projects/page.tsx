import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import {projectCategories, projects} from '@/content/projects';
import PageHero from '@/components/ui/PageHero';
import ProjectsCatalogue, {
	type ProjectsCatalogueCounts,
} from '@/components/sections/projects/ProjectsCatalogue';
import ProjectRow from '@/components/sections/projects/ProjectRow';

type ProjectsPageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: ProjectsPageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};

	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'projects'});
	const meta = await getTranslations({locale, namespace: 'meta'});

	return pageMetadata({
		locale,
		path: '/projects',
		title: t('meta.title'),
		description: t('meta.description'),
		imageAlt: meta('ogAlt'),
	});
}

/**
 * Projects hub — «the catalogue proper». A shared PageHero states the register
 * (22 objects, 2017–2026), then the interactive filter bar and the numbered
 * rows; every row is server-rendered so the catalogue reads without JavaScript.
 */
export default async function ProjectsPage({params}: ProjectsPageProps) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();

	const locale = requested as Locale;
	setRequestLocale(locale);

	const t = await getTranslations({locale, namespace: 'projects'});

	const counts: ProjectsCatalogueCounts = {all: projects.length} as ProjectsCatalogueCounts;
	for (const category of projectCategories) {
		counts[category] = projects.filter((project) => project.category === category).length;
	}

	return (
		<>
			<PageHero
				kicker={t('hero.kicker')}
				index="01—22"
				title={t('hero.title')}
				lead={t('hero.lead')}
				aside={t('hero.aside')}
			/>

			<ProjectsCatalogue counts={counts}>
				{projects.map((project) => (
					<ProjectRow key={project.slug} project={project} />
				))}
			</ProjectsCatalogue>
		</>
	);
}
