import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DM_Sans, Signika } from 'next/font/google'
import {
	DEFAULT_LOCALE,
	isLocale,
	SUPPORTED_LOCALES,
	type Locale,
} from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { MotionProvider } from '@/components/frontend/motion/motion-provider'
import { SmoothScrollProvider } from '@/components/frontend/motion/smooth-scroll-provider'
import { ReadingProgressBar } from '@/components/frontend/motion/reading-progress-bar'
import { SiteHeader } from '@/components/frontend/layout/site-header'
import { SiteFooter } from '@/components/frontend/layout/site-footer'
import { LivePreviewListener } from '@/components/frontend/layout/live-preview-listener'
import { JsonLd } from '@/components/frontend/ui/json-ld'
import { isDraftModeEnabled } from '@/lib/payload-queries'
import {
	buildOrganizationGraph,
	DEFAULT_OG_IMAGE,
	getRobotsMetadata,
	SITE_URL,
} from '@/lib/seo'
import '../styles.css'

const signika = Signika({
	subsets: ['latin'],
	weight: ['300', '400', '500', '600', '700'],
	variable: '--font-signika',
	display: 'swap',
})

const dmSans = DM_Sans({
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
	variable: '--font-dm-sans',
	display: 'swap',
})

export const generateStaticParams = () => {
	return SUPPORTED_LOCALES.map((locale) => ({ locale }))
}

export interface LocaleLayoutProps {
	children: React.ReactNode
	params: Promise<{ locale: string }>
}

export const generateMetadata = async ({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> => {
	const { locale: rawLocale } = await params
	const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
	const dict = getDictionary(locale)

	return {
		metadataBase: new URL(SITE_URL),
		title: {
			default: dict.metadata.defaultTitle,
			template: dict.metadata.titleTemplate,
		},
		description: dict.metadata.defaultDescription,
		icons: {
			icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
			shortcut: '/favicon.svg',
		},
		alternates: {
			canonical: locale === 'en' ? '/en' : '/',
			languages: {
				id: '/',
				en: '/en',
				'x-default': '/',
			},
		},
		openGraph: {
			type: 'website',
			locale: locale === 'en' ? 'en_US' : 'id_ID',
			alternateLocale: [locale === 'en' ? 'id_ID' : 'en_US'],
			url: locale === 'en' ? '/en' : '/',
			siteName: dict.common.siteName,
			images: [
				{
					url: DEFAULT_OG_IMAGE,
					alt: dict.metadata.defaultOgAlt,
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
		},
		robots: getRobotsMetadata(),
	}
}

const LocaleRootLayout: React.FC<LocaleLayoutProps> = async ({
	children,
	params,
}) => {
	const { locale: rawLocale } = await params
	if (!isLocale(rawLocale)) {
		notFound()
	}

	const locale: Locale = rawLocale
	const dict = getDictionary(locale)
	const draftEnabled = await isDraftModeEnabled()

	return (
		<html lang={locale} className={`${signika.variable} ${dmSans.variable}`}>
			<body className='bg-[#FCF7F8] text-[#131A33] font-dm-sans antialiased'>
				<JsonLd data={buildOrganizationGraph(locale)} />
				<MotionProvider>
					<SmoothScrollProvider>
						<a
							href='#main-content'
							tabIndex={0}
							className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[#131A33] focus:text-[#FCF7F8] focus:text-sm focus:font-medium focus:shadow-lg'
						>
							{dict.common.skipToContent}
						</a>
						<ReadingProgressBar />
						<SiteHeader locale={locale} />
						<main id='main-content' className='min-h-screen'>
							{children}
						</main>
						<SiteFooter locale={locale} />
					</SmoothScrollProvider>
					<LivePreviewListener isDraftMode={draftEnabled} locale={locale} />
				</MotionProvider>
			</body>
		</html>
	)
}

export default LocaleRootLayout
