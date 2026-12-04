import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { ContactSubmissions } from './collections/ContactSubmissions'
import { Media } from './collections/Media'
import { Programs } from './collections/Programs'
import { Stories } from './collections/Stories'
import { TeamMembers } from './collections/TeamMembers'
import { Users } from './collections/Users'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
	admin: {
		user: Users.slug,
		meta: {
			titleSuffix: '— YATA CMS',
		},
		importMap: {
			baseDir: path.resolve(dirname),
		},
		components: {
			actions: ['/components/admin/AdminHeaderLocale'],
			views: {
				dashboard: {
					Component: '/components/admin/AdminDashboardView',
				},
			},
			Nav: '/components/admin/AdminNav',
			graphics: {
				Icon: '/components/admin/AdminIcon',
				Logo: '/components/admin/AdminLogo',
			},
		},
	},
	collections: [Stories, Programs, TeamMembers, ContactSubmissions, Media, Users],
	globals: [SiteSettings],
	localization: {
		locales: [
			{
				label: 'Bahasa Indonesia',
				code: 'id',
			},
			{
				label: 'English',
				code: 'en',
			},
		],
		defaultLocale: 'id',
		fallback: true,
	},
	editor: lexicalEditor(),
	secret: process.env.PAYLOAD_SECRET || '',
	typescript: {
		outputFile: path.resolve(dirname, 'payload-types.ts'),
	},
	db: postgresAdapter({
		pool: {
			connectionString: process.env.DATABASE_URL || '',
		},
		migrationDir: path.resolve(dirname, 'migrations'),
		prodMigrations:
			process.env.PAYLOAD_AUTO_MIGRATE === 'true' ? migrations : undefined,
	}),
	sharp,
	plugins: [],
})
