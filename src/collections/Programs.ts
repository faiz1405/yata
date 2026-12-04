import type { CollectionConfig } from 'payload'
import { safeRevalidatePaths } from '@/lib/revalidate'
import { allowPublicRead, isAdminUser, slugifyText } from './access'

export const Programs: CollectionConfig = {
	slug: 'programs',
	labels: {
		singular: 'Program YATA',
		plural: 'Program Kami',
	},
	admin: {
		group: 'Konten Publik',
		useAsTitle: 'titleLine1',
		defaultColumns: ['titleLine1', 'titleLine2', 'row', 'tone', 'sortOrder'],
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
				if (typeof data.slug === 'string') {
					data.slug = slugifyText(data.slug)
				}
				return data
			},
		],
		afterChange: [
			({ doc, req: { context } }) => {
				if (context?.disableRevalidate) return doc
				safeRevalidatePaths(['/', '/what-we-do'])
				return doc
			},
		],
		afterDelete: [
			({ doc, req: { context } }) => {
				if (context?.disableRevalidate) return doc
				safeRevalidatePaths(['/', '/what-we-do'])
				return doc
			},
		],
	},
	defaultSort: 'sortOrder',
	fields: [
		{
			name: 'slug',
			type: 'text',
			label: 'Slug Program',
			required: true,
			unique: true,
			index: true,
			admin: {
				position: 'sidebar',
			},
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
			name: 'showOnHomepage',
			type: 'checkbox',
			label: 'Tampilkan di Beranda',
			defaultValue: true,
			admin: {
				position: 'sidebar',
			},
		},
		{
			type: 'row',
			fields: [
				{
					name: 'titleLine1',
					type: 'text',
					label: 'Judul Baris 1',
					required: true,
					localized: true,
				},
				{
					name: 'titleLine2',
					type: 'text',
					label: 'Judul Baris 2',
					required: true,
					localized: true,
				},
			],
		},
		{
			type: 'row',
			fields: [
				{
					name: 'tone',
					type: 'select',
					label: 'Tema Warna Kartu',
					required: true,
					defaultValue: 'sky',
					options: [
						{ label: 'Sky (#A0E2FA)', value: 'sky' },
						{ label: 'Plum (#70095D)', value: 'plum' },
					],
				},
				{
					name: 'tilt',
					type: 'select',
					label: 'Kemiringan Desktop',
					required: true,
					defaultValue: 'left',
					options: [
						{ label: 'Miring Kiri', value: 'left' },
						{ label: 'Miring Kanan', value: 'right' },
					],
				},
				{
					name: 'row',
					type: 'select',
					label: 'Baris Layout Upaya Kami',
					required: true,
					defaultValue: '1',
					options: [
						{ label: 'Baris 1 (3 Kartu)', value: '1' },
						{ label: 'Baris 2 (2 Kartu)', value: '2' },
					],
				},
			],
		},
		{
			name: 'description',
			type: 'textarea',
			label: 'Deskripsi Singkat Program',
			required: true,
			localized: true,
		},
		{
			name: 'bullets',
			type: 'array',
			label: 'Poin Rincian (Halaman Upaya Kami)',
			localized: true,
			fields: [
				{
					name: 'text',
					type: 'text',
					label: 'Poin',
					required: true,
				},
			],
		},
		{
			type: 'row',
			fields: [
				{
					name: 'homepageImage',
					type: 'upload',
					relationTo: 'media',
					label: 'Foto Kartu Beranda (Upload CMS)',
				},
				{
					name: 'programImage',
					type: 'upload',
					relationTo: 'media',
					label: 'Foto Kartu Upaya Kami (Upload CMS)',
				},
			],
		},
		{
			type: 'row',
			fields: [
				{
					name: 'fallbackHomeImage',
					type: 'text',
					label: 'Path Gambar Beranda Bawaan',
				},
				{
					name: 'fallbackProgramImage',
					type: 'text',
					label: 'Path Gambar Upaya Kami Bawaan',
				},
			],
		},
		{
			name: 'imageAlt',
			type: 'text',
			label: 'Deskripsi Alt Foto Program',
			required: true,
			localized: true,
		},
	],
}
