import React from 'react'
import type { Metadata } from 'next'
import { AboutHeroSection } from '@/components/frontend/sections/about-hero-section'
import { AboutHistorySection } from '@/components/frontend/sections/about-history-section'
import { AboutValuesSection } from '@/components/frontend/sections/about-values-section'
import { AboutMissionSection } from '@/components/frontend/sections/about-mission-section'
import { AboutTeamSection } from '@/components/frontend/sections/about-team-section'
import { JbcPartnerSection } from '@/components/frontend/layout/jbc-partner-section'
import { JsonLd } from '@/components/frontend/ui/json-ld'
import { getSiteSettings, getTeamMembers } from '@/lib/payload-queries'
import { buildAboutPageSchema, buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
	title: 'Tentang Kami',
	description:
		'Kenali Yayasan Aswana Tumbuh Ananda (YATA): sejarah kami, nilai inti, misi yayasan, anggota organisasi, serta kemitraan bersama Jakarta Behavior Center.',
	path: '/about',
	ogImage: '/images/about/hero-photo.png',
	ogImageAlt: 'Tentang Yayasan Aswana Tumbuh Ananda (YATA)',
})

const AboutPage: React.FC = async () => {
	const [members, siteSettings] = await Promise.all([
		getTeamMembers(),
		getSiteSettings(),
	])

	return (
		<div className='bg-[#FCF7F8] text-[#131A33] overflow-x-clip'>
			<JsonLd data={buildAboutPageSchema()} />
			<AboutHeroSection />
			<AboutHistorySection />
			<AboutValuesSection />
			<AboutMissionSection />
			<AboutTeamSection members={members} />
			<JbcPartnerSection settings={siteSettings} />
		</div>
	)
}

export default AboutPage
