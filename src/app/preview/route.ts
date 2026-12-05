import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import type { NextRequest } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { sanitizePreviewPath } from '@/lib/preview'

export const GET = async (request: NextRequest): Promise<Response> => {
	const { searchParams } = new URL(request.url)
	const targetPath = sanitizePreviewPath(searchParams.get('path'))

	const payload = await getPayload({ config })
	const { user } = await payload.auth({ headers: request.headers })

	if (!user) {
		return new Response('Akses preview membutuhkan sesi Admin YATA yang aktif.', {
			status: 401,
		})
	}

	const draft = await draftMode()
	draft.enable()

	redirect(targetPath)
}
