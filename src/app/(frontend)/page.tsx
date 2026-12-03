import React from 'react'
import type { Metadata } from 'next'
import { HomeHeroSection } from '@/components/frontend/sections/home-hero-section'
import { HomeAboutSection } from '@/components/frontend/sections/home-about-section'
import { HomeProgramSection } from '@/components/frontend/sections/home-program-section'
import { HomeNewsSection } from '@/components/frontend/sections/home-news-section'
import { getHomePrograms, getPublishedStories } from '@/lib/payload-queries'
import { buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
	title: 'Yayasan Aswana Tumbuh Ananda (YATA) — Ruang untuk Semua',
	absoluteTitle: true,
	description:
		'Yayasan Aswana Tumbuh Ananda hadir untuk mendukung kesejahteraan anak dan keluarga, khususnya keluarga yang memiliki anak berkebutuhan khusus.',
	path: '/',
	ogImage: '/images/home/hero-kv.png',
	ogImageAlt: 'Anak bermain ceria di ruang inklusif Yayasan Aswana Tumbuh Ananda',
})

const HomePage: React.FC = async () => {
	const [programs, stories] = await Promise.all([
		getHomePrograms(),
		getPublishedStories(),
	])
	const featuredHomeStories = stories.slice(0, 3)

	return (
		<>
			<HomeHeroSection />
			<HomeAboutSection />

			<div className='relative overflow-hidden bg-[#FCF7F8]'>
				<HomeProgramSection cards={programs} />
				<HomeNewsSection stories={featuredHomeStories} />
			</div>
		</>
	)
}

export default HomePage
