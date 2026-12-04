import type { CollectionConfig } from 'payload'
import { isAdminUser } from './access'

export const ContactSubmissions: CollectionConfig = {
	slug: 'contact-submissions',
	labels: {
		singular: 'Pesan Kontak',
		plural: 'Pesan Kontak',
	},
	admin: {
		group: 'Interaksi & Situs',
		useAsTitle: 'subject',
		defaultColumns: ['name', 'subject', 'inquiryType', 'status', 'createdAt'],
		listSearchableFields: ['name', 'email', 'subject', 'phone'],
	},
	access: {
		// Kiriman dari publik selalu masuk melalui Server Action tervalidasi (Local API),
		// sehingga endpoint REST langsung hanya terbuka bagi admin terotentikasi.
		create: isAdminUser,
		read: isAdminUser,
		update: isAdminUser,
		delete: isAdminUser,
	},
	defaultSort: '-createdAt',
	fields: [
		{
			type: 'row',
			fields: [
				{
					name: 'name',
					type: 'text',
					label: 'Nama Pengirim',
					required: true,
				},
				{
					name: 'email',
					type: 'email',
					label: 'Alamat Email',
					required: true,
				},
			],
		},
		{
			type: 'row',
			fields: [
				{
					name: 'phone',
					type: 'text',
					label: 'No. HP / WhatsApp',
					required: true,
				},
				{
					name: 'subject',
					type: 'text',
					label: 'Subjek Pesan',
					required: true,
				},
			],
		},
		{
			name: 'question',
			type: 'textarea',
			label: 'Pertanyaan / Pesan',
		},
		{
			name: 'inquiryType',
			type: 'select',
			label: 'Kategori Pesan',
			required: true,
			defaultValue: 'general',
			options: [
				{ label: 'Umum', value: 'general' },
				{ label: 'Kolaborasi & Kemitraan', value: 'collab' },
				{ label: 'Dukungan & Sponsor', value: 'sponsor' },
				{ label: 'Bergabung & Relawan', value: 'join' },
				{ label: 'Pemesanan Merchandise', value: 'merchandise' },
			],
			admin: {
				position: 'sidebar',
			},
		},
		{
			name: 'status',
			type: 'select',
			label: 'Status Tindak Lanjut',
			required: true,
			defaultValue: 'baru',
			options: [
				{ label: 'Baru Masuk', value: 'baru' },
				{ label: 'Sedang Diproses', value: 'diproses' },
				{ label: 'Selesai Ditindaklanjuti', value: 'selesai' },
			],
			admin: {
				position: 'sidebar',
			},
		},
		{
			name: 'locale',
			type: 'select',
			label: 'Bahasa Formulir',
			defaultValue: 'id',
			options: [
				{ label: 'Bahasa Indonesia (ID)', value: 'id' },
				{ label: 'English (EN)', value: 'en' },
			],
			admin: {
				position: 'sidebar',
			},
		},
		{
			name: 'adminNotes',
			type: 'textarea',
			label: 'Catatan Internal Tim YATA',
			admin: {
				position: 'sidebar',
			},
		},
	],
}
