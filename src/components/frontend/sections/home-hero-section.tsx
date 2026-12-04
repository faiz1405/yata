import React from 'react'
import Image from 'next/image'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { HeroEntrance } from '@/components/frontend/motion/editorial-reveal'

export interface HomeHeroSectionProps {
	locale?: Locale
}

export const HomeHeroSection: React.FC<HomeHeroSectionProps> = ({
	locale = DEFAULT_LOCALE,
}) => {
	const dict = getDictionary(locale)
	return (
		<section
			aria-labelledby='home-hero-heading'
			className='relative overflow-hidden bg-[#131A33] min-h-[max(680px,87svh)] sm:min-h-0 sm:h-[720px] lg:h-[816px] flex items-end'
		>
			<div aria-hidden='true' className='pointer-events-none absolute inset-0'>
				<Image
					src='/images/home/hero-kv.png'
					alt={dict.home.heroImageAlt}
					fill
					priority
					sizes='100vw'
					className='object-cover object-top lg:object-center'
				/>
				<div className='absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-black/55 via-black/20 to-transparent lg:hidden' />
			</div>

			<div className='relative z-10 max-w-[1432px] mx-auto w-full px-5 sm:px-8 xl:px-10 pb-9 sm:pb-12 lg:pb-[44px] pt-28 flex flex-col lg:flex-row lg:items-end justify-between gap-8 sm:gap-5 lg:gap-10'>
				<HeroEntrance delay={0.04} className='min-w-0'>
					<h1
						id='home-hero-heading'
						className='min-w-0 font-signika font-light text-[clamp(3.25rem,14vw,4rem)] sm:text-[64px] lg:text-[78px] xl:text-[102px] 2xl:text-[116px] leading-[1] lg:leading-[0.98] tracking-[-0.01em] text-[#FCF7F8]'
					>
						{dict.home.heroHeading}
					</h1>
				</HeroEntrance>

				<HeroEntrance delay={0.11} yOffset={14} className='max-w-[368px] lg:pb-2 shrink-0'>
					<p className='font-dm-sans font-normal text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] text-[#FCF7F8]'>
						{dict.home.heroDescription}
					</p>
				</HeroEntrance>
			</div>
		</section>
	)
}
