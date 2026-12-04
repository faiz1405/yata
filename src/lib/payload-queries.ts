import { cache } from 'react'
import { getPayload, type Payload } from 'payload'
import config from '@payload-config'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import {
	type AboutTeamMember,
	type HomeProgramCardItem,
	type SiteSettingsData,
	type StoryItem,
	type WhatWeDoCardItem,
} from '@/data/yata-data'
import {
	getFallbackHomePrograms,
	getFallbackNewsStories,
	getFallbackSiteSettings,
	getFallbackTeamMembers,
	getFallbackWhatWeDoCards,
} from '@/data/yata-data-en'
import type { Media, Program, SiteSetting, Story, TeamMember } from '@/payload-types'

export const isCmsDatabaseConfigured = (): boolean => {
	return Boolean(process.env.DATABASE_URL?.trim() && process.env.PAYLOAD_SECRET?.trim())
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

const mapCmsProgramToHomeCard = (doc: Program, locale: Locale): HomeProgramCardItem => {
	const fallbackCards = getFallbackHomePrograms(locale)
	const staticMatch = fallbackCards.find((item) => item.slug === doc.slug)
	const fallbackImage = doc.fallbackHomeImage || staticMatch?.image || '/images/home/program-1.png'

	return {
		slug: doc.slug,
		titleLines: [doc.titleLine1, doc.titleLine2],
		description: doc.description,
		image: resolveMediaUrl(doc.homepageImage, fallbackImage),
		imageAlt: doc.imageAlt,
		tiltDirection: doc.tilt,
		imagePositionClass: staticMatch?.imagePositionClass,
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

		try {
			const { docs } = await payload.find({
				collection: 'stories',
				depth: 1,
				limit: 1,
				locale,
				fallbackLocale: DEFAULT_LOCALE,
				where: {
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

export const getHomePrograms = cache(
	async (locale: Locale = DEFAULT_LOCALE): Promise<HomeProgramCardItem[]> => {
		const fallbackCards = getFallbackHomePrograms(locale)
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
				where: {
					showOnHomepage: { equals: true },
				},
			})

			if (docs.length === 0) {
				return fallbackCards
			}

			return docs.map((doc) => mapCmsProgramToHomeCard(doc, locale))
		} catch {
			return fallbackCards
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
