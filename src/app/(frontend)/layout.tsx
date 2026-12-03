import React from 'react'
import type { Metadata } from 'next'
import { DM_Sans, Signika } from 'next/font/google'
import { MotionProvider } from '@/components/frontend/motion/motion-provider'
import { SmoothScrollProvider } from '@/components/frontend/motion/smooth-scroll-provider'
import { ReadingProgressBar } from '@/components/frontend/motion/reading-progress-bar'
import { SiteHeader } from '@/components/frontend/layout/site-header'
import { SiteFooter } from '@/components/frontend/layout/site-footer'
import { JsonLd } from '@/components/frontend/ui/json-ld'
import { buildOrganizationGraph, DEFAULT_OG_IMAGE, getRobotsMetadata, SITE_URL } from '@/lib/seo'
import './styles.css'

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

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: 'YATA — Yayasan Aswana Tumbuh Ananda',
		template: '%s | YATA',
	},
	description:
		'Yayasan Aswana Tumbuh Ananda (YATA) mendukung kesejahteraan anak, edukasi keluarga, pendampingan guru, dan lingkungan inklusif bersama Jakarta Behavior Center.',
	icons: {
		icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
		shortcut: '/favicon.svg',
	},
	alternates: {
		canonical: '/',
	},
	openGraph: {
		type: 'website',
		locale: 'id_ID',
		url: '/',
		siteName: 'Yayasan Aswana Tumbuh Ananda (YATA)',
		images: [
			{
				url: DEFAULT_OG_IMAGE,
				alt: 'Yayasan Aswana Tumbuh Ananda — Ruang untuk Semua',
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
	},
	robots: getRobotsMetadata(),
}

export interface RootLayoutProps {
	children: React.ReactNode
}

const RootLayout: React.FC<RootLayoutProps> = ({ children }) => {
	return (
		<html lang='id' className={`${signika.variable} ${dmSans.variable}`}>
			<body className='bg-[#FCF7F8] text-[#131A33] font-dm-sans antialiased'>
				<JsonLd data={buildOrganizationGraph()} />
				<MotionProvider>
					<SmoothScrollProvider>
						<a
							href='#main-content'
							tabIndex={0}
							className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[#131A33] focus:text-[#FCF7F8] focus:text-sm focus:font-medium focus:shadow-lg'
						>
							Langsung ke konten utama
						</a>
						<ReadingProgressBar />
						<SiteHeader />
						<main id='main-content' className='min-h-screen'>
							{children}
						</main>
						<SiteFooter />
					</SmoothScrollProvider>
				</MotionProvider>
			</body>
		</html>
	)
}

export default RootLayout
