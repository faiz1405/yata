import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
	slug: 'users',
	labels: {
		singular: 'Admin User',
		plural: 'Users',
	},
	admin: {
		useAsTitle: 'email',
		group: 'Kotak Masuk & Sistem',
		description: 'Kelola akun anggota tim yang memiliki akses masuk ke dalam YATA CMS.',
		defaultColumns: ['email', 'name', 'createdAt'],
	},
	auth: true,
	fields: [
		{
			name: 'name',
			type: 'text',
			label: 'Nama Tampilan Admin',
			admin: {
				placeholder: 'Contoh: Rina Putri (Tim Redaksi)',
				description: 'Ditampilkan sebagai sapaan pada halaman Dasbor Utama.',
			},
		},
	],
}
