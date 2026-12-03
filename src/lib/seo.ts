import type { Metadata } from 'next'
import {
	SITE_INFO,
	WHAT_WE_DO_CARDS,
	type StoryItem,
} from '@/data/yata-data'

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
	ogImage = DEFAULT_OG_IMAGE,
	ogImageAlt = 'Yayasan Aswana Tumbuh Ananda (YATA)',
	type = 'website',
	publishedTime,
}: PageMetadataInput): Metadata => {
	const canonicalPath = path === '/' ? '/' : path

	return {
		title: absoluteTitle ? { absolute: title } : title,
		description,
		alternates: {
			canonical: canonicalPath,
		},
		robots: getRobotsMetadata(),
		openGraph: {
			type,
			locale: 'id_ID',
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

export const buildOrganizationGraph = (): Record<string, unknown> => ({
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
				addressLocality: 'Jakarta Selatan',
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
			inLanguage: 'id-ID',
			publisher: { '@id': `${SITE_URL}/#organization` },
		},
	],
})

export const buildAboutPageSchema = (): Record<string, unknown> => ({
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'AboutPage',
			'@id': `${SITE_URL}/about#webpage`,
			url: `${SITE_URL}/about`,
			name: `Tentang Kami | ${SITE_INFO.name}`,
			inLanguage: 'id-ID',
			isPartOf: { '@id': `${SITE_URL}/#website` },
			about: { '@id': `${SITE_URL}/#organization` },
		},
		buildBreadcrumbNode([
			{ name: 'Beranda', path: '/' },
			{ name: 'Tentang Kami', path: '/about' },
		]),
	],
})

export const buildWhatWeDoSchema = (): Record<string, unknown> => ({
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'CollectionPage',
			'@id': `${SITE_URL}/what-we-do#webpage`,
			url: `${SITE_URL}/what-we-do`,
			name: `Upaya Kami | ${SITE_INFO.name}`,
			inLanguage: 'id-ID',
			isPartOf: { '@id': `${SITE_URL}/#website` },
			mainEntity: {
				'@type': 'ItemList',
				itemListElement: WHAT_WE_DO_CARDS.map((card, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					item: {
						'@type': 'Service',
						'@id': `${SITE_URL}/what-we-do#${card.slug}`,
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
			{ name: 'Beranda', path: '/' },
			{ name: 'Upaya Kami', path: '/what-we-do' },
		]),
	],
})

export const buildNewsListSchema = (): Record<string, unknown> => ({
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'CollectionPage',
			'@id': `${SITE_URL}/news-stories#webpage`,
			url: `${SITE_URL}/news-stories`,
			name: `Kabar & Inspirasi | ${SITE_INFO.name}`,
			inLanguage: 'id-ID',
			isPartOf: { '@id': `${SITE_URL}/#website` },
			publisher: { '@id': `${SITE_URL}/#organization` },
		},
		buildBreadcrumbNode([
			{ name: 'Beranda', path: '/' },
			{ name: 'Kabar & Inspirasi', path: '/news-stories' },
		]),
	],
})

export const buildStorySchema = (story: StoryItem): Record<string, unknown> => {
	const pageUrl = `${SITE_URL}/news-stories/${story.slug}`
	const isPodcast = story.category === 'Podcast'

	const mainEntity: Record<string, unknown> = isPodcast
		? {
				'@type': 'PodcastEpisode',
				'@id': `${pageUrl}#episode`,
				name: story.title,
				description: story.excerpt,
				url: pageUrl,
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
				{ name: 'Beranda', path: '/' },
				{ name: 'Kabar & Inspirasi', path: '/news-stories' },
				{ name: story.title, path: `/news-stories/${story.slug}` },
			]),
		],
	}
}

export const buildContactPageSchema = (): Record<string, unknown> => ({
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'ContactPage',
			'@id': `${SITE_URL}/contact#webpage`,
			url: `${SITE_URL}/contact`,
			name: `Hubungi Kami | ${SITE_INFO.name}`,
			inLanguage: 'id-ID',
			isPartOf: { '@id': `${SITE_URL}/#website` },
			mainEntity: {
				'@type': 'NGO',
				'@id': `${SITE_URL}/#organization`,
				contactPoint: [
					{
						'@type': 'ContactPoint',
						telephone: SITE_INFO.phone,
						email: SITE_INFO.email,
						contactType: 'customer support',
						areaServed: 'ID',
						availableLanguage: ['Indonesian', 'English'],
					},
					{
						'@type': 'ContactPoint',
						telephone: '+62-813-8968-5847',
						email: SITE_INFO.email,
						contactType: 'customer support',
						areaServed: 'ID',
						availableLanguage: ['Indonesian', 'English'],
					},
				],
			},
		},
		buildBreadcrumbNode([
			{ name: 'Beranda', path: '/' },
			{ name: 'Hubungi Kami', path: '/contact' },
		]),
	],
})
