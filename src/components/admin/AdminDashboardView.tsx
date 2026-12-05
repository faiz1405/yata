import React from 'react'
import { headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'
import {
	AdminDashboardClient,
	type DashboardStats,
	type DashboardSubmissionItem,
} from './AdminDashboardClient'

const formatDashboardDate = (): string => {
	return new Intl.DateTimeFormat('id-ID', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	}).format(new Date())
}

const formatShortTimestamp = (isoDate: string): string => {
	return new Intl.DateTimeFormat('id-ID', {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
	}).format(new Date(isoDate))
}

export const AdminDashboardView: React.FC = async () => {
	let adminDisplayName = 'Tim YATA'
	const stats: DashboardStats = {
		storiesCount: 0,
		publishedStoriesCount: 0,
		programsCount: 0,
		teamMembersCount: 0,
		mediaCount: 0,
		submissionsCount: 0,
		newSubmissionsCount: 0,
		hasHomePage: false,
		hasSiteSettings: false,
	}
	let recentSubmissions: DashboardSubmissionItem[] = []

	try {
		const payload = await getPayload({ config })
		const requestHeaders = await headers()
		const { user } = await payload.auth({ headers: requestHeaders })

		if (!user) {
			return (
				<AdminDashboardClient
					adminDisplayName={adminDisplayName}
					todayFormatted={formatDashboardDate()}
					stats={stats}
					recentSubmissions={recentSubmissions}
				/>
			)
		}

		adminDisplayName = user.name || user.email

		const [
			storiesTotal,
			storiesPublished,
			programsTotal,
			teamTotal,
			mediaTotal,
			submissionsTotal,
			submissionsNew,
			recentContacts,
			homePage,
			siteSettings,
		] = await Promise.all([
			payload.count({ collection: 'stories', user, overrideAccess: false }),
			payload.count({
				collection: 'stories',
				user,
				overrideAccess: false,
				where: { status: { equals: 'published' } },
			}),
			payload.count({ collection: 'programs', user, overrideAccess: false }),
			payload.count({ collection: 'team-members', user, overrideAccess: false }),
			payload.count({ collection: 'media', user, overrideAccess: false }),
			payload.count({
				collection: 'contact-submissions',
				user,
				overrideAccess: false,
			}),
			payload.count({
				collection: 'contact-submissions',
				user,
				overrideAccess: false,
				where: { status: { equals: 'baru' } },
			}),
			payload.find({
				collection: 'contact-submissions',
				user,
				overrideAccess: false,
				limit: 5,
				sort: '-createdAt',
				depth: 0,
			}),
			payload.findGlobal({
				slug: 'home-page',
				user,
				overrideAccess: false,
				depth: 0,
			}),
			payload.findGlobal({
				slug: 'site-settings',
				user,
				overrideAccess: false,
				depth: 0,
			}),
		])

		stats.storiesCount = storiesTotal.totalDocs
		stats.publishedStoriesCount = storiesPublished.totalDocs
		stats.programsCount = programsTotal.totalDocs
		stats.teamMembersCount = teamTotal.totalDocs
		stats.mediaCount = mediaTotal.totalDocs
		stats.submissionsCount = submissionsTotal.totalDocs
		stats.newSubmissionsCount = submissionsNew.totalDocs
		stats.hasHomePage = Boolean(
			homePage.updatedAt &&
				(homePage.heroHeading ||
					homePage.heroImage ||
					(homePage.programCards?.length ?? 0) > 0)
		)
		stats.hasSiteSettings = Boolean(siteSettings.contactEmail)

		recentSubmissions = recentContacts.docs.map((item) => ({
			id: item.id,
			name: item.name,
			subject: item.subject,
			inquiryType: item.inquiryType,
			status: item.status,
			createdAtLabel: formatShortTimestamp(item.createdAt),
		}))
	} catch {
		// Safe fallback view if DB connection is unavailable
	}

	return (
		<AdminDashboardClient
			adminDisplayName={adminDisplayName}
			todayFormatted={formatDashboardDate()}
			stats={stats}
			recentSubmissions={recentSubmissions}
		/>
	)
}

export default AdminDashboardView
