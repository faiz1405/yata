export interface PreviewBreakpoint {
	name: string
	label: string
	width: number
	height: number
}

export const PREVIEW_BREAKPOINTS: PreviewBreakpoint[] = [
	{
		name: 'mobile',
		label: 'Mobile (390px)',
		width: 390,
		height: 844,
	},
	{
		name: 'tablet',
		label: 'Tablet (768px)',
		width: 768,
		height: 1024,
	},
	{
		name: 'desktop',
		label: 'Desktop (1440px)',
		width: 1440,
		height: 900,
	},
]

export const resolveLocalizedPreviewPath = (
	basePath: string,
	localeCode?: string | null
): string => {
	const normalizedBase = basePath.startsWith('/') ? basePath : `/${basePath}`

	if (localeCode === 'en') {
		return normalizedBase === '/' ? '/en' : `/en${normalizedBase}`
	}

	return normalizedBase
}

export const sanitizePreviewPath = (rawPath: string | null | undefined): string => {
	if (!rawPath || !rawPath.startsWith('/') || rawPath.startsWith('//')) {
		return '/'
	}

	return rawPath
}

export const buildPreviewUrl = (targetPath: string): string => {
	const safePath = sanitizePreviewPath(targetPath)
	return `/preview?path=${encodeURIComponent(safePath)}`
}
