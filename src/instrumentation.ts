/**
 * Next calls register() once when the server starts, in every runtime. The NEXT_RUNTIME
 * check must wrap the import itself so the bundler drops Payload (Node-only) from the edge
 * instrumentation bundle.
 */
export const register = async (): Promise<void> => {
	if (process.env.NEXT_RUNTIME === 'nodejs') {
		const { runPayloadMigrationsOnBoot } = await import('./instrumentation-node')
		await runPayloadMigrationsOnBoot()
	}
}
