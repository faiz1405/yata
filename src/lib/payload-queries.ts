import { cache } from 'react'
import { draftMode } from 'next/headers'
import { getPayload, type Payload } from 'payload'
import config from '@payload-config'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import {
	type AboutTeamMember,
	type HomePageContentData,
	type HomeProgramCardItem,
	type SiteSettingsData,
	type StoryItem,
	type WhatWeDoCardItem,
} from '@/data/yata-data'
import {
	getFallbackHomePageContent,
	getFallbackHomePrograms,
	getFallbackNewsStories,
	getFallbackSiteSettings,
	getFallbackTeamMembers,
	getFallbackWhatWeDoCards,
} from '@/data/yata-data-en'
import type { HomePage, Media, Program, SiteSetting, Story, TeamMember } from '@/payload-types'

export const isCmsDatabaseConfigured = (): boolean => {
	return Boolean(process.env.DATABASE_URL?.trim() && process.env.PAYLOAD_SECRET?.trim())
}

export const isDraftModeEnabled = async (): Promise<boolean> => {
	try {
		const draft = await draftMode()
		return draft.isEnabled
	} catch {
		return false
	}
}

const getSafePayload = async (): Promise<Payload | null> => {
	if (!isCmsDatabaseConfigured()) {
		return null
	}

	try {
		return await getPayload({ config })
	} catch {
		return null
	}
}

const resolveMediaUrl = (
	media: number | Media | null | undefined,
	fallbackPath: string
): string => {
	if (media && typeof media === 'object' && typeof media.url === 'string' && media.url) {
		return media.url
	}
	return fallbackPath
}

const resolveOptionalMediaUrl = (
	media: number | Media | null | undefined
): string | undefined => {
	if (media && typeof media === 'object' && typeof media.url === 'string' && media.url) {
		return media.url
	}
	return undefined
}

const resolveMediaDimensions = (
	media: number | Media | null | undefined
): { width?: number; height?: number } => {
	if (
		media &&
		typeof media === 'object' &&
		typeof media.width === 'number' &&
		media.width > 0 &&
		typeof media.height === 'number' &&
		media.height > 0
	) {
		return { width: media.width, height: media.height }
	}
	return {}
}

const splitContentParagraphs = (
	rawText: string | null | undefined,
	fallbackParagraphs: string[]
): string[] => {
	if (!rawText || !rawText.trim()) {
		return fallbackParagraphs
	}

	const parsed = rawText
		.split(/\r?\n\s*\r?\n|\r?\n/)
		.map((line) => line.trim())
		.filter(Boolean)

	return parsed.length > 0 ? parsed : fallbackParagraphs
}

const mapHomeProgramCards = (
	cards: HomePage['programCards'],
	locale: Locale,
	defaultCards?: HomePage['programCards']
): HomeProgramCardItem[] => {
	const fallbackCards = getFallbackHomePrograms(locale)
	if (!cards || cards.length === 0) {
		return fallbackCards
	}

	const usedSlugs = new Set<string>()

	return cards.map((card, index) => {
		const staticMatch = card.fallbackSlug
			? fallbackCards.find((item) => item.slug === card.fallbackSlug)
			: undefined
		const defaultRow = defaultCards?.find((row) => row.id && row.id === card.id) ?? defaultCards?.[index]

		const hasLocaleTitle = Boolean(card.titleLine1?.trim() || card.titleLine2?.trim())
		const titleLine1 =
			card.titleLine1?.trim() ||
			staticMatch?.titleLines[0] ||
			defaultRow?.titleLine1?.trim() ||
			`Program ${index + 1}`
		const titleLine2 = hasLocaleTitle
			? card.titleLine2?.trim() || ''
			: staticMatch?.titleLines[1] || defaultRow?.titleLine2?.trim() || ''

		const candidateSlug = card.fallbackSlug?.trim() || card.id || `home-program-${index + 1}`
		const slug = usedSlugs.has(candidateSlug)
			? `${candidateSlug}-${index + 1}`
			: candidateSlug
		usedSlugs.add(slug)

		const resolvedTitle = [titleLine1, titleLine2].filter(Boolean).join(' ')
		const fallbackImage = card.fallbackImagePath || staticMatch?.image || '/images/home/program-1.png'

		const tiltDirection: 'left' | 'right' =
			card.tiltDirection === 'left'
				? 'left'
				: card.tiltDirection === 'right'
					? 'right'
					: index % 2 === 0
						? 'left'
						: 'right'

		return {
			slug,
			titleLines: [titleLine1, titleLine2],
			description:
				card.description?.trim() ||
				staticMatch?.description ||
				defaultRow?.description?.trim() ||
				'',
			image: resolveMediaUrl(card.image, fallbackImage),
			imageMobile: resolveOptionalMediaUrl(card.imageMobile),
			imageAlt:
				card.imageAlt?.trim() ||
				staticMatch?.imageAlt ||
				defaultRow?.imageAlt?.trim() ||
				resolvedTitle,
			tiltDirection,
			imagePositionClass: staticMatch?.imagePositionClass,
		}
	})
}

