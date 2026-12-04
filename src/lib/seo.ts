import type { Metadata } from 'next'
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { SITE_INFO, type StoryItem } from '@/data/yata-data'
import { getFallbackWhatWeDoCards } from '@/data/yata-data-en'

const resolveSiteUrl = (): string => {
	const rawUrl =
		process.env.NEXT_PUBLIC_SITE_URL ||
		process.env.VERCEL_PROJECT_PRODUCTION_URL ||
		process.env.VERCEL_URL ||
		'http://localhost:3000'
	const withProtocol = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`
	return withProtocol.replace(/\/$/, '')
}

export const SITE_URL = resolveSiteUrl()

export const isIndexingEnabled = (): boolean => {
	return process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true'
}

export const getRobotsMetadata = (): NonNullable<Metadata['robots']> => {
	if (isIndexingEnabled()) {
		return {
			index: true,
			follow: true,
		}
	}

	return {
		index: false,
		follow: false,
		nocache: true,
		noarchive: true,
		nosnippet: true,
		noimageindex: true,
		googleBot: {
			index: false,
			follow: false,
			nocache: true,
			noarchive: true,
			nosnippet: true,
			noimageindex: true,
		},
	}
}

export const DEFAULT_OG_IMAGE = '/images/home/hero-kv.png'

const getSchemaLanguageTag = (locale: Locale): string => {
	return locale === 'en' ? 'en-US' : 'id-ID'
}

const getOpenGraphLocale = (locale: Locale): string => {
	return locale === 'en' ? 'en_US' : 'id_ID'
}

export const toAbsoluteUrl = (path: string): string => {
	if (path.startsWith('http://') || path.startsWith('https://')) {
		return path
	}
	const normalized = path.startsWith('/') ? path : `/${path}`
	return `${SITE_URL}${normalized}`
}

export interface PageMetadataInput {
	title: string
	absoluteTitle?: boolean
	description: string
	path: string
	locale?: Locale
	ogImage?: string
	ogImageAlt?: string
	type?: 'website' | 'article'
	publishedTime?: string
}

export const buildPageMetadata = ({
	title,
	absoluteTitle = false,
	description,
	path,
	locale = DEFAULT_LOCALE,
	ogImage = DEFAULT_OG_IMAGE,
	ogImageAlt = 'Yayasan Aswana Tumbuh Ananda (YATA)',
	type = 'website',
	publishedTime,
}: PageMetadataInput): Metadata => {
	const idPath = localizePath(path, 'id')
	const enPath = localizePath(path, 'en')
	const canonicalPath = locale === 'en' ? enPath : idPath

	return {
		title: absoluteTitle ? { absolute: title } : title,
		description,
		alternates: {
			canonical: canonicalPath,
			languages: {
				id: idPath,
				en: enPath,
				'x-default': idPath,
			},
		},
		robots: getRobotsMetadata(),
		openGraph: {
			type,
			locale: getOpenGraphLocale(locale),
			alternateLocale: [locale === 'en' ? 'id_ID' : 'en_US'],
			url: canonicalPath,
			siteName: `${SITE_INFO.legalName} (${SITE_INFO.name})`,
			title,
			description,
			...(publishedTime ? { publishedTime } : {}),
			images: [
				{
					url: ogImage,
					alt: ogImageAlt,
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [ogImage],
		},
	}
}

export interface BreadcrumbItem {
	name: string
	path: string
}

export const buildBreadcrumbNode = (items: BreadcrumbItem[]): Record<string, unknown> => ({
	'@type': 'BreadcrumbList',
	itemListElement: items.map((item, index) => ({
		'@type': 'ListItem',
		position: index + 1,
		name: item.name,
		item: toAbsoluteUrl(item.path),
	})),
})

export const buildOrganizationGraph = (locale: Locale = DEFAULT_LOCALE): Record<string, unknown> => ({
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'NGO',
			'@id': `${SITE_URL}/#organization`,
			name: SITE_INFO.legalName,
			alternateName: SITE_INFO.name,
			url: SITE_URL,
			email: SITE_INFO.email,
			telephone: SITE_INFO.phone,
			address: {
				'@type': 'PostalAddress',
				streetAddress: SITE_INFO.addressLine1,
				addressLocality: locale === 'en' ? 'South Jakarta' : 'Jakarta Selatan',
				addressRegion: 'DKI Jakarta',
				postalCode: '12730',
				addressCountry: 'ID',
			},
			sameAs: [SITE_INFO.jbc.url],
		},
		{
			'@type': 'WebSite',
			'@id': `${SITE_URL}/#website`,
			url: SITE_URL,
			name: `${SITE_INFO.legalName} (${SITE_INFO.name})`,
			inLanguage: getSchemaLanguageTag(locale),
			publisher: { '@id': `${SITE_URL}/#organization` },
		},
	],
})

export const buildAboutPageSchema = (locale: Locale = DEFAULT_LOCALE): Record<string, unknown> => {
	const dict = getDictionary(locale)
	const aboutPath = localizePath('/about', locale)
	const homePath = localizePath('/', locale)

	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'AboutPage',
				'@id': `${toAbsoluteUrl(aboutPath)}#webpage`,
				url: toAbsoluteUrl(aboutPath),
				name: `${dict.metadata.aboutTitle} | ${SITE_INFO.name}`,
				inLanguage: getSchemaLanguageTag(locale),
				isPartOf: { '@id': `${SITE_URL}/#website` },
				about: { '@id': `${SITE_URL}/#organization` },
			},
			buildBreadcrumbNode([
				{ name: dict.breadcrumbs.home, path: homePath },
				{ name: dict.breadcrumbs.about, path: aboutPath },
			]),
		],
	}
}

