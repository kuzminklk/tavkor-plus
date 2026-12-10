import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import PageHero from '@/components/ui/PageHero';
import ContactsOffices from '@/components/sections/contacts/ContactsOffices';
import ContactsPeople from '@/components/sections/contacts/ContactsPeople';
import ContactsRequisites from '@/components/sections/contacts/ContactsRequisites';
import ContactsCta from '@/components/sections/contacts/ContactsCta';

type ContactsPageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: ContactsPageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'contacts.meta'});

	return pageMetadata({
		locale,
		path: '/contacts',
		title: t('title'),
		description: t('description'),
	});
}

/**
 * Contacts — the two offices with localised address lines, phones and map
 * links, the leadership directory, the legal requisites and one dark closing
 * band with the switchboard number.
 */
export default async function ContactsPage({params}: ContactsPageProps) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	const t = await getTranslations({locale, namespace: 'contacts'});

	return (
		<>
			<PageHero
				kicker={t('hero.kicker')}
				title={t('hero.title')}
				lead={t('hero.lead')}
				aside={<span className="label">{t('hero.aside')}</span>}
			/>
			<ContactsOffices locale={locale} />
			<ContactsPeople locale={locale} />
			<ContactsRequisites locale={locale} />
			<ContactsCta locale={locale} />
		</>
	);
}
