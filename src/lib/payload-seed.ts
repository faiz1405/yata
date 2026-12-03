import type { Payload } from 'payload'
import {
	ABOUT_TEAM_MEMBERS,
	DEFAULT_SITE_SETTINGS,
	HOME_PROGRAM_CARDS,
	NEWS_STORIES,
	WHAT_WE_DO_CARDS,
} from '@/data/yata-data'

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

	const existingPrograms = await payload.count({ collection: 'programs' })
	if (existingPrograms.totalDocs === 0) {
		for (let index = 0; index < WHAT_WE_DO_CARDS.length; index += 1) {
			const card = WHAT_WE_DO_CARDS[index]
			const homeCard = HOME_PROGRAM_CARDS.find((item) => item.slug === card.slug)

			await payload.create({
				collection: 'programs',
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
			result.programsCreated += 1
		}
	}

	const existingTeam = await payload.count({ collection: 'team-members' })
	if (existingTeam.totalDocs === 0) {
		for (let index = 0; index < ABOUT_TEAM_MEMBERS.length; index += 1) {
			const member = ABOUT_TEAM_MEMBERS[index]
			await payload.create({
				collection: 'team-members',
				context: { disableRevalidate: true },
				data: {
					name: member.name,
					role: member.role,
					sortOrder: index + 1,
					fallbackPhotoPath: member.photo ?? '/images/about/team-placeholder.png',
				},
			})
			result.teamMembersCreated += 1
		}
	}

	const existingStories = await payload.count({ collection: 'stories' })
	if (existingStories.totalDocs === 0) {
		for (const story of NEWS_STORIES) {
			await payload.create({
				collection: 'stories',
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
			result.storiesCreated += 1
		}
	}

	const currentSettings = await payload.findGlobal({
		slug: 'site-settings',
	})
	if (!currentSettings.contactEmail) {
		await payload.updateGlobal({
			slug: 'site-settings',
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

	return result
}
