import type { CollectionConfig } from 'payload'
import { buildPreviewUrl, resolveLocalizedPreviewPath } from '@/lib/preview'
import { safeRevalidatePaths } from '@/lib/revalidate'
import {
	allowPublicRead,
	createFallbackTextValidation,
	isAdminUser,
	slugifyText,
} from './access'

export const Programs: CollectionConfig = {
	slug: 'programs',
	labels: {
		singular: 'Program YATA',
		plural: 'Program Kami',
	},
	admin: {
		group: 'Konten Website',
		useAsTitle: 'titleLine1',
		description: 'Kelola kartu pilar program yang tampil di halaman Upaya Kami (/what-we-do).',
		defaultColumns: ['titleLine1', 'titleLine2', 'row', 'tone', 'sortOrder'],
		preview: (_doc, { locale }) =>
			buildPreviewUrl(resolveLocalizedPreviewPath('/what-we-do', locale)),
		livePreview: {
			url: ({ locale }) =>
				buildPreviewUrl(resolveLocalizedPreviewPath('/what-we-do', locale?.code)),
		},
	},
	access: {
		read: allowPublicRead,
		create: isAdminUser,
		update: isAdminUser,
		delete: isAdminUser,
	},
	hooks: {
		beforeValidate: [
			({ data }) => {
				if (!data) return data

				const combinedTitle = [data.titleLine1, data.titleLine2]
					.filter((part): part is string => typeof part === 'string' && Boolean(part.trim()))
					.join(' ')

				if (!data.slug && combinedTitle) {
					data.slug = slugifyText(combinedTitle)
				}
				if (typeof data.slug === 'string' && data.slug.trim()) {
					data.slug = slugifyText(data.slug)
				}

				if (!data.imageAlt && combinedTitle) {
					data.imageAlt = combinedTitle
				}

				return data
			},
		],
		afterChange: [
			({ doc, req: { context } }) => {
				if (context?.disableRevalidate) return doc
				safeRevalidatePaths(['/what-we-do', '/en/what-we-do'])
				return doc
			},
		],
		afterDelete: [
			({ doc, req: { context } }) => {
				if (context?.disableRevalidate) return doc
				safeRevalidatePaths(['/what-we-do', '/en/what-we-do'])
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
			type: 'tabs',
			tabs: [
				{
					label: '1. Informasi Program',
					description: 'Isi judul dua baris, penjelasan singkat, dan rincian kegiatan program.',
					fields: [
						{
							type: 'row',
							fields: [
								{
									name: 'titleLine1',
									type: 'text',
									label: 'Judul Kartu — Baris Pertama',
									required: true,
									localized: true,
									admin: {
										placeholder: 'Contoh: Edukasi & Pendampingan',
										description: 'Baris atas pada judul kartu program (2–3 kata).',
									},
								},
								{
									name: 'titleLine2',
									type: 'text',
									label: 'Judul Kartu — Baris Kedua',
									required: true,
									localized: true,
									admin: {
										placeholder: 'Contoh: Orang Tua & Keluarga',
										description: 'Baris bawah kelanjutan judul agar tampilan kartu tetap proporsional.',
									},
								},
							],
						},
						{
							name: 'description',
							type: 'textarea',
							label: 'Penjelasan Singkat Program',
							required: true,
							localized: true,
							admin: {
								placeholder:
									'Jelaskan tujuan utama program dan siapa yang terbantu oleh kegiatan ini...',
								description: 'Ditampilkan pada pengantar dan detail kartu halaman Upaya Kami.',
							},
						},
						{
							name: 'bullets',
							type: 'array',
							label: 'Daftar Kegiatan Utama',
							labels: {
								singular: 'Butir Kegiatan',
								plural: 'Daftar Kegiatan',
							},
							localized: true,
							admin: {
								description:
									'Tambahkan 3–5 poin konkret kegiatan yang dijalankan dalam program ini.',
							},
							fields: [
								{
									name: 'text',
									type: 'text',
									label: 'Rincian Kegiatan',
									required: true,
									admin: {
										placeholder: 'Contoh: Sesi lokakarya praktis pengasuhan positif bagi orang tua',
									},
								},
							],
						},
					],
				},
				{
					label: '2. Foto & Gaya Kartu',
					description: 'Unggah dokumentasi foto program dan atur warna kartu pada halaman publik.',
					fields: [
						{
							name: 'programImage',
							type: 'upload',
							relationTo: 'media',
							label: 'Foto Kartu Halaman Upaya Kami',
							admin: {
								description: 'Foto dokumentasi program pada halaman Upaya Kami.',
							},
						},
						{
							name: 'imageAlt',
							type: 'text',
							label: 'Keterangan Foto (Alt Text)',
							required: true,
							localized: true,
							validate: createFallbackTextValidation(
								'titleLine1',
								'Isi keterangan foto atau lengkapi judul program terlebih dahulu.',
							),
							admin: {
								placeholder: 'Contoh: Sesi pendampingan orang tua bersama fasilitator YATA',
								description:
									'Jika dibiarkan kosong saat membuat baru, otomatis terisi dari judul program.',
							},
						},
						{
							type: 'collapsible',
							label: 'Pengaturan Gaya Kartu & Posisi Baris',
							admin: {
								initCollapsed: false,
								description:
									'Pengaturan aksen visual kartu pada halaman Upaya Kami (nilai bawaan sudah optimal).',
							},
							fields: [
								{
									type: 'row',
									fields: [
										{
											name: 'row',
											type: 'select',
											label: 'Posisi Baris Halaman Upaya Kami',
											required: true,
											defaultValue: '1',
											options: [
												{ label: 'Baris Atas (Grid 3 Kartu)', value: '1' },
												{ label: 'Baris Bawah (Grid 2 Kartu)', value: '2' },
											],
										},
										{
											name: 'tone',
											type: 'select',
											label: 'Warna Aksen Kartu',
											required: true,
											defaultValue: 'sky',
											options: [
												{ label: 'Biru Cerah (Sky)', value: 'sky' },
												{ label: 'Ungu Tua (Plum)', value: 'plum' },
											],
										},
										{
											name: 'tilt',
											type: 'select',
											label: 'Arah Aksen Kartu (Desktop)',
											required: true,
											defaultValue: 'left',
											options: [
												{ label: 'Condong Halus Kiri', value: 'left' },
												{ label: 'Condong Halus Kanan', value: 'right' },
											],
										},
									],
								},
							],
						},
						{
							name: 'fallbackProgramImage',
							type: 'text',
							admin: {
								hidden: true,
							},
						},
					],
				},
			],
		},
		// Sidebar Kanan
		{
			name: 'sortOrder',
			type: 'number',
			label: 'Nomor Urut Tampil',
			required: true,
			defaultValue: 1,
			admin: {
				position: 'sidebar',
				description: 'Angka lebih kecil tampil lebih awal (1, 2, 3, dst).',
			},
		},
		{
			name: 'slug',
			type: 'text',
			label: 'Kode URL (Slug)',
			required: true,
			unique: true,
			index: true,
			validate: createFallbackTextValidation(
				'titleLine1',
				'Isi kode URL (slug) atau lengkapi judul program terlebih dahulu.',
			),
			admin: {
				position: 'sidebar',
				placeholder: 'otomatis-dari-judul',
				description: 'Otomatis terisi dari judul program jika dikosongkan.',
			},
		},
	],
}
