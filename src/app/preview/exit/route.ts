import { draftMode } from 'next/headers'
import { NextResponse, type NextRequest } from 'next/server'
import { sanitizePreviewPath } from '@/lib/preview'

const resolveRedirectTarget = async (request: NextRequest): Promise<string | null> => {
	const { searchParams } = new URL(request.url)
	const queryRedirect = searchParams.get('redirectTo')
	if (queryRedirect) {
		return sanitizePreviewPath(queryRedirect)
	}

	const contentType = request.headers.get('content-type') || ''
	if (
		request.method === 'POST' &&
		(contentType.includes('application/x-www-form-urlencoded') ||
			contentType.includes('multipart/form-data'))
	) {
		const formData = await request.formData().catch(() => null)
		const formRedirect = formData?.get('redirectTo')
		if (typeof formRedirect === 'string' && formRedirect.trim()) {
			return sanitizePreviewPath(formRedirect)
		}
	}

	return null
}

const disableDraftAndRespond = async (request: NextRequest): Promise<NextResponse> => {
	const draft = await draftMode()
	draft.disable()

	const targetPath = await resolveRedirectTarget(request)
	if (targetPath) {
		return NextResponse.redirect(new URL(targetPath, request.url), { status: 303 })
	}

	return NextResponse.json({ ok: true, isDraftMode: false })
}

export const POST = async (request: NextRequest): Promise<NextResponse> => {
	return disableDraftAndRespond(request)
}

export const GET = async (request: NextRequest): Promise<NextResponse> => {
	return disableDraftAndRespond(request)
}
