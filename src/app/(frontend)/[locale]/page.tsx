import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { HomeHeroSection } from '@/components/frontend/sections/home-hero-section'
import { HomeAboutSection } from '@/components/frontend/sections/home-about-section'
import { HomeProgramSection } from '@/components/frontend/sections/home-program-section'
import { HomeNewsSection } from '@/components/frontend/sections/home-news-section'
import { getHomePrograms, getPublishedStories } from '@/lib/payload-queries'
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

	return buildPageMetadata({
		title: dict.metadata.homeTitle,
		absoluteTitle: true,
		description: dict.metadata.homeDescription,
		path: '/',
		locale,
		ogImage: '/images/home/hero-kv.png',
		ogImageAlt: dict.metadata.homeOgAlt,
	})
}

const HomePage: React.FC<HomePageProps> = async ({ params }) => {
	const { locale: rawLocale } = await params
	if (!isLocale(rawLocale)) {
		notFound()
	}

	const locale: Locale = rawLocale
	const [programs, stories] = await Promise.all([
		getHomePrograms(locale),
		getPublishedStories(locale),
	])
	const featuredHomeStories = stories.slice(0, 3)

	return (
		<>
			<HomeHeroSection locale={locale} />
			<HomeAboutSection locale={locale} />

			<div className='relative overflow-hidden bg-[#FCF7F8]'>
				<HomeProgramSection cards={programs} locale={locale} />
				<HomeNewsSection stories={featuredHomeStories} locale={locale} />
			</div>
		</>
	)
}

export default HomePage
