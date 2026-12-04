import type { GlobalConfig } from 'payload'
import { allowPublicRead, isAdminUser } from '@/collections/access'
import { safeRevalidatePaths } from '@/lib/revalidate'

export const SiteSettings: GlobalConfig = {
	slug: 'site-settings',
	label: 'Pengaturan Situs',
	admin: {
		group: 'Interaksi & Situs',
		description: 'Informasi kontak resmi, alamat operasional, serta profil mitra Jakarta Behavior Center.',
	},
	access: {
		read: allowPublicRead,
		update: isAdminUser,
	},
	hooks: {
		afterChange: [
			({ doc, req: { context } }) => {
				if (context?.disableRevalidate) return doc
				safeRevalidatePaths(['/', '/about', '/what-we-do', '/news-stories', '/contact'])
				return doc
			},
		],
	},
	fields: [
		{
			type: 'row',
			fields: [
				{
					name: 'organizationName',
					type: 'text',
					label: 'Nama Singkat Organisasi',
					required: true,
					defaultValue: 'YATA',
				},
				{
					name: 'legalName',
					type: 'text',
					label: 'Nama Resmi Yayasan',
					required: true,
					defaultValue: 'Yayasan Aswana Tumbuh Ananda',
				},
			],
		},
		{
			name: 'tagline',
			type: 'text',
			label: 'Tagline',
			localized: true,
			defaultValue: 'Inclusive Education, Family Care & Community Roots.',
		},
		{
			type: 'row',
			fields: [
				{
					name: 'operationalAddress',
					type: 'text',
					label: 'Alamat Kantor Operasional',
					required: true,
					defaultValue: 'Jl. Kemang Dalam X No. E2A',
				},
				{
					name: 'addressCity',
					type: 'text',
					label: 'Kota & Kode Pos',
					required: true,
					localized: true,
					defaultValue: 'Jakarta Selatan, DKI Jakarta 12730',
				},
			],
		},
		{
			type: 'row',
			fields: [
				{
					name: 'primaryPhone',
					type: 'text',
					label: 'Telepon Kantor',
					required: true,
					defaultValue: '(021) 2271 7746',
				},
				{
					name: 'secondaryPhone',
					type: 'text',
					label: 'No. HP / WhatsApp',
					required: true,
					defaultValue: '0813 8968 5847',
				},
				{
					name: 'contactEmail',
					type: 'email',
					label: 'Email Resmi',
					required: true,
					defaultValue: 'hello@jakartabehaviorcenter.com',
				},
			],
		},
		{
			name: 'jbcSection',
			type: 'group',
			label: 'Kemitraan Jakarta Behavior Center (JBC)',
			fields: [
				{
					type: 'row',
					fields: [
						{
							name: 'jbcName',
							type: 'text',
							label: 'Nama Mitra',
							required: true,
							defaultValue: 'Jakarta Behavior Center',
						},
						{
							name: 'jbcUrl',
							type: 'text',
							label: 'Website Mitra',
							required: true,
							defaultValue: 'https://jakartabehaviorcenter.com',
						},
					],
				},
				{
					name: 'jbcDescription',
					type: 'textarea',
					label: 'Narasi Kemitraan (Tampil di Halaman Tentang Kami)',
					required: true,
					localized: true,
					defaultValue:
						'Kenali Applied Behavior Analysis lebih dekat dan temukan bagaimana pendekatan ini mendukung tumbuh kembang anak Anda.',
				},
			],
		},
	],
}
