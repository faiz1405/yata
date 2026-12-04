import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { WhatWeDoHeroSection } from '@/components/frontend/sections/what-we-do-hero-section'
import { WhatWeDoProgramsSection } from '@/components/frontend/sections/what-we-do-programs-section'
import { WhatWeDoMerchandiseSection } from '@/components/frontend/sections/what-we-do-merchandise-section'
import { JsonLd } from '@/components/frontend/ui/json-ld'
import { getWhatWeDoPrograms } from '@/lib/payload-queries'
import { buildPageMetadata, buildWhatWeDoSchema } from '@/lib/seo'

export interface WhatWeDoPageProps {
	params: Promise<{ locale: string }>
}

export const generateMetadata = async ({
	params,
}: WhatWeDoPageProps): Promise<Metadata> => {
	const { locale: rawLocale } = await params
	const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
	const dict = getDictionary(locale)

	return buildPageMetadata({
		title: dict.metadata.whatWeDoTitle,
		description: dict.metadata.whatWeDoDescription,
		path: '/what-we-do',
		locale,
		ogImage: '/images/what-we-do/hero-photo.png',
		ogImageAlt: dict.metadata.whatWeDoOgAlt,
	})
}

const WhatWeDoPage: React.FC<WhatWeDoPageProps> = async ({ params }) => {
	const { locale: rawLocale } = await params
	if (!isLocale(rawLocale)) {
		notFound()
	}

	const locale: Locale = rawLocale
	const programs = await getWhatWeDoPrograms(locale)

	return (
		<div className='bg-[#FCF7F8] text-[#131A33] overflow-x-clip'>
			<JsonLd data={buildWhatWeDoSchema(locale)} />
			<WhatWeDoHeroSection locale={locale} />
			<WhatWeDoProgramsSection cards={programs} locale={locale} />
			<WhatWeDoMerchandiseSection locale={locale} />
		</div>
	)
}

export default WhatWeDoPage
