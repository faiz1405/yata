import type { GlobalConfig } from 'payload'
import { allowPublicRead, isAdminUser } from '@/collections/access'
import { buildPreviewUrl, resolveLocalizedPreviewPath } from '@/lib/preview'
import { safeRevalidatePaths } from '@/lib/revalidate'

export const HomePage: GlobalConfig = {
	slug: 'home-page',
	label: 'Beranda (Homepage)',
	admin: {
		group: 'Halaman Utama',
		description:
			'Kelola gambar banner (desktop & mobile), Sekilas Tentang Kami, kartu Program Beranda, serta judul seksi Kabar Terbaru.',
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
				safeRevalidatePaths(['/', '/en'])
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
					label: '1. Banner Hero',
					description:
						'Atur gambar banner untuk tampilan desktop maupun mobile, serta judul dan deskripsi utama Beranda.',
					fields: [
						{
							type: 'row',
							fields: [
								{
									name: 'heroImage',
									type: 'upload',
									relationTo: 'media',
									label: 'Gambar Banner — Desktop',
									admin: {
										description:
											'Tampil pada layar laptop/desktop. Jika kosong, sistem otomatis memakai gambar bawaan YATA.',
									},
								},
								{
									name: 'heroImageMobile',
									type: 'upload',
									relationTo: 'media',
									label: 'Gambar Banner — Mobile (Opsional)',
									admin: {
										description:
											'Gambar khusus layar HP/ponsel. Biarkan kosong jika ingin memakai gambar desktop.',
									},
								},
							],
						},
						{
							name: 'heroHeading',
							type: 'text',
							label: 'Judul Banner (Title)',
							localized: true,
							admin: {
								placeholder: 'Bawaan: Ruang untuk Semua (ID) / Space for Everyone (EN)',
								description:
									'Judul besar di atas gambar banner Beranda. Biarkan kosong untuk memakai judul bawaan YATA sesuai bahasa aktif.',
							},
						},
						{
							name: 'heroDescription',
							type: 'textarea',
							label: 'Deskripsi Banner',
							localized: true,
							admin: {
								placeholder:
									'Bawaan: Setiap anak berhak tumbuh, berkembang, diterima...',
								description:
									'Teks singkat pendamping judul di area banner. Biarkan kosong untuk memakai teks bawaan YATA.',
							},
						},
						{
							name: 'heroImageAlt',
							type: 'text',
							label: 'Keterangan Gambar Banner (Alt Text — Opsional)',
							localized: true,
							admin: {
								placeholder:
									'Contoh: Anak tersenyum bermain bersama pendamping di taman YATA',
								description:
									'Membantu aksesibilitas pembaca layar & SEO. Otomatis memakai judul banner bila kosong.',
							},
						},
					],
				},
				{
					label: '2. Sekilas Tentang Kami',
					description:
						'Kelola foto desktop/mobile, judul utama, dan paragraf pengenalan pada blok ungu Sekilas Tentang Kami.',
					fields: [
						{
							type: 'row',
							fields: [
								{
									name: 'aboutImage',
									type: 'upload',
									relationTo: 'media',
									label: 'Foto Tentang Kami — Desktop',
									admin: {
										description:
											'Foto yang tampil di sisi kiri pada layar desktop/laptop.',
									},
								},
								{
									name: 'aboutImageMobile',
									type: 'upload',
									relationTo: 'media',
									label: 'Foto Tentang Kami — Mobile (Opsional)',
									admin: {
										description:
											'Unggah foto khusus versi HP jika ingin menampilkannya di layar mobile.',
									},
								},
							],
						},
						{
							name: 'aboutHeading',
							type: 'textarea',
							label: 'Judul Sekilas Tentang Kami (Title)',
							localized: true,
							admin: {
								placeholder:
									'Bawaan: Yayasan Aswana Tumbuh Ananda hadir untuk mendukung kesejahteraan anak dan keluarga...',
								description:
									'Teks besar utama pada blok Tentang Kami. Biarkan kosong untuk memakai judul bawaan YATA.',
							},
						},
						{
							name: 'aboutDescription',
							type: 'textarea',
							label: 'Deskripsi Sekilas Tentang Kami',
							localized: true,
							admin: {
								placeholder:
									'Tulis satu atau beberapa paragraf tentang visi YATA (kosongkan untuk memakai teks bawaan)...',
								description:
									'Tekan Enter untuk memisahkan antar paragraf agar tampil rapi di website.',
							},
						},
						{
							name: 'aboutImageAlt',
							type: 'text',
							label: 'Keterangan Foto Tentang Kami (Alt Text — Opsional)',
							localized: true,
							admin: {
								placeholder:
									'Contoh: Pendamping bersama anak sedang bermain dan belajar di ruang aktivitas YATA',
								description:
									'Membantu aksesibilitas & SEO; otomatis memakai keterangan bawaan bila dikosongkan.',
							},
						},
					],
				},
				{
					label: '3. Seksi Program Kami',
					description:
						'Atur judul seksi dan kartu-kartu Program khusus halaman Beranda. Anda bebas menambah, menghapus, atau menggeser urutan kartu.',
					fields: [
						{
							name: 'programsHeading',
							type: 'text',
							label: 'Judul Seksi Program Kami (ID / EN)',
							localized: true,
							admin: {
								placeholder: 'Bawaan: Program Kami (ID) / Our Programs (EN)',
								description:
									'Judul utama di atas daftar kartu Program halaman Beranda. Biarkan kosong untuk memakai judul bawaan YATA.',
							},
						},
						{
							name: 'programCards',
							type: 'array',
							label: 'Daftar Kartu Program Beranda (Fleksibel)',
							labels: {
								singular: 'Kartu Program',
								plural: 'Kartu Program Beranda',
							},
							admin: {
								initCollapsed: true,
								description:
									'Tambahkan atau kurangi kartu sesuai kebutuhan (bisa kurang atau lebih dari 5). Jika daftar kosong, sistem otomatis menampilkan 5 kartu bawaan YATA.',
							},
							fields: [
								{
									type: 'row',
									fields: [
										{
											name: 'image',
											type: 'upload',
											relationTo: 'media',
											label: 'Gambar Kartu — Desktop',
											admin: {
												description:
													'Foto kartu untuk layar desktop/tablet. Disarankan diunggah agar tampil optimal.',
											},
										},
										{
											name: 'imageMobile',
											type: 'upload',
											relationTo: 'media',
											label: 'Gambar Kartu — Mobile (Opsional)',
											admin: {
												description:
													'Foto khusus layar HP/ponsel. Biarkan kosong jika memakai gambar desktop.',
											},
										},
									],
								},
								{
									type: 'row',
									fields: [
										{
											name: 'titleLine1',
											type: 'text',
											label: 'Judul Kartu — Baris 1 (ID / EN)',
											localized: true,
											admin: {
												placeholder: 'Contoh: Parent &',
												description: 'Baris atas judul kartu agar pemotongan baris rapi.',
											},
										},
										{
											name: 'titleLine2',
											type: 'text',
											label: 'Judul Kartu — Baris 2 (ID / EN)',
											localized: true,
											admin: {
												placeholder: 'Contoh: Family Education',
												description: 'Baris kedua judul kartu (opsional bila judul 1 baris).',
											},
										},
									],
								},
								{
									name: 'description',
									type: 'textarea',
									label: 'Deskripsi Kartu (ID / EN)',
									localized: true,
									admin: {
										placeholder:
											'Contoh: Seminar, workshop, discussion group, dan edukasi untuk orang tua.',
										description: 'Teks penjelasan yang tampil saat kartu disentuh atau diklik.',
									},
								},
								{
									type: 'row',
									fields: [
										{
											name: 'tiltDirection',
											type: 'select',
											label: 'Arah Miring Kartu (Desktop)',
											defaultValue: 'auto',
											required: true,
											options: [
												{
													label: 'Otomatis (Selang-seling Kiri / Kanan)',
													value: 'auto',
												},
												{ label: 'Miring ke Kiri', value: 'left' },
												{ label: 'Miring ke Kanan', value: 'right' },
											],
										},
										{
											name: 'imageAlt',
											type: 'text',
											label: 'Keterangan Gambar (Alt Text — Opsional)',
											localized: true,
											admin: {
												placeholder: 'Otomatis memakai judul kartu bila kosong',
												description: 'Membantu aksesibilitas pembaca layar & SEO.',
											},
										},
									],
								},
								{
									name: 'fallbackSlug',
									type: 'text',
									admin: {
										hidden: true,
									},
								},
								{
									name: 'fallbackImagePath',
									type: 'text',
									admin: {
										hidden: true,
									},
								},
							],
						},
					],
				},
				{
					label: '4. Seksi Kabar Terbaru',
					description:
						'Atur judul seksi Kabar & Inspirasi di halaman Beranda. 3 berita terbaru otomatis diambil dari menu Konten Website → Kabar & Inspirasi.',
					fields: [
						{
							name: 'newsHeading',
							type: 'text',
							label: 'Judul Seksi Kabar & Inspirasi (ID / EN)',
							localized: true,
							admin: {
								placeholder:
									'Bawaan: Cerita, Berita & Inspirasi (ID) / Stories, News & Insights (EN)',
								description:
									'3 berita terbaru otomatis diambil dari menu Konten Website → Kabar & Inspirasi.',
							},
						},
					],
				},
			],
		},
	],
}
