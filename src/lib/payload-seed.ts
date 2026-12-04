import type { Payload } from 'payload'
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
	siteSettingsInitialized: boolean
}

export const seedYataDatabase = async (payload: Payload): Promise<SeedResult> => {
	const result: SeedResult = {
		programsCreated: 0,
		teamMembersCreated: 0,
		storiesCreated: 0,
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
			const homeCard = HOME_PROGRAM_CARDS.find((item) => item.slug === card.slug)
			const cardEn = WHAT_WE_DO_CARDS_EN.find((item) => item.slug === card.slug)
			const homeCardEn = HOME_PROGRAM_CARDS_EN.find((item) => item.slug === card.slug)

			const created = await payload.create({
				collection: 'programs',
				locale: 'id',
				context: { disableRevalidate: true },
				data: {
					slug: card.slug,
					sortOrder: index + 1,
					showOnHomepage: true,
					titleLine1: homeCard?.titleLines[0] ?? card.titleLines[0],
					titleLine2: homeCard?.titleLines[1] ?? card.titleLines[1],
					tone: card.tone,
					tilt: card.tilt,
					row: String(card.row) as '1' | '2',
					description: card.description,
					bullets: card.bullets?.map((text) => ({ text })) ?? [],
					fallbackHomeImage: homeCard?.image ?? card.image,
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
						titleLine1: homeCardEn?.titleLines[0] ?? cardEn.titleLines[0],
						titleLine2: homeCardEn?.titleLines[1] ?? cardEn.titleLines[1],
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
			const homeCardEn = HOME_PROGRAM_CARDS_EN.find((item) => item.slug === doc.slug)
			if (!cardEn) continue

			await payload.update({
				collection: 'programs',
				id: doc.id,
				locale: 'en',
				context: { disableRevalidate: true },
				data: {
					titleLine1: homeCardEn?.titleLines[0] ?? cardEn.titleLines[0],
					titleLine2: homeCardEn?.titleLines[1] ?? cardEn.titleLines[1],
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
