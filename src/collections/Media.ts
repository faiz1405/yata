import type { CollectionConfig } from 'payload'
import { allowPublicRead, isAdminUser } from './access'

export const Media: CollectionConfig = {
	slug: 'media',
	labels: {
		singular: 'Foto & Media',
		plural: 'Galeri Media',
	},
	admin: {
		group: 'Konten Website',
		useAsTitle: 'alt',
		description: 'Pustaka seluruh foto sampul artikel, dokumentasi program, dan potret pengurus.',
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
			label: 'Deskripsi Singkat Gambar (Alt Text)',
			required: true,
			localized: true,
			admin: {
				placeholder: 'Contoh: Kegiatan lokakarya orang tua dan guru di aula YATA',
				description:
					'Jelaskan secara singkat apa yang tampak di foto untuk aksesibilitas dan mesin pencari.',
			},
		},
	],
}
