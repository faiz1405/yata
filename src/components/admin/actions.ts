'use server'

import { headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'
import { seedYataDatabase, type SeedResult } from '@/lib/payload-seed'
import { safeRevalidatePaths } from '@/lib/revalidate'

export interface SeedActionResult {
	ok: boolean
	error?: string
	result?: SeedResult
}

export const seedInitialYataDataAction = async (): Promise<SeedActionResult> => {
	try {
		const payload = await getPayload({ config })
		const requestHeaders = await headers()
		const { user } = await payload.auth({ headers: requestHeaders })

		if (!user) {
			return {
				ok: false,
				error: 'Anda harus masuk sebagai admin untuk menjalankan pengisian data awal.',
			}
		}

		const result = await seedYataDatabase(payload)
		safeRevalidatePaths([
			'/admin',
			'/',
			'/about',
			'/what-we-do',
			'/news-stories',
			'/contact',
			'/sitemap.xml',
		])

		return {
			ok: true,
			result,
		}
	} catch (err) {
		console.error('seedInitialYataDataAction error:', err)
		return {
			ok: false,
			error: 'Gagal mengisi data awal. Pastikan database PostgreSQL aktif.',
		}
	}
}
