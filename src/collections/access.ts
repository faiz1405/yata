import type { Access } from 'payload'

export const allowPublicRead: Access = () => true

export const isAdminUser: Access = ({ req: { user } }) => Boolean(user)

export const isPublishedOrAdmin: Access = ({ req: { user } }) => {
	if (user) {
		return true
	}

	return {
		status: {
			equals: 'published',
		},
	}
}

export const slugifyText = (value: string): string => {
	return value
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9\s-]/g, '')
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-')
		.replace(/^-|-$/g, '')
}
