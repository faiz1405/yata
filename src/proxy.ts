import { NextResponse, type NextRequest } from 'next/server'

const BYPASS_PREFIXES = [
	'/admin',
	'/api',
	'/my-route',
	'/preview',
	'/_next',
	'/images',
	'/media',
]

const BYPASS_EXACT = new Set([
	'/favicon.svg',
	'/favicon.ico',
	'/icon.svg',
	'/robots.txt',
	'/sitemap.xml',
])

const STATIC_FILE_REGEX = /\.[a-zA-Z0-9]+$/

export function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl

	if (
		BYPASS_EXACT.has(pathname) ||
		BYPASS_PREFIXES.some(
			(prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
		) ||
		STATIC_FILE_REGEX.test(pathname)
	) {
		return NextResponse.next()
	}

	if (pathname === '/en' || pathname.startsWith('/en/')) {
		return NextResponse.next()
	}

	if (pathname === '/id' || pathname.startsWith('/id/')) {
		const redirectUrl = request.nextUrl.clone()
		redirectUrl.pathname = pathname === '/id' ? '/' : pathname.slice(3) || '/'
		return NextResponse.redirect(redirectUrl, 308)
	}

	const rewriteUrl = request.nextUrl.clone()
	rewriteUrl.pathname = pathname === '/' ? '/id' : `/id${pathname}`
	return NextResponse.rewrite(rewriteUrl)
}

export const config = {
	matcher: [
		'/((?!admin|api|my-route|preview|_next/static|_next/image|images|media|favicon\\.svg|favicon\\.ico|icon\\.svg|robots\\.txt|sitemap\\.xml).*)',
	],
}
