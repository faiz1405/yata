import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { HomeHeroSection } from '@/components/frontend/sections/home-hero-section'
import { HomeAboutSection } from '@/components/frontend/sections/home-about-section'
import { HomeProgramSection } from '@/components/frontend/sections/home-program-section'
import { HomeNewsSection } from '@/components/frontend/sections/home-news-section'
import { HomeLivePreview } from '@/components/frontend/sections/home-live-preview'
import {
	getHomePageContent,
	getPublishedStories,
	isDraftModeEnabled,
} from '@/lib/payload-queries'
import { buildPageMetadata } from '@/lib/seo'

export interface HomePageProps {
	params: Promise<{ locale: string }>
}

export const generateMetadata = async ({
	params,
}: HomePageProps): Promise<Metadata> => {
	const { locale: rawLocale } = await params
	const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
	const dict = getDictionary(locale)
	const homeContent = await getHomePageContent(locale)

	return buildPageMetadata({
		title: dict.metadata.homeTitle,
		absoluteTitle: true,
		description: homeContent.heroDescription || dict.metadata.homeDescription,
		path: '/',
		locale,
		ogImage: homeContent.heroImageDesktop,
		ogImageAlt: homeContent.heroImageAlt || dict.metadata.homeOgAlt,
	})
}

const HomePage: React.FC<HomePageProps> = async ({ params }) => {
	const { locale: rawLocale } = await params
	if (!isLocale(rawLocale)) {
		notFound()
	}

	const locale: Locale = rawLocale
	const [homeContent, stories, isDraftMode] = await Promise.all([
		getHomePageContent(locale),
		getPublishedStories(locale),
		isDraftModeEnabled(),
	])
	const featuredHomeStories = stories.slice(0, 3)

	if (isDraftMode) {
		return (
			<HomeLivePreview
				initialContent={homeContent}
				stories={featuredHomeStories}
				locale={locale}
			/>
		)
	}

	return (
		<>
			<HomeHeroSection locale={locale} content={homeContent} />
			<HomeAboutSection locale={locale} content={homeContent} />

			<div className='relative overflow-hidden bg-[#FCF7F8]'>
				<HomeProgramSection
					cards={homeContent.programCards}
					locale={locale}
					heading={homeContent.programsHeading}
				/>
				<HomeNewsSection
					stories={featuredHomeStories}
					locale={locale}
					heading={homeContent.newsHeading}
				/>
			</div>
		</>
	)
}

export default HomePage
