import type { Payload } from 'payload'
import type { HomePage, Media } from '@/payload-types'
import { EN_DICTIONARY } from '@/i18n/dictionaries/en'
import { ID_DICTIONARY } from '@/i18n/dictionaries/id'
import {
	ABOUT_TEAM_MEMBERS,
	DEFAULT_SITE_SETTINGS,
	HOME_PROGRAM_CARDS,
	NEWS_STORIES,
	WHAT_WE_DO_CARDS,
} from '@/data/yata-data'
import {
	ABOUT_TEAM_MEMBERS_EN,
	DEFAULT_SITE_SETTINGS_EN,
	HOME_PROGRAM_CARDS_EN,
	NEWS_STORIES_EN,
	WHAT_WE_DO_CARDS_EN,
} from '@/data/yata-data-en'

export interface SeedResult {
	programsCreated: number
	teamMembersCreated: number
	storiesCreated: number
	homePageInitialized: boolean
	siteSettingsInitialized: boolean
}

const resolveRelationId = (
	media: number | Media | null | undefined
): number | null | undefined => {
	if (typeof media === 'number') return media
	if (media && typeof media === 'object' && typeof media.id === 'number') return media.id
	return media === null ? null : undefined
}

export const seedYataDatabase = async (payload: Payload): Promise<SeedResult> => {
	const result: SeedResult = {
		programsCreated: 0,
		teamMembersCreated: 0,
		storiesCreated: 0,
		homePageInitialized: false,
		siteSettingsInitialized: false,
	}

	const existingPrograms = await payload.find({
		collection: 'programs',
		limit: 50,
		locale: 'en',
		fallbackLocale: false,
	})

	if (existingPrograms.totalDocs === 0) {
		for (let index = 0; index < WHAT_WE_DO_CARDS.length; index += 1) {
			const card = WHAT_WE_DO_CARDS[index]
			const cardEn = WHAT_WE_DO_CARDS_EN.find((item) => item.slug === card.slug)

			const created = await payload.create({
				collection: 'programs',
				locale: 'id',
				context: { disableRevalidate: true },
				data: {
					slug: card.slug,
					sortOrder: index + 1,
					titleLine1: card.titleLines[0],
					titleLine2: card.titleLines[1],
					tone: card.tone,
					tilt: card.tilt,
					row: String(card.row) as '1' | '2',
					description: card.description,
					bullets: card.bullets?.map((text) => ({ text })) ?? [],
					fallbackProgramImage: card.image,
					imageAlt: card.imageAlt,
				},
			})

			if (cardEn) {
				await payload.update({
					collection: 'programs',
					id: created.id,
					locale: 'en',
					context: { disableRevalidate: true },
					data: {
						titleLine1: cardEn.titleLines[0],
						titleLine2: cardEn.titleLines[1],
						description: cardEn.description,
						bullets: cardEn.bullets?.map((text) => ({ text })) ?? [],
						imageAlt: cardEn.imageAlt,
					},
				})
			}

			result.programsCreated += 1
		}
	} else {
		for (const doc of existingPrograms.docs) {
			if (doc.description) continue
			const cardEn = WHAT_WE_DO_CARDS_EN.find((item) => item.slug === doc.slug)
			if (!cardEn) continue

			await payload.update({
				collection: 'programs',
				id: doc.id,
				locale: 'en',
				context: { disableRevalidate: true },
				data: {
					titleLine1: cardEn.titleLines[0],
					titleLine2: cardEn.titleLines[1],
					description: cardEn.description,
					bullets: cardEn.bullets?.map((text) => ({ text })) ?? [],
					imageAlt: cardEn.imageAlt,
				},
			})
		}
	}

	const existingTeam = await payload.find({
		collection: 'team-members',
		limit: 50,
		locale: 'en',
		fallbackLocale: false,
	})

	if (existingTeam.totalDocs === 0) {
		for (let index = 0; index < ABOUT_TEAM_MEMBERS.length; index += 1) {
			const member = ABOUT_TEAM_MEMBERS[index]
			const memberEn = ABOUT_TEAM_MEMBERS_EN[index]

			const created = await payload.create({
				collection: 'team-members',
				locale: 'id',
				context: { disableRevalidate: true },
				data: {
					name: member.name,
					role: member.role,
					sortOrder: index + 1,
					fallbackPhotoPath: member.photo ?? '/images/about/team-placeholder.png',
				},
			})

			if (memberEn) {
				await payload.update({
					collection: 'team-members',
					id: created.id,
					locale: 'en',
					context: { disableRevalidate: true },
					data: {
						role: memberEn.role,
					},
				})
			}

			result.teamMembersCreated += 1
		}
	} else {
		for (const doc of existingTeam.docs) {
			if (doc.role) continue
			const memberEn = ABOUT_TEAM_MEMBERS_EN.find((item) => item.name === doc.name)
			if (!memberEn) continue

			await payload.update({
				collection: 'team-members',
				id: doc.id,
				locale: 'en',
				context: { disableRevalidate: true },
				data: {
					role: memberEn.role,
				},
			})
		}
	}

	const existingStories = await payload.find({
		collection: 'stories',
		limit: 50,
		locale: 'en',
		fallbackLocale: false,
	})

	if (existingStories.totalDocs === 0) {
		for (const story of NEWS_STORIES) {
			const storyEn = NEWS_STORIES_EN.find((item) => item.slug === story.slug)

			const created = await payload.create({
				collection: 'stories',
				locale: 'id',
				context: { disableRevalidate: true },
				data: {
					title: story.title,
					slug: story.slug,
					status: 'published',
					category: story.category,
					excerpt: story.excerpt,
					date: story.date,
					shortDate: story.shortDate ?? story.date,
					isoDate: story.isoDate,
					durationOrReadTime: story.durationOrReadTime,
					fallbackImagePath: story.image,
					imageAlt: story.imageAlt,
					author: story.author,
					authorRole: story.authorRole,
					youtubeUrl: story.youtubeUrl ?? undefined,
					references: story.references?.map((ref) => ({
						citationPrefix: ref.citationPrefix,
						italicTitle: ref.italicTitle,
						journalBold: ref.journalBold,
						journalSuffix: ref.journalSuffix,
						url: ref.url,
					})),
				},
			})

			if (storyEn) {
				await payload.update({
					collection: 'stories',
					id: created.id,
					locale: 'en',
					context: { disableRevalidate: true },
					data: {
						title: storyEn.title,
						excerpt: storyEn.excerpt,
						date: storyEn.date,
						durationOrReadTime: storyEn.durationOrReadTime,
						imageAlt: storyEn.imageAlt,
						authorRole: storyEn.authorRole,
					},
				})
			}

			result.storiesCreated += 1
		}
	} else {
		for (const doc of existingStories.docs) {
			if (doc.title) continue
			const storyEn = NEWS_STORIES_EN.find((item) => item.slug === doc.slug)
			if (!storyEn) continue

			await payload.update({
				collection: 'stories',
				id: doc.id,
				locale: 'en',
				context: { disableRevalidate: true },
				data: {
					title: storyEn.title,
					excerpt: storyEn.excerpt,
					date: storyEn.date,
					durationOrReadTime: storyEn.durationOrReadTime,
					imageAlt: storyEn.imageAlt,
					authorRole: storyEn.authorRole,
				},
			})
		}
	}

	const currentHomeId = await payload.findGlobal({
		slug: 'home-page',
		locale: 'id',
		fallbackLocale: false,
	})
	const existingIdCards = currentHomeId.programCards ?? []
	const idHomeData: Partial<HomePage> = {}

	if (!currentHomeId.heroHeading) idHomeData.heroHeading = ID_DICTIONARY.home.heroHeading
	if (!currentHomeId.heroDescription) idHomeData.heroDescription = ID_DICTIONARY.home.heroDescription
	if (!currentHomeId.heroImageAlt) idHomeData.heroImageAlt = ID_DICTIONARY.home.heroImageAlt
	if (!currentHomeId.aboutHeading) idHomeData.aboutHeading = ID_DICTIONARY.home.aboutHeading
	if (!currentHomeId.aboutDescription) {
		idHomeData.aboutDescription = `${ID_DICTIONARY.home.aboutParagraph1}\n\n${ID_DICTIONARY.home.aboutParagraph2}\n\n${ID_DICTIONARY.home.aboutParagraph3}`
	}
	if (!currentHomeId.aboutImageAlt) idHomeData.aboutImageAlt = ID_DICTIONARY.home.aboutImageAlt
	if (!currentHomeId.programsHeading) idHomeData.programsHeading = ID_DICTIONARY.home.programsHeading
	if (!currentHomeId.newsHeading) idHomeData.newsHeading = ID_DICTIONARY.home.newsHeading
	if (existingIdCards.length === 0) {
		idHomeData.programCards = HOME_PROGRAM_CARDS.map((card, index) => ({
			titleLine1: card.titleLines[0],
			titleLine2: card.titleLines[1],
			description: card.description,
			tiltDirection: index % 2 === 0 ? 'left' : 'right',
			imageAlt: card.imageAlt,
			fallbackSlug: card.slug,
			fallbackImagePath: card.image,
		}))
	}

	if (!currentHomeId.updatedAt || Object.keys(idHomeData).length > 0) {
		await payload.updateGlobal({
			slug: 'home-page',
			locale: 'id',
			context: { disableRevalidate: true },
			data: idHomeData,
		})
		result.homePageInitialized = true
	}

	const currentHomeEn = await payload.findGlobal({
		slug: 'home-page',
		locale: 'en',
		fallbackLocale: false,
	})
	const enHomeData: Partial<HomePage> = {}

	if (!currentHomeEn.heroHeading) enHomeData.heroHeading = EN_DICTIONARY.home.heroHeading
	if (!currentHomeEn.heroDescription) enHomeData.heroDescription = EN_DICTIONARY.home.heroDescription
	if (!currentHomeEn.heroImageAlt) enHomeData.heroImageAlt = EN_DICTIONARY.home.heroImageAlt
	if (!currentHomeEn.aboutHeading) enHomeData.aboutHeading = EN_DICTIONARY.home.aboutHeading
	if (!currentHomeEn.aboutDescription) {
		enHomeData.aboutDescription = `${EN_DICTIONARY.home.aboutParagraph1}\n\n${EN_DICTIONARY.home.aboutParagraph2}\n\n${EN_DICTIONARY.home.aboutParagraph3}`
	}
	if (!currentHomeEn.aboutImageAlt) enHomeData.aboutImageAlt = EN_DICTIONARY.home.aboutImageAlt
	if (!currentHomeEn.programsHeading) enHomeData.programsHeading = EN_DICTIONARY.home.programsHeading
	if (!currentHomeEn.newsHeading) enHomeData.newsHeading = EN_DICTIONARY.home.newsHeading

	const existingEnCards = currentHomeEn.programCards ?? []
	if (existingEnCards.length > 0) {
		let hasMissingEnCardFields = false
		const mappedEnCards = existingEnCards.map((row) => {
			const matchEn = HOME_PROGRAM_CARDS_EN.find((item) => item.slug === row.fallbackSlug)
			const needsEnFill = !row.titleLine1 && Boolean(matchEn)
			if (needsEnFill) {
				hasMissingEnCardFields = true
			}

			return {
				id: row.id ?? undefined,
				image: resolveRelationId(row.image),
				imageMobile: resolveRelationId(row.imageMobile),
				tiltDirection: row.tiltDirection,
				fallbackSlug: row.fallbackSlug,
				fallbackImagePath: row.fallbackImagePath,
				titleLine1: row.titleLine1 || matchEn?.titleLines[0] || undefined,
				titleLine2: row.titleLine2 || matchEn?.titleLines[1] || undefined,
				description: row.description || matchEn?.description || undefined,
				imageAlt: row.imageAlt || matchEn?.imageAlt || undefined,
			}
		})

		if (hasMissingEnCardFields) {
			enHomeData.programCards = mappedEnCards
		}
	}

	if (Object.keys(enHomeData).length > 0) {
		await payload.updateGlobal({
			slug: 'home-page',
			locale: 'en',
			context: { disableRevalidate: true },
			data: enHomeData,
		})
	}

	const currentSettingsId = await payload.findGlobal({
		slug: 'site-settings',
		locale: 'id',
		fallbackLocale: false,
	})
	if (!currentSettingsId.contactEmail) {
		await payload.updateGlobal({
			slug: 'site-settings',
			locale: 'id',
			context: { disableRevalidate: true },
			data: {
				organizationName: DEFAULT_SITE_SETTINGS.organizationName,
				legalName: DEFAULT_SITE_SETTINGS.legalName,
				tagline: DEFAULT_SITE_SETTINGS.tagline,
				operationalAddress: DEFAULT_SITE_SETTINGS.operationalAddress,
				addressCity: DEFAULT_SITE_SETTINGS.addressCity,
				primaryPhone: DEFAULT_SITE_SETTINGS.primaryPhone,
				secondaryPhone: DEFAULT_SITE_SETTINGS.secondaryPhone,
				contactEmail: DEFAULT_SITE_SETTINGS.contactEmail,
				jbcSection: {
					jbcName: DEFAULT_SITE_SETTINGS.jbcName,
					jbcUrl: DEFAULT_SITE_SETTINGS.jbcUrl,
					jbcDescription: DEFAULT_SITE_SETTINGS.jbcDescription,
				},
			},
		})
		result.siteSettingsInitialized = true
	}

	const currentSettingsEn = await payload.findGlobal({
		slug: 'site-settings',
		locale: 'en',
		fallbackLocale: false,
	})
	if (!currentSettingsEn.jbcSection?.jbcDescription) {
		await payload.updateGlobal({
			slug: 'site-settings',
			locale: 'en',
			context: { disableRevalidate: true },
			data: {
				tagline: DEFAULT_SITE_SETTINGS_EN.tagline,
				addressCity: DEFAULT_SITE_SETTINGS_EN.addressCity,
				jbcSection: {
					jbcDescription: DEFAULT_SITE_SETTINGS_EN.jbcDescription,
				},
			},
		})
	}

	return result
}