export const buildWhatWeDoSchema = (locale: Locale = DEFAULT_LOCALE): Record<string, unknown> => {
	const dict = getDictionary(locale)
	const whatWeDoPath = localizePath('/what-we-do', locale)
	const homePath = localizePath('/', locale)
	const cards = getFallbackWhatWeDoCards(locale)

	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'CollectionPage',
				'@id': `${toAbsoluteUrl(whatWeDoPath)}#webpage`,
				url: toAbsoluteUrl(whatWeDoPath),
				name: `${dict.metadata.whatWeDoTitle} | ${SITE_INFO.name}`,
				inLanguage: getSchemaLanguageTag(locale),
				isPartOf: { '@id': `${SITE_URL}/#website` },
				mainEntity: {
					'@type': 'ItemList',
					itemListElement: cards.map((card, index) => ({
						'@type': 'ListItem',
						position: index + 1,
						item: {
							'@type': 'Service',
							'@id': `${toAbsoluteUrl(whatWeDoPath)}#${card.slug}`,
							name: `${card.titleLines[0]} ${card.titleLines[1]}`,
							description: card.description,
							provider: { '@id': `${SITE_URL}/#organization` },
							areaServed: {
								'@type': 'Country',
								name: 'Indonesia',
							},
						},
					})),
				},
			},
			buildBreadcrumbNode([
				{ name: dict.breadcrumbs.home, path: homePath },
				{ name: dict.breadcrumbs.whatWeDo, path: whatWeDoPath },
			]),
		],
	}
}

export const buildNewsListSchema = (locale: Locale = DEFAULT_LOCALE): Record<string, unknown> => {
	const dict = getDictionary(locale)
	const newsPath = localizePath('/news-stories', locale)
	const homePath = localizePath('/', locale)

	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'CollectionPage',
				'@id': `${toAbsoluteUrl(newsPath)}#webpage`,
				url: toAbsoluteUrl(newsPath),
				name: `${dict.metadata.newsTitle} | ${SITE_INFO.name}`,
				inLanguage: getSchemaLanguageTag(locale),
				isPartOf: { '@id': `${SITE_URL}/#website` },
				publisher: { '@id': `${SITE_URL}/#organization` },
			},
			buildBreadcrumbNode([
				{ name: dict.breadcrumbs.home, path: homePath },
				{ name: dict.breadcrumbs.newsStories, path: newsPath },
			]),
		],
	}
}

export const buildStorySchema = (
	story: StoryItem,
	locale: Locale = DEFAULT_LOCALE
): Record<string, unknown> => {
	const dict = getDictionary(locale)
	const homePath = localizePath('/', locale)
	const newsPath = localizePath('/news-stories', locale)
	const storyPath = localizePath(`/news-stories/${story.slug}`, locale)
	const pageUrl = toAbsoluteUrl(storyPath)
	const isPodcast = story.category === 'Podcast'
	const inLanguage = getSchemaLanguageTag(locale)

	const mainEntity: Record<string, unknown> = isPodcast
		? {
				'@type': 'PodcastEpisode',
				'@id': `${pageUrl}#episode`,
				name: story.title,
				description: story.excerpt,
				url: pageUrl,
				inLanguage,
				image: toAbsoluteUrl(story.image),
				datePublished: story.isoDate ?? story.date,
				partOfSeries: {
					'@type': 'PodcastSeries',
					name: 'YATA Conversations',
					publisher: { '@id': `${SITE_URL}/#organization` },
				},
				...(story.youtubeUrl
					? {
							associatedMedia: {
								'@type': 'VideoObject',
								name: story.title,
								description: story.excerpt,
								thumbnailUrl: toAbsoluteUrl(story.image),
								uploadDate: story.isoDate ?? story.date,
								contentUrl: story.youtubeUrl,
							},
						}
					: {}),
			}
		: {
				'@type': 'BlogPosting',
				'@id': `${pageUrl}#article`,
				headline: story.title,
				description: story.excerpt,
				inLanguage,
				image: toAbsoluteUrl(story.image),
				datePublished: story.isoDate ?? story.date,
				dateModified: story.isoDate ?? story.date,
				author: {
					'@type': 'Person',
					name: story.author,
				},
				publisher: { '@id': `${SITE_URL}/#organization` },
				mainEntityOfPage: {
					'@type': 'WebPage',
					'@id': pageUrl,
				},
			}

	return {
		'@context': 'https://schema.org',
		'@graph': [
			mainEntity,
			buildBreadcrumbNode([
				{ name: dict.breadcrumbs.home, path: homePath },
				{ name: dict.breadcrumbs.newsStories, path: newsPath },
				{ name: story.title, path: storyPath },
			]),
		],
	}
}

export const buildContactPageSchema = (locale: Locale = DEFAULT_LOCALE): Record<string, unknown> => {
	const dict = getDictionary(locale)
	const contactPath = localizePath('/contact', locale)
	const homePath = localizePath('/', locale)

	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'ContactPage',
				'@id': `${toAbsoluteUrl(contactPath)}#webpage`,
				url: toAbsoluteUrl(contactPath),
				name: `${dict.metadata.contactTitle} | ${SITE_INFO.name}`,
				inLanguage: getSchemaLanguageTag(locale),
				isPartOf: { '@id': `${SITE_URL}/#website` },
				about: { '@id': `${SITE_URL}/#organization` },
			},
			buildBreadcrumbNode([
				{ name: dict.breadcrumbs.home, path: homePath },
				{ name: dict.breadcrumbs.contact, path: contactPath },
			]),
		],
	}
}
