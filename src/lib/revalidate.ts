import { revalidatePath } from 'next/cache'
import { expandLocalizedRevalidatePaths } from '@/i18n/config'

export const safeRevalidatePaths = (paths: string[]): void => {
	const targetPaths = expandLocalizedRevalidatePaths(paths)
	for (const targetPath of targetPaths) {
		try {
			revalidatePath(targetPath)
		} catch {
			// Safe no-op outside a Next.js runtime request scope (CLI seed, Vitest, etc.)
		}
	}
}
