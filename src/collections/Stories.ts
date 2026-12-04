import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { safeRevalidatePaths } from '@/lib/revalidate'
import { isAdminUser, isPublishedOrAdmin, slugifyText } from './access'

export const Stories: CollectionConfig = {
	slug: 'stories',
	labels: {
		singular: 'Kabar & Inspirasi',
		plural: 'Kabar & Inspirasi',
	},
	admin: {
		group: 'Konten Publik',
		useAsTitle: 'title',
		defaultColumns: ['title', 'category', 'status', 'isoDate'],
		listSearchableFields: ['title', 'slug', 'author', 'excerpt'],
	},
	access: {
		read: isPublishedOrAdmin,
		create: isAdminUser,
		update: isAdminUser,
		delete: isAdminUser,
	},
	hooks: {
		beforeValidate: [
			({ data }) => {
				if (!data) return data
				if (!data.slug && typeof data.title === 'string') {
					data.slug = slugifyText(data.title)
				}
				if (typeof data.slug === 'string') {
					data.slug = slugifyText(data.slug)
				}
				return data
			},
		],
		afterChange: [
			({ doc, previousDoc, req: { context } }) => {
				if (context?.disableRevalidate) return doc
				const paths = ['/', '/news-stories', '/sitemap.xml']
				if (doc?.slug) {
					paths.push(`/news-stories/${doc.slug}`)
				}
				if (previousDoc?.slug && previousDoc.slug !== doc?.slug) {
					paths.push(`/news-stories/${previousDoc.slug}`)
				}
				safeRevalidatePaths(paths)
				return doc
			},
		],
		afterDelete: [
			({ doc, req: { context } }) => {
				if (context?.disableRevalidate) return doc
				const paths = ['/', '/news-stories', '/sitemap.xml']
				if (doc?.slug) {
					paths.push(`/news-stories/${doc.slug}`)
				}
				safeRevalidatePaths(paths)
				return doc
			},
		],
	},
	defaultSort: '-isoDate',
	fields: [
		{
			name: 'title',
			type: 'text',
			label: 'Judul Kabar / Artikel',
			required: true,
			localized: true,
		},
		{
			name: 'slug',
			type: 'text',
			label: 'Slug URL',
			required: true,
			unique: true,
			index: true,
			admin: {
				position: 'sidebar',
				description: 'Otomatis dibuat dari judul jika dikosongkan.',
			},
		},
		{
			name: 'status',
			type: 'select',
			label: 'Status Publikasi',
			required: true,
			defaultValue: 'published',
			options: [
				{ label: 'Published', value: 'published' },
				{ label: 'Draft', value: 'draft' },
			],
			admin: {
				position: 'sidebar',
			},
		},
		{
			name: 'category',
			type: 'select',
			label: 'Kategori',
			required: true,
			defaultValue: 'News',
			options: [
				{ label: 'News (Acara & Kolaborasi)', value: 'News' },
				{ label: 'Stories (Artikel Keluarga)', value: 'Stories' },
				{ label: 'Insights (Edukasi & Panduan)', value: 'Insights' },
				{ label: 'Podcast (Audio & Video)', value: 'Podcast' },
			],
			admin: {
				position: 'sidebar',
			},
		},
		{
			name: 'excerpt',
			type: 'textarea',
			label: 'Ringkasan Singkat (SEO & Kartu)',
			required: true,
			localized: true,
		},
		{
			type: 'row',
			fields: [
				{
					name: 'date',
					type: 'text',
					label: 'Tanggal Tampil (Lengkap)',
					required: true,
					localized: true,
					defaultValue: 'November 13, 2026',
				},
				{
					name: 'shortDate',
					type: 'text',
					label: 'Tanggal Ringkas (DD/MM/YYYY)',
					defaultValue: '13/11/2026',
				},
				{
					name: 'isoDate',
					type: 'text',
					label: 'Tanggal ISO (YYYY-MM-DD)',
					required: true,
					defaultValue: () => new Date().toISOString().slice(0, 10),
				},
			],
		},
		{
			type: 'row',
			fields: [
				{
					name: 'author',
					type: 'text',
					label: 'Penulis',
					required: true,
					defaultValue: 'Tim YATA',
				},
				{
					name: 'authorRole',
					type: 'text',
					label: 'Peran Penulis',
					localized: true,
					defaultValue: 'Field Notes & Kemitraan',
				},
				{
					name: 'durationOrReadTime',
					type: 'text',
					label: 'Durasi Baca / Dengarkan',
					required: true,
					localized: true,
					defaultValue: '5 min read',
				},
			],
		},
		{
			name: 'coverImage',
			type: 'upload',
			relationTo: 'media',
			label: 'Gambar Sampul (Upload CMS)',
		},
		{
			type: 'row',
			fields: [
				{
					name: 'fallbackImagePath',
					type: 'text',
					label: 'Path Gambar Bawaan (/images/...)',
					admin: {
						description: 'Dipakai jika belum mengunggah media baru.',
					},
				},
				{
					name: 'imageAlt',
					type: 'text',
					label: 'Deskripsi Alt Gambar',
					required: true,
					localized: true,
				},
			],
		},
		{
			name: 'youtubeUrl',
			type: 'text',
			label: 'URL YouTube Podcast',
			admin: {
				condition: (data) => data?.category === 'Podcast',
			},
		},
		{
			name: 'content',
			type: 'richText',
			label: 'Konten Artikel (Lexical Editor)',
			localized: true,
			editor: lexicalEditor(),
			admin: {
				description:
					'Isi utama artikel untuk konten baru dari CMS. Jika kosong pada artikel bawaan, sistem otomatis merender layout editorial terstruktur.',
			},
		},
		{
			name: 'references',
			type: 'array',
			label: 'Referensi Akademik / Sumber',
			fields: [
				{
					name: 'citationPrefix',
					type: 'text',
					label: 'Penulis, Tahun & Pengantar',
					required: true,
				},
				{
					name: 'italicTitle',
					type: 'text',
					label: 'Judul Publikasi (Italic)',
					required: true,
				},
				{
					name: 'journalBold',
					type: 'text',
					label: 'Nama Jurnal & Volume (Bold)',
				},
				{
					name: 'journalSuffix',
					type: 'text',
					label: 'Nomor Halaman / Keterangan',
				},
				{
					name: 'url',
					type: 'text',
					label: 'Tautan Referensi (URL)',
					required: true,
				},
			],
		},
	],
}
