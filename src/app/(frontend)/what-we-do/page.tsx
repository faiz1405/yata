import React from 'react'
import type { Metadata } from 'next'
import { WhatWeDoHeroSection } from '@/components/frontend/sections/what-we-do-hero-section'
import { WhatWeDoProgramsSection } from '@/components/frontend/sections/what-we-do-programs-section'
import { WhatWeDoMerchandiseSection } from '@/components/frontend/sections/what-we-do-merchandise-section'
import { JsonLd } from '@/components/frontend/ui/json-ld'
import { getWhatWeDoPrograms } from '@/lib/payload-queries'
import { buildPageMetadata, buildWhatWeDoSchema } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
	title: 'Upaya Kami',
	description:
		'Jelajahi lima program Yayasan Aswana Tumbuh Ananda (YATA): Parent & Family Education, Community Awareness, Professional & Teacher Education, Family Support Program, Children & Youth Programs, serta Merchandise edukatif.',
	path: '/what-we-do',
	ogImage: '/images/what-we-do/hero-photo.png',
	ogImageAlt: 'Lima program inklusif Yayasan Aswana Tumbuh Ananda (YATA)',
})

const WhatWeDoPage: React.FC = async () => {
	const programs = await getWhatWeDoPrograms()

	return (
		<div className='bg-[#FCF7F8] text-[#131A33] overflow-x-clip'>
			<JsonLd data={buildWhatWeDoSchema()} />
			<WhatWeDoHeroSection />
			<WhatWeDoProgramsSection cards={programs} />
			<WhatWeDoMerchandiseSection />
		</div>
	)
}

export default WhatWeDoPage
