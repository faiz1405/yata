import 'dotenv/config'
import { getPayload } from 'payload'
import config from '@payload-config'
import { seedYataDatabase } from '@/lib/payload-seed'

const runSeed = async () => {
	const payload = await getPayload({ config })
	const summary = await seedYataDatabase(payload)
	console.info('YATA CMS seed selesai:', summary)
	process.exit(0)
}

runSeed().catch((error) => {
	console.error('Gagal melakukan seed data YATA CMS:', error)
	process.exit(1)
})