const mapCmsHomePage = (
	doc: HomePage,
	locale: Locale,
	defaultLocaleDoc?: HomePage | null
): HomePageContentData => {
	const defaults = getFallbackHomePageContent(locale)
	const heroHeading = doc.heroHeading?.trim() || defaults.heroHeading
	const heroImageDesktop = resolveMediaUrl(doc.heroImage, defaults.heroImageDesktop)
	const aboutImageDesktop = resolveMediaUrl(doc.aboutImage, defaults.aboutImageDesktop)
	const aboutDesktopDims =
		doc.aboutImage && typeof doc.aboutImage === 'object' && doc.aboutImage.url
			? resolveMediaDimensions(doc.aboutImage)
			: { width: defaults.aboutImageWidth, height: defaults.aboutImageHeight }
	const aboutMobileDims = resolveMediaDimensions(doc.aboutImageMobile)

	return {
		heroHeading,
		heroDescription: doc.heroDescription?.trim() || defaults.heroDescription,
		heroImageDesktop,
		heroImageMobile: resolveOptionalMediaUrl(doc.heroImageMobile),
		heroImageAlt: doc.heroImageAlt?.trim() || defaults.heroImageAlt,
		aboutHeading: doc.aboutHeading?.trim() || defaults.aboutHeading,
		aboutParagraphs: splitContentParagraphs(doc.aboutDescription, defaults.aboutParagraphs),
		aboutImageDesktop,
		aboutImageWidth: aboutDesktopDims.width,
		aboutImageHeight: aboutDesktopDims.height,
		aboutImageMobile: resolveOptionalMediaUrl(doc.aboutImageMobile),
		aboutImageMobileWidth: aboutMobileDims.width,
		aboutImageMobileHeight: aboutMobileDims.height,
		aboutImageAlt: doc.aboutImageAlt?.trim() || defaults.aboutImageAlt,
		programsHeading: doc.programsHeading?.trim() || defaults.programsHeading,
		programCards: mapHomeProgramCards(
			doc.programCards,
			locale,
			defaultLocaleDoc?.programCards
		),
		newsHeading: doc.newsHeading?.trim() || defaults.newsHeading,
	}
}

const mapCmsStoryToStoryItem = (doc: Story, locale: Locale): StoryItem => {
	const fallbackStories = getFallbackNewsStories(locale)
	const staticMatch = fallbackStories.find((item) => item.slug === doc.slug)
	const fallbackImage = doc.fallbackImagePath || staticMatch?.image || '/images/home/news-sigab-bantul.png'
	const defaultAuthorRole = locale === 'en' ? 'YATA Team' : 'Tim YATA'

	return {
		slug: doc.slug,
		category: doc.category,
		title: doc.title,
		excerpt: doc.excerpt,
		date: doc.date,
		shortDate: doc.shortDate || undefined,
		isoDate: doc.isoDate,
		durationOrReadTime: doc.durationOrReadTime,
		image: resolveMediaUrl(doc.coverImage, fallbackImage),
		imageAlt: doc.imageAlt,
		author: doc.author,
		authorRole: doc.authorRole || staticMatch?.authorRole || defaultAuthorRole,
		youtubeUrl: doc.youtubeUrl || undefined,
		contentParagraphs: staticMatch?.contentParagraphs ?? [doc.excerpt],
		lexicalContent: doc.content ?? null,
		introBlocks: doc.content ? undefined : staticMatch?.introBlocks,
		richSections: doc.content ? undefined : staticMatch?.richSections,
		references:
			doc.references && doc.references.length > 0
				? doc.references.map((ref, index) => ({
						id: ref.id || `ref-${index + 1}`,
						citationPrefix: ref.citationPrefix,
						italicTitle: ref.italicTitle,
						journalBold: ref.journalBold || undefined,
						journalSuffix: ref.journalSuffix || undefined,
						url: ref.url,
					}))
				: staticMatch?.references,
	}
}

