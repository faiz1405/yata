import React from 'react'
import Image from 'next/image'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import type { HomePageContentData } from '@/data/yata-data'
import { HeroEntrance } from '@/components/frontend/motion/editorial-reveal'
import { PageContainer } from '@/components/frontend/ui/page-container'

export interface HomeHeroSectionProps {
	locale?: Locale
	content?: HomePageContentData
}

export const HomeHeroSection: React.FC<HomeHeroSectionProps> = ({
	locale = DEFAULT_LOCALE,
	content,
}) => {
	const dict = getDictionary(locale)
	const heroHeading = content?.heroHeading ?? dict.home.heroHeading
	const heroDescription = content?.heroDescription ?? dict.home.heroDescription
	const desktopImage = content?.heroImageDesktop ?? '/images/home/hero-kv.png'
	const mobileImage = content?.heroImageMobile
	const heroImageAlt = content?.heroImageAlt ?? dict.home.heroImageAlt
	const hasDistinctMobileImage = Boolean(mobileImage && mobileImage !== desktopImage)

	return (
		<section
			aria-labelledby='home-hero-heading'
			className='relative overflow-hidden bg-[#131A33] min-h-[max(680px,87svh)] sm:min-h-0 sm:h-[720px] lg:h-[816px] flex items-end'
		>
			<div aria-hidden='true' className='pointer-events-none absolute inset-0'>
				{hasDistinctMobileImage && mobileImage ? (
					<>
						<Image
							src={mobileImage}
							alt={heroImageAlt}
							fill
							priority
							sizes='100vw'
							className='lg:hidden object-cover object-top'
						/>
						<Image
							src={desktopImage}
							alt={heroImageAlt}
							fill
							priority
							sizes='100vw'
							className='hidden lg:block object-cover object-center'
						/>
					</>
				) : (
					<Image
						src={desktopImage}
						alt={heroImageAlt}
						fill
						priority
						sizes='100vw'
						className='object-cover object-top lg:object-center'
					/>
				)}
				<div className='absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-black/55 via-black/20 to-transparent lg:hidden' />
			</div>

			<PageContainer className='relative z-10 pb-9 sm:pb-12 lg:pb-[44px] pt-28 flex flex-col lg:flex-row lg:items-end justify-between gap-8 sm:gap-5 lg:gap-10'>
				<HeroEntrance
					delay={0.04}
					className='min-w-0 w-full lg:max-w-[520px] xl:max-w-[700px] 2xl:max-w-[827px]'
				>
					<h1
						id='home-hero-heading'
						className='min-w-0 font-signika font-light text-[clamp(3.25rem,14vw,4rem)] sm:text-[64px] lg:text-[74px] xl:text-[96px] 2xl:text-[116px] leading-[1] lg:leading-[0.9] tracking-[-0.01em] text-[#FCF7F8]'
					>
						{heroHeading}
					</h1>
				</HeroEntrance>

				<HeroEntrance delay={0.11} yOffset={14} className='w-full max-w-[368px] shrink-0'>
					<p className='font-dm-sans font-normal text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] text-[#FCF7F8]'>
						{heroDescription}
					</p>
				</HeroEntrance>
			</PageContainer>
		</section>
	)
}
