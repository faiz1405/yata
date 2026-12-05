import type { CollectionConfig } from 'payload'
import { buildPreviewUrl, resolveLocalizedPreviewPath } from '@/lib/preview'
import { safeRevalidatePaths } from '@/lib/revalidate'
import { allowPublicRead, isAdminUser } from './access'

export const TeamMembers: CollectionConfig = {
	slug: 'team-members',
	labels: {
		singular: 'Anggota Pengurus',
		plural: 'Pengurus YATA',
	},
	admin: {
		group: 'Konten Website',
		useAsTitle: 'name',
		description: 'Daftar profil dewan pembina, pengurus, dan tim inti Yayasan Aswana Tumbuh Ananda.',
		defaultColumns: ['name', 'role', 'sortOrder'],
		preview: (_doc, { locale }) =>
			buildPreviewUrl(resolveLocalizedPreviewPath('/about', locale)),
		livePreview: {
			url: ({ locale }) =>
				buildPreviewUrl(resolveLocalizedPreviewPath('/about', locale?.code)),
		},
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
				safeRevalidatePaths(['/about', '/en/about'])
				return doc
			},
		],
		afterDelete: [
			({ doc, req: { context } }) => {
				if (context?.disableRevalidate) return doc
				safeRevalidatePaths(['/about', '/en/about'])
				return doc
			},
		],
	},
	defaultSort: 'sortOrder',
	fields: [
		{
			name: 'localeGuide',
			type: 'ui',
			admin: {
				components: {
					Field: '/components/admin/AdminLocaleBanner',
				},
			},
		},
		{
			type: 'row',
			fields: [
				{
					name: 'name',
					type: 'text',
					label: 'Nama Lengkap & Gelar',
					required: true,
					admin: {
						placeholder: 'Contoh: Dr. Nama Lengkap, M.Psi.',
						description: 'Berlaku sama untuk tampilan Bahasa Indonesia maupun Inggris.',
					},
				},
				{
					name: 'role',
					type: 'text',
					label: 'Jabatan / Peran di Yayasan',
					required: true,
					localized: true,
					admin: {
						placeholder: 'Contoh: Ketua Yayasan / Co-Founder',
						description: 'Dapat disesuaikan terjemahannya saat beralih ke mode English (EN).',
					},
				},
			],
		},
		{
			name: 'photo',
			type: 'upload',
			relationTo: 'media',
			label: 'Foto Profil Pengurus',
			admin: {
				description:
					'Unggah foto potret dengan wajah terlihat jelas (rasio 3:4 atau 4:5 disarankan).',
			},
		},
		{
			name: 'fallbackPhotoPath',
			type: 'text',
			admin: {
				hidden: true,
			},
		},
		{
			name: 'sortOrder',
			type: 'number',
			label: 'Nomor Urut Tampil',
			required: true,
			defaultValue: 1,
			admin: {
				position: 'sidebar',
				description: 'Mengatur urutan kemunculan kartu di halaman Tentang Kami (1 = paling awal).',
			},
		},
	],
}