const mapCmsProgramToWhatWeDoCard = (doc: Program, locale: Locale): WhatWeDoCardItem => {
	const fallbackCards = getFallbackWhatWeDoCards(locale)
	const staticMatch = fallbackCards.find((item) => item.slug === doc.slug)
	const fallbackImage = doc.fallbackProgramImage || staticMatch?.image || '/images/what-we-do/program-1.png'
	const isSky = doc.tone === 'sky'

	return {
		slug: doc.slug,
		titleLines: [doc.titleLine1, doc.titleLine2],
		tone: doc.tone,
		tilt: doc.tilt,
		row: doc.row === '2' ? 2 : 1,
		image: resolveMediaUrl(doc.programImage, fallbackImage),
		imageAlt: doc.imageAlt,
		badgeSrc: isSky ? '/images/what-we-do/badge-plum.svg' : '/images/what-we-do/badge-sky.svg',
		description: doc.description,
		bullets:
			doc.bullets && doc.bullets.length > 0
				? doc.bullets.map((bullet) => bullet.text)
				: staticMatch?.bullets,
		bulletColor: staticMatch?.bulletColor ?? (isSky ? '#9C3B7E' : '#5398D3'),
	}
}

const mapCmsTeamMember = (doc: TeamMember): AboutTeamMember => {
	const customPhotoUrl =
		doc.photo && typeof doc.photo === 'object' && typeof doc.photo.url === 'string' && doc.photo.url
			? doc.photo.url
			: undefined
	const fallbackPhoto =
		doc.fallbackPhotoPath && doc.fallbackPhotoPath !== '/images/about/team-placeholder.png'
			? doc.fallbackPhotoPath
			: undefined

	return {
		id: String(doc.id),
		name: doc.name,
		role: doc.role,
		photo: customPhotoUrl ?? fallbackPhoto,
	}
}

const mapCmsSiteSettings = (doc: SiteSetting, locale: Locale): SiteSettingsData => {
	const defaults = getFallbackSiteSettings(locale)

	return {
		organizationName: doc.organizationName || defaults.organizationName,
		legalName: doc.legalName || defaults.legalName,
		tagline: doc.tagline || defaults.tagline,
		operationalAddress: doc.operationalAddress || defaults.operationalAddress,
		addressCity: doc.addressCity || defaults.addressCity,
		primaryPhone: doc.primaryPhone || defaults.primaryPhone,
		secondaryPhone: doc.secondaryPhone || defaults.secondaryPhone,
		contactEmail: doc.contactEmail || defaults.contactEmail,
		jbcName: doc.jbcSection?.jbcName || defaults.jbcName,
		jbcUrl: doc.jbcSection?.jbcUrl || defaults.jbcUrl,
		jbcDescription: doc.jbcSection?.jbcDescription || defaults.jbcDescription,
	}
}

export const getPublishedStories = cache(
	async (locale: Locale = DEFAULT_LOCALE): Promise<StoryItem[]> => {
		const fallbackStories = getFallbackNewsStories(locale)
		const payload = await getSafePayload()
		if (!payload) {
			return fallbackStories
		}

		try {
			const { docs } = await payload.find({
				collection: 'stories',
				depth: 1,
				limit: 100,
				sort: '-isoDate',
				locale,
				fallbackLocale: DEFAULT_LOCALE,
				where: {
					status: { equals: 'published' },
				},
			})

			if (docs.length === 0) {
				return fallbackStories
			}

			return docs.map((doc) => mapCmsStoryToStoryItem(doc, locale))
		} catch {
			return fallbackStories
		}
	}
)

