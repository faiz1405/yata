import type { Access, TextFieldSingleValidation } from 'payload'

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

/** Allow omitting auto-generated fields (e.g., slug, imageAlt) when the source title field is provided. */
export const createFallbackTextValidation = (
	fallbackField: string,
	errorMessage: string,
): TextFieldSingleValidation => {
	return (value, { data }) => {
		if (typeof value === 'string' && value.trim()) {
			return true
		}

		const source = data as Record<string, unknown> | undefined
		const fallbackValue = source?.[fallbackField]
		if (typeof fallbackValue === 'string' && fallbackValue.trim()) {
			return true
		}

		return errorMessage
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
