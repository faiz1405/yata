import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { AboutHeroSection } from '@/components/frontend/sections/about-hero-section'
import { AboutHistorySection } from '@/components/frontend/sections/about-history-section'
import { AboutValuesSection } from '@/components/frontend/sections/about-values-section'
import { AboutMissionSection } from '@/components/frontend/sections/about-mission-section'
import { AboutTeamSection } from '@/components/frontend/sections/about-team-section'
import { JbcPartnerSection } from '@/components/frontend/layout/jbc-partner-section'
import { JsonLd } from '@/components/frontend/ui/json-ld'
import { getSiteSettings, getTeamMembers } from '@/lib/payload-queries'
import { buildAboutPageSchema, buildPageMetadata } from '@/lib/seo'

export interface AboutPageProps {
	params: Promise<{ locale: string }>
}

export const generateMetadata = async ({
	params,
}: AboutPageProps): Promise<Metadata> => {
	const { locale: rawLocale } = await params
	const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
	const dict = getDictionary(locale)

	return buildPageMetadata({
		title: dict.metadata.aboutTitle,
		description: dict.metadata.aboutDescription,
		path: '/about',
		locale,
		ogImage: '/images/about/hero-photo.png',
		ogImageAlt: dict.metadata.aboutOgAlt,
	})
}

const AboutPage: React.FC<AboutPageProps> = async ({ params }) => {
	const { locale: rawLocale } = await params
	if (!isLocale(rawLocale)) {
		notFound()
	}

	const locale: Locale = rawLocale
	const [members, siteSettings] = await Promise.all([
		getTeamMembers(locale),
		getSiteSettings(locale),
	])

	return (
		<div className='bg-[#FCF7F8] text-[#131A33] overflow-x-clip'>
			<JsonLd data={buildAboutPageSchema(locale)} />
			<AboutHeroSection locale={locale} />
			<AboutHistorySection locale={locale} />
			<AboutValuesSection locale={locale} />
			<AboutMissionSection locale={locale} />
			<AboutTeamSection members={members} locale={locale} />
			<JbcPartnerSection settings={siteSettings} locale={locale} />
		</div>
	)
}

export default AboutPage
