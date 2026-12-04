import type { CollectionConfig } from 'payload'
import { safeRevalidatePaths } from '@/lib/revalidate'
import { allowPublicRead, isAdminUser } from './access'

export const TeamMembers: CollectionConfig = {
	slug: 'team-members',
	labels: {
		singular: 'Anggota Pengurus',
		plural: 'Pengurus YATA',
	},
	admin: {
		group: 'Konten Publik',
		useAsTitle: 'name',
		defaultColumns: ['name', 'role', 'sortOrder'],
	},
	access: {
		read: allowPublicRead,
		create: isAdminUser,
		update: isAdminUser,
		delete: isAdminUser,
	},
	hooks: {
		afterChange: [
			({ doc, req: { context } }) => {
				if (context?.disableRevalidate) return doc
				safeRevalidatePaths(['/about'])
				return doc
			},
		],
		afterDelete: [
			({ doc, req: { context } }) => {
				if (context?.disableRevalidate) return doc
				safeRevalidatePaths(['/about'])
				return doc
			},
		],
	},
	defaultSort: 'sortOrder',
	fields: [
		{
			name: 'name',
			type: 'text',
			label: 'Nama Lengkap',
			required: true,
		},
		{
			name: 'role',
			type: 'text',
			label: 'Jabatan / Peran',
			required: true,
			localized: true,
		},
		{
			name: 'sortOrder',
			type: 'number',
			label: 'Urutan Tampil',
			required: true,
			defaultValue: 1,
			admin: {
				position: 'sidebar',
			},
		},
		{
			name: 'photo',
			type: 'upload',
			relationTo: 'media',
			label: 'Foto Pengurus',
		},
		{
			name: 'fallbackPhotoPath',
			type: 'text',
			label: 'Path Foto Bawaan (/images/...)',
		},
	],
}
