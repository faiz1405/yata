import React from 'react'
import type { Metadata } from 'next'
import { NEWS_STORIES } from '@/data/yata-data'
import { HomeHeroSection } from '@/components/frontend/sections/home-hero-section'
import { HomeAboutSection } from '@/components/frontend/sections/home-about-section'
import { HomeProgramSection } from '@/components/frontend/sections/home-program-section'
import { HomeNewsSection } from '@/components/frontend/sections/home-news-section'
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

const HomePage: React.FC = () => {
	const featuredHomeStories = NEWS_STORIES.slice(0, 3)

	return (
		<>
			<HomeHeroSection />
			<HomeAboutSection />

			<div className='relative overflow-hidden bg-[#FCF7F8]'>
				<HomeProgramSection />
				<HomeNewsSection stories={featuredHomeStories} />
			</div>
		</>
	)
}

export default HomePage