export const getStoryBySlugFromCms = cache(
	async (slug: string, locale: Locale = DEFAULT_LOCALE): Promise<StoryItem | undefined> => {
		const fallbackStories = getFallbackNewsStories(locale)
		const payload = await getSafePayload()
		if (!payload) {
			return fallbackStories.find((story) => story.slug === slug)
		}

		const isDraftMode = await isDraftModeEnabled()

		try {
			const { docs } = await payload.find({
				collection: 'stories',
				depth: 1,
				limit: 1,
				locale,
				fallbackLocale: DEFAULT_LOCALE,
				where: isDraftMode
					? {
							slug: { equals: slug },
						}
					: {
							slug: { equals: slug },
							status: { equals: 'published' },
						},
			})

			if (docs.length === 0) {
				return fallbackStories.find((story) => story.slug === slug)
			}

			return mapCmsStoryToStoryItem(docs[0], locale)
		} catch {
			return fallbackStories.find((story) => story.slug === slug)
		}
	}
)

export const getWhatWeDoPrograms = cache(
	async (locale: Locale = DEFAULT_LOCALE): Promise<WhatWeDoCardItem[]> => {
		const fallbackCards = getFallbackWhatWeDoCards(locale)
		const payload = await getSafePayload()
		if (!payload) {
			return fallbackCards
		}

		try {
			const { docs } = await payload.find({
				collection: 'programs',
				depth: 1,
				limit: 20,
				sort: 'sortOrder',
				locale,
				fallbackLocale: DEFAULT_LOCALE,
			})

			if (docs.length === 0) {
				return fallbackCards
			}

			return docs.map((doc) => mapCmsProgramToWhatWeDoCard(doc, locale))
		} catch {
			return fallbackCards
		}
	}
)

export const getTeamMembers = cache(
	async (locale: Locale = DEFAULT_LOCALE): Promise<AboutTeamMember[]> => {
		const fallbackMembers = getFallbackTeamMembers(locale)
		const payload = await getSafePayload()
		if (!payload) {
			return fallbackMembers
		}

		try {
			const { docs } = await payload.find({
				collection: 'team-members',
				depth: 1,
				limit: 50,
				sort: 'sortOrder',
				locale,
				fallbackLocale: DEFAULT_LOCALE,
			})

			if (docs.length === 0) {
				return fallbackMembers
			}

			return docs.map(mapCmsTeamMember)
		} catch {
			return fallbackMembers
		}
	}
)

export const getHomePageContent = cache(
	async (locale: Locale = DEFAULT_LOCALE): Promise<HomePageContentData> => {
		const fallbackHome = getFallbackHomePageContent(locale)
		const payload = await getSafePayload()
		if (!payload) {
			return fallbackHome
		}

		try {
			const doc = await payload.findGlobal({
				slug: 'home-page',
				depth: 1,
				locale,
				fallbackLocale: false,
			})

			const needsCustomCardFallback =
				locale !== DEFAULT_LOCALE &&
				(doc.programCards ?? []).some(
					(card) => !card.titleLine1?.trim() && !card.fallbackSlug
				)

			const defaultLocaleDoc = needsCustomCardFallback
				? await payload.findGlobal({
						slug: 'home-page',
						depth: 0,
						locale: DEFAULT_LOCALE,
						fallbackLocale: false,
					})
				: null

			return mapCmsHomePage(doc, locale, defaultLocaleDoc)
		} catch {
			return fallbackHome
		}
	}
)

export const getSiteSettings = cache(
	async (locale: Locale = DEFAULT_LOCALE): Promise<SiteSettingsData> => {
		const fallbackSettings = getFallbackSiteSettings(locale)
		const payload = await getSafePayload()
		if (!payload) {
			return fallbackSettings
		}

		try {
			const doc = await payload.findGlobal({
				slug: 'site-settings',
				depth: 0,
				locale,
				fallbackLocale: DEFAULT_LOCALE,
			})

			return mapCmsSiteSettings(doc, locale)
		} catch {
			return fallbackSettings
		}
	}
)
