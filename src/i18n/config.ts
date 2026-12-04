export const SUPPORTED_LOCALES = ['id', 'en'] as const

export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'id'

export const isLocale = (value: string): value is Locale => {
	return (SUPPORTED_LOCALES as readonly string[]).includes(value)
}

export const stripLocalePrefix = (pathname: string): string => {
	if (!pathname || pathname === '/en' || pathname === '/id') {
		return '/'
	}
	if (pathname.startsWith('/en/')) {
		return pathname.slice(3) || '/'
	}
	if (pathname.startsWith('/id/')) {
		return pathname.slice(3) || '/'
	}
	return pathname
}

export const getLocaleFromPathname = (pathname: string): Locale => {
	if (pathname === '/en' || pathname.startsWith('/en/')) {
		return 'en'
	}
	return DEFAULT_LOCALE
}

export const localizePath = (path: string, locale: Locale): string => {
	if (!path) {
		return locale === DEFAULT_LOCALE ? '/' : `/${locale}`
	}

	if (
		path.startsWith('http://') ||
		path.startsWith('https://') ||
		path.startsWith('mailto:') ||
		path.startsWith('tel:') ||
		path.startsWith('#')
	) {
		return path
	}

	const hashIndex = path.indexOf('#')
	const hashPart = hashIndex >= 0 ? path.slice(hashIndex) : ''
	const beforeHash = hashIndex >= 0 ? path.slice(0, hashIndex) : path

	const queryIndex = beforeHash.indexOf('?')
	const queryPart = queryIndex >= 0 ? beforeHash.slice(queryIndex) : ''
	const rawPathname = queryIndex >= 0 ? beforeHash.slice(0, queryIndex) : beforeHash

	const normalized = rawPathname.startsWith('/') ? rawPathname : `/${rawPathname}`
	const basePath = stripLocalePrefix(normalized)

	const localizedPathname =
		locale === DEFAULT_LOCALE
			? basePath
			: basePath === '/'
				? `/${locale}`
				: `/${locale}${basePath}`

	return `${localizedPathname}${queryPart}${hashPart}`
}

export const expandLocalizedRevalidatePaths = (paths: string[]): string[] => {
	const expanded = new Set<string>()

	for (const rawPath of paths) {
		expanded.add(rawPath)
		if (rawPath === '/sitemap.xml' || rawPath.startsWith('/admin')) {
			continue
		}

		const basePath = stripLocalePrefix(rawPath)
		expanded.add(basePath)
		expanded.add(basePath === '/' ? '/id' : `/id${basePath}`)
		expanded.add(basePath === '/' ? '/en' : `/en${basePath}`)
	}

	return Array.from(expanded)
}
