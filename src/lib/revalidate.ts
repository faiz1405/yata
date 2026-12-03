import { revalidatePath } from 'next/cache'

export const safeRevalidatePaths = (paths: string[]): void => {
	for (const targetPath of paths) {
		try {
			revalidatePath(targetPath)
		} catch {
			// Safe no-op outside a Next.js runtime request scope (CLI seed, Vitest, etc.)
		}
	}
}
