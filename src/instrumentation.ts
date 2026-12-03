const shouldRunMigrationsOnBoot = (): boolean => {
	if (process.env.NEXT_RUNTIME !== 'nodejs') return false
	if (process.env.NODE_ENV !== 'production') return false
	if (process.env.NEXT_PHASE === 'phase-production-build') return false
	if (process.env.PAYLOAD_AUTO_MIGRATE !== 'true') return false

	return Boolean(process.env.DATABASE_URL?.trim() && process.env.PAYLOAD_SECRET?.trim())
}

/**
 * Next calls register() once when the server starts. Initialising Payload here runs
 * `prodMigrations` at container boot instead of on the first request, and a failed
 * migration crashes the process rather than being swallowed by the frontend's
 * static-data fallback.
 */
export const register = async (): Promise<void> => {
	if (!shouldRunMigrationsOnBoot()) return

	const { getPayload } = await import('payload')
	const { default: config } = await import('@payload-config')

	console.log('[instrumentation] Initialising Payload and running pending migrations...')
	await getPayload({ config })
	console.log('[instrumentation] Payload ready, migrations up to date.')
}
