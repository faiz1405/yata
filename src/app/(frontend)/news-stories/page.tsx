import React from 'react'
import type { Metadata } from 'next'
import { NEWS_STORIES } from '@/data/yata-data'
import { NewsHeroSection } from '@/components/frontend/sections/news-hero-section'
import { NewsStoriesBrowser } from '@/components/frontend/sections/news-stories-browser'
import { JsonLd } from '@/components/frontend/ui/json-ld'
import { buildNewsListSchema, buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
	title: 'Kabar & Inspirasi',
	description:
		'Cerita keluarga, artikel edukasi, berita kegiatan, dan inspirasi inklusivitas dari Yayasan Aswana Tumbuh Ananda (YATA).',
	path: '/news-stories',
	ogImage: '/images/news/hero-photo.png',
	ogImageAlt: 'Kabar & Inspirasi Yayasan Aswana Tumbuh Ananda (YATA)',
})

const NewsStoriesPage: React.FC = () => {
	return (
		<div className='bg-[#FCF7F8] text-[#131A33] overflow-x-clip'>
			<JsonLd data={buildNewsListSchema()} />
			<NewsHeroSection />
			<NewsStoriesBrowser stories={NEWS_STORIES} />
		</div>
	)
}

export default NewsStoriesPage
