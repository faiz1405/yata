import type { CollectionConfig } from 'payload'
import { createYataLexicalEditor } from '@/lib/lexical-editor'
import { buildPreviewUrl, resolveLocalizedPreviewPath } from '@/lib/preview'
import { safeRevalidatePaths } from '@/lib/revalidate'
import {
	createFallbackTextValidation,
	isAdminUser,
	isPublishedOrAdmin,
	slugifyText,
} from './access'

const formatLongDateFromIso = (isoDate: string, localeCode?: string): string => {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim())
	if (!match) {
		return isoDate
	}
	const year = Number(match[1])
	const monthIndex = Number(match[2]) - 1
	const day = Number(match[3])
	const parsed = new Date(Date.UTC(year, monthIndex, day))
	if (Number.isNaN(parsed.getTime())) {
		return isoDate
	}
	const intlLocale = localeCode === 'en' ? 'en-US' : 'id-ID'
	return new Intl.DateTimeFormat(intlLocale, {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	}).format(parsed)
}

const formatShortDateFromIso = (isoDate: string): string => {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim())
	if (!match) {
		return isoDate
	}
	return `${match[3]}/${match[2]}/${match[1]}`
}

const getTodayIso = (): string => new Date().toISOString().slice(0, 10)

export const Stories: CollectionConfig = {
	slug: 'stories',
	labels: {
		singular: 'Kabar & Inspirasi',
		plural: 'Kabar & Inspirasi',
	},
	admin: {
		group: 'Konten Website',
		useAsTitle: 'title',
		description:
			'Kelola artikel edukasi keluarga, berita kolaborasi, cerita lapangan, dan episode podcast YATA.',
		defaultColumns: ['title', 'category', 'status', 'isoDate'],
		listSearchableFields: ['title', 'slug', 'author', 'excerpt'],
		preview: (doc, { locale }) => {
			const slug = typeof doc?.slug === 'string' ? doc.slug.trim() : ''
			const basePath = slug ? `/news-stories/${slug}` : '/news-stories'
			return buildPreviewUrl(resolveLocalizedPreviewPath(basePath, locale))
		},
		livePreview: {
			url: ({ data, locale }) => {
				const slug = typeof data?.slug === 'string' ? data.slug.trim() : ''
				const basePath = slug ? `/news-stories/${slug}` : '/news-stories'
				return buildPreviewUrl(resolveLocalizedPreviewPath(basePath, locale?.code))
			},
		},
	},
	access: {
		read: isPublishedOrAdmin,
		create: isAdminUser,
		update: isAdminUser,
		delete: isAdminUser,
	},
	hooks: {
		beforeValidate: [
			({ data, originalDoc, req }) => {
				if (!data) return data

				// 1. Otomatisasi Slug URL dari Judul
				if (!data.slug && typeof data.title === 'string' && data.title.trim()) {
					data.slug = slugifyText(data.title)
				}
				if (typeof data.slug === 'string' && data.slug.trim()) {
					data.slug = slugifyText(data.slug)
				}

				// 2. Otomatisasi Tanggal Tampil & Tanggal Ringkas dari 1 input isoDate
				const effectiveIso =
					typeof data.isoDate === 'string' && data.isoDate.trim()
						? data.isoDate.trim()
						: typeof originalDoc?.isoDate === 'string' && originalDoc.isoDate
							? originalDoc.isoDate
							: getTodayIso()

				data.isoDate = effectiveIso
				const isoChanged =
					Boolean(originalDoc?.isoDate) && originalDoc.isoDate !== effectiveIso

				if (!data.shortDate || isoChanged) {
					data.shortDate = formatShortDateFromIso(effectiveIso)
				}

				const reqLocale = typeof req?.locale === 'string' ? req.locale : 'id'
				if (!data.date || isoChanged) {
					data.date = formatLongDateFromIso(effectiveIso, reqLocale)
				}

				// 3. Fallback deskripsi alt gambar otomatis dari judul jika belum diisi di Tab 2
				if (!data.imageAlt && typeof data.title === 'string' && data.title.trim()) {
					data.imageAlt = data.title.trim()
				}

				return data
			},
		],
		afterChange: [
			({ doc, previousDoc, req: { context } }) => {
				if (context?.disableRevalidate) return doc
				const paths = ['/', '/news-stories', '/en', '/en/news-stories', '/sitemap.xml']
				if (doc?.slug) {
					paths.push(`/news-stories/${doc.slug}`, `/en/news-stories/${doc.slug}`)
				}
				if (previousDoc?.slug && previousDoc.slug !== doc?.slug) {
					paths.push(
						`/news-stories/${previousDoc.slug}`,
						`/en/news-stories/${previousDoc.slug}`,
					)
				}
				safeRevalidatePaths(paths)
				return doc
			},
		],
		afterDelete: [
			({ doc, req: { context } }) => {
				if (context?.disableRevalidate) return doc
				const paths = ['/', '/news-stories', '/en', '/en/news-stories', '/sitemap.xml']
				if (doc?.slug) {
					paths.push(`/news-stories/${doc.slug}`, `/en/news-stories/${doc.slug}`)
				}
				safeRevalidatePaths(paths)
				return doc
			},
		],
	},
	defaultSort: '-isoDate',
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
					label: '1. Isi Konten',
					description: 'Tulis judul, ringkasan singkat, dan isi lengkap artikel atau podcast.',
					fields: [
						{
							name: 'title',
							type: 'text',
							label: 'Judul Artikel / Podcast',
							required: true,
							localized: true,
							admin: {
								placeholder:
									'Contoh: Mendampingi Transisi Anak ke Rutinitas Belajar Harian',
								description: 'Judul utama yang tampil pada kartu berita dan halaman baca.',
							},
						},
						{
							name: 'excerpt',
							type: 'textarea',
							label: 'Ringkasan Singkat (1–2 Kalimat)',
							required: true,
							localized: true,
							admin: {
								placeholder:
									'Tuliskan gambaran singkat isi artikel untuk kartu daftar berita dan pratinjau pencari...',
								description:
									'Tampil di bawah judul pada daftar Kabar & Inspirasi serta meta deskripsi.',
							},
						},
						{
							name: 'youtubeUrl',
							type: 'text',
							label: 'Tautan Video YouTube Podcast',
							admin: {
								placeholder: 'https://www.youtube.com/watch?v=...',
								description:
									'Khusus kategori Podcast: tempelkan link YouTube agar pemutar video tampil di halaman detail.',
								condition: (data) => data?.category === 'Podcast',
							},
						},
						{
							name: 'content',
							type: 'richText',
							label: 'Isi Lengkap Artikel',
							localized: true,
							editor: createYataLexicalEditor(),
							admin: {
								description:
									'Gunakan toolbar di bagian atas editor (mirip CKEditor) untuk mengatur Heading, format teks, warna, perataan, daftar poin, tabel, atau menyisipkan gambar.',
							},
						},
					],
				},
				{
					label: '2. Gambar Sampul & Penulis',
					description: 'Unggah foto utama artikel serta lengkapi informasi penulis dan waktu baca.',
					fields: [
						{
							name: 'coverImage',
							type: 'upload',
							relationTo: 'media',
							label: 'Foto Sampul Utama',
							admin: {
								description:
									'Disarankan foto lanskap (rasio 16:10 atau 16:9) dengan pencahayaan terang dan jelas.',
							},
						},
						{
							name: 'imageAlt',
							type: 'text',
							label: 'Keterangan Foto (Alt Text)',
							required: true,
							localized: true,
							validate: createFallbackTextValidation(
								'title',
								'Isi keterangan foto atau lengkapi judul artikel terlebih dahulu.',
							),
							admin: {
								placeholder: 'Contoh: Pendamping YATA berdiskusi bersama orang tua di kelas',
								description:
									'Membantu pembaca tunanetra & SEO. Jika dikosongkan, sistem otomatis mengisi dari judul artikel.',
							},
						},
						{
							type: 'row',
							fields: [
								{
									name: 'author',
									type: 'text',
									label: 'Nama Penulis / Narasumber',
									required: true,
									defaultValue: 'Tim YATA',
									admin: {
										placeholder: 'Contoh: Tim Edukasi YATA',
									},
								},
								{
									name: 'authorRole',
									type: 'text',
									label: 'Bidang / Peran Penulis',
									localized: true,
									defaultValue: 'Catatan Lapangan & Edukasi',
									admin: {
										placeholder: 'Contoh: Psikolog Anak / Pendamping Keluarga',
									},
								},
								{
									name: 'durationOrReadTime',
									type: 'text',
									label: 'Estimasi Waktu Baca / Durasi',
									required: true,
									localized: true,
									defaultValue: '5 menit baca',
									admin: {
										placeholder: 'Contoh: 5 menit baca (atau 24 menit untuk Podcast)',
									},
								},
							],
						},
						{
							name: 'fallbackImagePath',
							type: 'text',
							label: 'Path Gambar Bawaan Sistem',
							admin: {
								hidden: true,
							},
						},
					],
				},
				{
					label: '3. Daftar Pustaka (Opsional)',
					description:
						'Isi bagian ini hanya jika artikel mengutip jurnal ilmiah atau sumber rujukan eksternal.',
					fields: [
						{
							name: 'references',
							type: 'array',
							label: 'Sumber Referensi / Jurnal',
							labels: {
								singular: 'Referensi',
								plural: 'Daftar Referensi',
							},
							admin: {
								initCollapsed: true,
								description:
									'Kosongkan jika artikel berupa kabar kegiatan umum tanpa kutipan akademik.',
							},
							fields: [
								{
									type: 'row',
									fields: [
										{
											name: 'citationPrefix',
											type: 'text',
											label: 'Penulis & Tahun',
											required: true,
											admin: {
												placeholder: 'Contoh: Dawson, G., et al. (2010).',
											},
										},
										{
											name: 'italicTitle',
											type: 'text',
											label: 'Judul Publikasi',
											required: true,
											admin: {
												placeholder: 'Contoh: Randomized, controlled trial of an intervention...',
											},
										},
									],
								},
								{
									type: 'row',
									fields: [
										{
											name: 'journalBold',
											type: 'text',
											label: 'Nama Jurnal / Penerbit',
											admin: {
												placeholder: 'Contoh: Pediatrics, 125(1)',
											},
										},
										{
											name: 'journalSuffix',
											type: 'text',
											label: 'Halaman / Catatan Tambahan',
											admin: {
												placeholder: 'Contoh: e17–e23.',
											},
										},
									],
								},
								{
									name: 'url',
									type: 'text',
									label: 'Tautan Sumber (URL)',
									required: true,
									admin: {
										placeholder: 'https://doi.org/...',
									},
								},
							],
						},
					],
				},
			],
		},
		// Sidebar Pengaturan Publikasi Ringkas
		{
			name: 'status',
			type: 'select',
			label: 'Status Tayang',
			required: true,
			defaultValue: 'published',
			options: [
				{ label: 'Tayang (Published)', value: 'published' },
				{ label: 'Simpan sebagai Draf', value: 'draft' },
			],
			admin: {
				position: 'sidebar',
				description: 'Pilih Draf jika artikel belum siap dilihat publik.',
			},
		},
		{
			name: 'category',
			type: 'select',
			label: 'Kategori Konten',
			required: true,
			defaultValue: 'News',
			options: [
				{ label: 'Berita & Kegiatan (News)', value: 'News' },
				{ label: 'Cerita Keluarga (Stories)', value: 'Stories' },
				{ label: 'Panduan & Edukasi (Insights)', value: 'Insights' },
				{ label: 'Podcast Video/Audio', value: 'Podcast' },
			],
			admin: {
				position: 'sidebar',
				description: 'Menentukan label filter di halaman Kabar & Inspirasi.',
			},
		},
		{
			name: 'isoDate',
			type: 'text',
			label: 'Tanggal Publikasi (YYYY-MM-DD)',
			required: true,
			defaultValue: () => getTodayIso(),
			admin: {
				position: 'sidebar',
				placeholder: '2026-12-04',
				description:
					'Gunakan format Tahun-Bulan-Tanggal (mis. 2026-12-04). Format tampilan di website dibuat otomatis.',
			},
		},
		{
			name: 'slug',
			type: 'text',
			label: 'Alamat URL (Slug)',
			required: true,
			unique: true,
			index: true,
			validate: createFallbackTextValidation(
				'title',
				'Isi alamat URL (slug) atau lengkapi judul artikel terlebih dahulu.',
			),
			admin: {
				position: 'sidebar',
				placeholder: 'otomatis-dari-judul',
				description: 'Biarkan kosong agar dibuat otomatis dari judul artikel.',
			},
		},
		// Field turunan otomatis disembunyikan agar admin cukup mengisi 1 tanggal saja
		{
			name: 'date',
			type: 'text',
			label: 'Tanggal Tampil (Otomatis)',
			required: true,
			localized: true,
			defaultValue: () => formatLongDateFromIso(getTodayIso(), 'id'),
			admin: {
				hidden: true,
			},
		},
		{
			name: 'shortDate',
			type: 'text',
			label: 'Tanggal Ringkas (Otomatis)',
			defaultValue: () => formatShortDateFromIso(getTodayIso()),
			admin: {
				hidden: true,
			},
		},
	],
}
