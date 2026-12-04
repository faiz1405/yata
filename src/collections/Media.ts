import type { CollectionConfig } from 'payload'
import { allowPublicRead, isAdminUser } from './access'

export const Media: CollectionConfig = {
	slug: 'media',
	labels: {
		singular: 'Media',
		plural: 'Media & Foto',
	},
	admin: {
		group: 'Konten Publik',
		useAsTitle: 'alt',
		defaultColumns: ['filename', 'alt', 'updatedAt'],
	},
	access: {
		read: allowPublicRead,
		create: isAdminUser,
		update: isAdminUser,
		delete: isAdminUser,
	},
	upload: {
		staticDir: 'media',
		mimeTypes: ['image/*'],
	},
	fields: [
		{
			name: 'alt',
			type: 'text',
			label: 'Teks Alternatif (Alt Text)',
			required: true,
			localized: true,
		},
	],
}
