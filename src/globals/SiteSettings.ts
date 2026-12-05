import type { GlobalConfig } from 'payload'
import { allowPublicRead, isAdminUser } from '@/collections/access'
import { buildPreviewUrl, resolveLocalizedPreviewPath } from '@/lib/preview'
import { safeRevalidatePaths } from '@/lib/revalidate'

export const SiteSettings: GlobalConfig = {
	slug: 'site-settings',
	label: 'Pengaturan Situs',
	admin: {
		group: 'Kotak Masuk & Sistem',
		description:
			'Kelola identitas resmi yayasan, alamat kantor & nomor kontak di footer, serta informasi mitra Jakarta Behavior Center (JBC).',
		preview: (_doc, { locale }) =>
			buildPreviewUrl(resolveLocalizedPreviewPath('/', locale)),
		livePreview: {
			url: ({ locale }) =>
				buildPreviewUrl(resolveLocalizedPreviewPath('/', locale?.code)),
		},
	},
	access: {
		read: allowPublicRead,
		update: isAdminUser,
	},
	hooks: {
		afterChange: [
			({ doc, req: { context } }) => {
				if (context?.disableRevalidate) return doc
				safeRevalidatePaths([
					'/',
					'/about',
					'/what-we-do',
					'/news-stories',
					'/contact',
					'/en',
					'/en/about',
					'/en/what-we-do',
					'/en/news-stories',
					'/en/contact',
				])
				return doc
			},
		],
	},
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
			type: 'tabs',
			tabs: [
				{
					label: '1. Profil & Identitas Yayasan',
					description: 'Nama organisasi dan semboyan utama yang digunakan di seluruh halaman website.',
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
									admin: {
										placeholder: 'YATA',
									},
								},
								{
									name: 'legalName',
									type: 'text',
									label: 'Nama Resmi Yayasan',
									required: true,
									defaultValue: 'Yayasan Aswana Tumbuh Ananda',
									admin: {
										placeholder: 'Yayasan Aswana Tumbuh Ananda',
									},
								},
							],
						},
						{
							name: 'tagline',
							type: 'text',
							label: 'Tagline / Semboyan Yayasan',
							localized: true,
							defaultValue: 'Inclusive Education, Family Care & Community Roots.',
							admin: {
								description: 'Tampil sebagai ringkasan identitas yayasan di footer dan metadata.',
							},
						},
					],
				},
				{
					label: '2. Alamat & Kontak Resmi',
					description: 'Informasi yang ditampilkan pada bagian bawah website (Footer) dan halaman Hubungi Kami.',
					fields: [
						{
							type: 'row',
							fields: [
								{
									name: 'operationalAddress',
									type: 'text',
									label: 'Alamat Jalan & Nomor Gedung',
									required: true,
									defaultValue: 'Jl. Kemang Dalam X No. E2A',
									admin: {
										placeholder: 'Jl. Kemang Dalam X No. E2A',
									},
								},
								{
									name: 'addressCity',
									type: 'text',
									label: 'Wilayah, Kota & Kode Pos',
									required: true,
									localized: true,
									defaultValue: 'Jakarta Selatan, DKI Jakarta 12730',
									admin: {
										placeholder: 'Jakarta Selatan, DKI Jakarta 12730',
									},
								},
							],
						},
						{
							type: 'row',
							fields: [
								{
									name: 'primaryPhone',
									type: 'text',
									label: 'Nomor Telepon Kantor',
									required: true,
									defaultValue: '(021) 2271 7746',
									admin: {
										placeholder: '(021) 2271 7746',
									},
								},
								{
									name: 'secondaryPhone',
									type: 'text',
									label: 'Nomor HP / WhatsApp',
									required: true,
									defaultValue: '0813 8968 5847',
									admin: {
										placeholder: '0813 8968 5847',
									},
								},
								{
									name: 'contactEmail',
									type: 'email',
									label: 'Alamat Email Resmi',
									required: true,
									defaultValue: 'hello@jakartabehaviorcenter.com',
									admin: {
										placeholder: 'hello@jakartabehaviorcenter.com',
									},
								},
							],
						},
					],
				},
				{
					label: '3. Kemitraan JBC',
					description: 'Pengaturan bagian kolaborasi Jakarta Behavior Center (JBC) pada website publik.',
					fields: [
						{
							name: 'jbcSection',
							type: 'group',
							label: 'Profil Mitra Jakarta Behavior Center (JBC)',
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
											label: 'Alamat Website Mitra (URL)',
											required: true,
											defaultValue: 'https://jakartabehaviorcenter.com',
											admin: {
												placeholder: 'https://jakartabehaviorcenter.com',
											},
										},
									],
								},
								{
									name: 'jbcDescription',
									type: 'textarea',
									label: 'Penjelasan Singkat Kemitraan',
									required: true,
									localized: true,
									defaultValue:
										'Kenali Applied Behavior Analysis lebih dekat dan temukan bagaimana pendekatan ini mendukung tumbuh kembang anak Anda.',
									admin: {
										description:
											'Tampil pada kartu kemitraan JBC di halaman publik (mendukung versi ID & EN).',
									},
								},
							],
						},
					],
				},
			],
		},
	],
}
