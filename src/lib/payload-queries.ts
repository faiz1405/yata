import { cache } from 'react'
import { getPayload, type Payload } from 'payload'
import config from '@payload-config'
import {
	ABOUT_TEAM_MEMBERS,
	DEFAULT_SITE_SETTINGS,
	HOME_PROGRAM_CARDS,
	NEWS_STORIES,
	WHAT_WE_DO_CARDS,
	type AboutTeamMember,
	type HomeProgramCardItem,
	type SiteSettingsData,
	type StoryItem,
	type WhatWeDoCardItem,
} from '@/data/yata-data'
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

const mapCmsStoryToStoryItem = (doc: Story): StoryItem => {
	const staticMatch = NEWS_STORIES.find((item) => item.slug === doc.slug)
	const fallbackImage = doc.fallbackImagePath || staticMatch?.image || '/images/home/news-sigab-bantul.png'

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
		authorRole: doc.authorRole || staticMatch?.authorRole || 'Tim YATA',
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

const mapCmsProgramToHomeCard = (doc: Program): HomeProgramCardItem => {
	const staticMatch = HOME_PROGRAM_CARDS.find((item) => item.slug === doc.slug)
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

const mapCmsProgramToWhatWeDoCard = (doc: Program): WhatWeDoCardItem => {
	const staticMatch = WHAT_WE_DO_CARDS.find((item) => item.slug === doc.slug)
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

const mapCmsSiteSettings = (doc: SiteSetting): SiteSettingsData => {
	return {
		organizationName: doc.organizationName || DEFAULT_SITE_SETTINGS.organizationName,
		legalName: doc.legalName || DEFAULT_SITE_SETTINGS.legalName,
		tagline: doc.tagline || DEFAULT_SITE_SETTINGS.tagline,
		operationalAddress: doc.operationalAddress || DEFAULT_SITE_SETTINGS.operationalAddress,
		addressCity: doc.addressCity || DEFAULT_SITE_SETTINGS.addressCity,
		primaryPhone: doc.primaryPhone || DEFAULT_SITE_SETTINGS.primaryPhone,
		secondaryPhone: doc.secondaryPhone || DEFAULT_SITE_SETTINGS.secondaryPhone,
		contactEmail: doc.contactEmail || DEFAULT_SITE_SETTINGS.contactEmail,
		jbcName: doc.jbcSection?.jbcName || DEFAULT_SITE_SETTINGS.jbcName,
		jbcUrl: doc.jbcSection?.jbcUrl || DEFAULT_SITE_SETTINGS.jbcUrl,
		jbcDescription: doc.jbcSection?.jbcDescription || DEFAULT_SITE_SETTINGS.jbcDescription,
	}
}

export const getPublishedStories = cache(async (): Promise<StoryItem[]> => {
	const payload = await getSafePayload()
	if (!payload) {
		return NEWS_STORIES
	}

	try {
		const { docs } = await payload.find({
			collection: 'stories',
			depth: 1,
			limit: 100,
			sort: '-isoDate',
			where: {
				status: { equals: 'published' },
			},
		})

		if (docs.length === 0) {
			return NEWS_STORIES
		}

		return docs.map(mapCmsStoryToStoryItem)
	} catch {
		return NEWS_STORIES
	}
})

export const getStoryBySlugFromCms = cache(async (slug: string): Promise<StoryItem | undefined> => {
	const payload = await getSafePayload()
	if (!payload) {
		return NEWS_STORIES.find((story) => story.slug === slug)
	}

	try {
		const { docs } = await payload.find({
			collection: 'stories',
			depth: 1,
			limit: 1,
			where: {
				slug: { equals: slug },
				status: { equals: 'published' },
			},
		})

		if (docs.length === 0) {
			return NEWS_STORIES.find((story) => story.slug === slug)
		}

		return mapCmsStoryToStoryItem(docs[0])
	} catch {
		return NEWS_STORIES.find((story) => story.slug === slug)
	}
})

export const getHomePrograms = cache(async (): Promise<HomeProgramCardItem[]> => {
	const payload = await getSafePayload()
	if (!payload) {
		return HOME_PROGRAM_CARDS
	}

	try {
		const { docs } = await payload.find({
			collection: 'programs',
			depth: 1,
			limit: 20,
			sort: 'sortOrder',
			where: {
				showOnHomepage: { equals: true },
			},
		})

		if (docs.length === 0) {
			return HOME_PROGRAM_CARDS
		}

		return docs.map(mapCmsProgramToHomeCard)
	} catch {
		return HOME_PROGRAM_CARDS
	}
})

export const getWhatWeDoPrograms = cache(async (): Promise<WhatWeDoCardItem[]> => {
	const payload = await getSafePayload()
	if (!payload) {
		return WHAT_WE_DO_CARDS
	}

	try {
		const { docs } = await payload.find({
			collection: 'programs',
			depth: 1,
			limit: 20,
			sort: 'sortOrder',
		})

		if (docs.length === 0) {
			return WHAT_WE_DO_CARDS
		}

		return docs.map(mapCmsProgramToWhatWeDoCard)
	} catch {
		return WHAT_WE_DO_CARDS
	}
})

export const getTeamMembers = cache(async (): Promise<AboutTeamMember[]> => {
	const payload = await getSafePayload()
	if (!payload) {
		return ABOUT_TEAM_MEMBERS
	}

	try {
		const { docs } = await payload.find({
			collection: 'team-members',
			depth: 1,
			limit: 50,
			sort: 'sortOrder',
		})

		if (docs.length === 0) {
			return ABOUT_TEAM_MEMBERS
		}

		return docs.map(mapCmsTeamMember)
	} catch {
		return ABOUT_TEAM_MEMBERS
	}
})

export const getSiteSettings = cache(async (): Promise<SiteSettingsData> => {
	const payload = await getSafePayload()
	if (!payload) {
		return DEFAULT_SITE_SETTINGS
	}

	try {
		const doc = await payload.findGlobal({
			slug: 'site-settings',
			depth: 0,
		})

		return mapCmsSiteSettings(doc)
	} catch {
		return DEFAULT_SITE_SETTINGS
	}
})
