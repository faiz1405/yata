import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { NewsHeroSection } from '@/components/frontend/sections/news-hero-section'
import { NewsStoriesBrowser } from '@/components/frontend/sections/news-stories-browser'
import { JsonLd } from '@/components/frontend/ui/json-ld'
import { getPublishedStories } from '@/lib/payload-queries'
import { buildNewsListSchema, buildPageMetadata } from '@/lib/seo'

export interface NewsStoriesPageProps {
	params: Promise<{ locale: string }>
}

export const generateMetadata = async ({
	params,
}: NewsStoriesPageProps): Promise<Metadata> => {
	const { locale: rawLocale } = await params
	const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
	const dict = getDictionary(locale)

	return buildPageMetadata({
		title: dict.metadata.newsTitle,
		description: dict.metadata.newsDescription,
		path: '/news-stories',
		locale,
		ogImage: '/images/news/hero-photo.png',
		ogImageAlt: dict.metadata.newsOgAlt,
	})
}

const NewsStoriesPage: React.FC<NewsStoriesPageProps> = async ({ params }) => {
	const { locale: rawLocale } = await params
	if (!isLocale(rawLocale)) {
		notFound()
	}

	const locale: Locale = rawLocale
	const stories = await getPublishedStories(locale)

	return (
		<div className='bg-[#FCF7F8] text-[#131A33] overflow-x-clip'>
			<JsonLd data={buildNewsListSchema(locale)} />
			<NewsHeroSection locale={locale} />
			<NewsStoriesBrowser stories={stories} locale={locale} />
		</div>
	)
}

export default NewsStoriesPage
