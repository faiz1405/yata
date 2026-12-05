import type { CollectionConfig } from 'payload'
import { isAdminUser } from './access'

export const ContactSubmissions: CollectionConfig = {
	slug: 'contact-submissions',
	labels: {
		singular: 'Pesan Kontak',
		plural: 'Pesan Kontak',
	},
	admin: {
		group: 'Kotak Masuk & Sistem',
		useAsTitle: 'subject',
		description:
			'Kotak masuk pesan dari halaman Hubungi Kami (pertanyaan umum, kolaborasi, sponsor, relawan, dan merchandise).',
		defaultColumns: ['subject', 'name', 'inquiryType', 'status', 'createdAt'],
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
			name: 'inboxGuide',
			type: 'ui',
			admin: {
				components: {
					Field: '/components/admin/AdminInboxBanner',
				},
			},
		},
		{
			type: 'row',
			fields: [
				{
					name: 'name',
					type: 'text',
					label: 'Nama Pengirim',
					required: true,
					admin: {
						readOnly: true,
					},
				},
				{
					name: 'email',
					type: 'email',
					label: 'Alamat Email',
					required: true,
					admin: {
						readOnly: true,
					},
				},
			],
		},
		{
			type: 'row',
			fields: [
				{
					name: 'phone',
					type: 'text',
					label: 'Nomor Telepon / WhatsApp',
					required: true,
					admin: {
						readOnly: true,
					},
				},
				{
					name: 'subject',
					type: 'text',
					label: 'Subjek / Topik Pesan',
					required: true,
					admin: {
						readOnly: true,
					},
				},
			],
		},
		{
			name: 'question',
			type: 'textarea',
			label: 'Isi Pesan Lengkap',
			admin: {
				readOnly: true,
			},
		},
		// Panel Tindak Lanjut Admin di Sebelah Kanan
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
				description: 'Perbarui status setelah pesan dibalas melalui email atau WhatsApp.',
			},
		},
		{
			name: 'adminNotes',
			type: 'textarea',
			label: 'Catatan Internal Tim YATA',
			admin: {
				position: 'sidebar',
				placeholder: 'Contoh: Sudah dihubungi via WhatsApp oleh Ibu Rina pada 4 Des...',
				description: 'Hanya terlihat oleh admin di dalam CMS (tidak tampil ke publik).',
			},
		},
		{
			name: 'inquiryType',
			type: 'select',
			label: 'Jalur Formulir',
			required: true,
			defaultValue: 'general',
			options: [
				{ label: 'Pertanyaan Umum', value: 'general' },
				{ label: 'Kolaborasi & Kemitraan', value: 'collab' },
				{ label: 'Dukungan & Sponsor', value: 'sponsor' },
				{ label: 'Bergabung & Relawan', value: 'join' },
				{ label: 'Pemesanan Merchandise', value: 'merchandise' },
			],
			admin: {
				position: 'sidebar',
				readOnly: true,
			},
		},
		{
			name: 'locale',
			type: 'select',
			label: 'Bahasa Pengirim',
			defaultValue: 'id',
			options: [
				{ label: 'Bahasa Indonesia (ID)', value: 'id' },
				{ label: 'English (EN)', value: 'en' },
			],
			admin: {
				position: 'sidebar',
				readOnly: true,
			},
		},
	],
}
