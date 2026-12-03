import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
	slug: 'users',
	labels: {
		singular: 'Admin User',
		plural: 'Users',
	},
	admin: {
		useAsTitle: 'email',
		group: 'Interaksi & Situs',
		defaultColumns: ['email', 'name', 'createdAt'],
	},
	auth: true,
	fields: [
		{
			name: 'name',
			type: 'text',
			label: 'Nama Lengkap',
		},
	],
}
