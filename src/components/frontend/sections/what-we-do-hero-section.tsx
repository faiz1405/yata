import React from 'react'
import Image from 'next/image'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { HeroEntrance } from '@/components/frontend/motion/editorial-reveal'
import { PageContainer } from '@/components/frontend/ui/page-container'

export interface WhatWeDoHeroSectionProps {
	locale?: Locale
}

export const WhatWeDoHeroSection: React.FC<WhatWeDoHeroSectionProps> = ({
	locale = DEFAULT_LOCALE,
}) => {
	const dict = getDictionary(locale)
	return (
		<section
			aria-labelledby='what-we-do-hero-heading'
			className='relative overflow-hidden bg-[#70095D] text-[#FCF7F8]'
		>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 overflow-hidden'
			>
				<div className='relative max-w-[1512px] mx-auto h-full'>
					<img
						src='/images/what-we-do/hero-ribbon.svg'
						alt=''
						width={881}
						height={816}
						className='absolute left-[-96px] sm:left-[-40px] lg:left-0 top-[120px] sm:top-[40px] lg:top-0 w-[540px] sm:w-[760px] lg:w-[881px] h-auto max-w-none'
					/>
				</div>
			</div>

			<PageContainer className='relative z-10 pt-[124px] sm:pt-[127px] pb-5 sm:pb-12 lg:pb-[35px] min-h-[743px] sm:min-h-0 lg:min-h-[816px] flex flex-col justify-between lg:justify-end'>
				<div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-stretch'>
					<div className='lg:col-span-6 xl:col-span-7 min-w-0 flex flex-col justify-between gap-8 sm:gap-10 lg:min-h-[654px]'>
						<HeroEntrance delay={0.04} className='min-w-0'>
							<h1
								id='what-we-do-hero-heading'
								className='pt-0 sm:pt-2 lg:pt-[61px] font-signika font-light text-[56px] sm:text-[84px] lg:text-[100px] xl:text-[116px] leading-[1.1] lg:leading-[1.07] tracking-[-0.01em] text-[#FCF7F8]'
							>
								{dict.whatWeDo.heroHeading}
							</h1>
						</HeroEntrance>

						<HeroEntrance delay={0.11} yOffset={14}>
							<p className='max-w-[245px] sm:max-w-[343px] lg:pb-4 font-dm-sans font-normal text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] text-[#FCF7F8] text-pretty'>
								{dict.whatWeDo.heroDescription}
							</p>
						</HeroEntrance>
					</div>

					<HeroEntrance
						delay={0.16}
						scaleFrom={0.97}
						className='lg:col-span-6 xl:col-span-5 flex justify-end'
					>
						<div className='relative ml-auto w-[257px] h-[286px] sm:w-[340px] sm:h-auto sm:aspect-[587/654] lg:w-full lg:max-w-[587px] rounded-[16px] overflow-hidden bg-[#540645]'>
							<Image
								src='/images/what-we-do/hero-photo.png'
								alt={dict.whatWeDo.heroImageAlt}
								fill
								priority
								sizes='(min-width: 1280px) 587px, (min-width: 1024px) 46vw, (min-width: 640px) 340px, 257px'
								className='object-cover object-[32%_bottom] lg:object-[42%_center]'
							/>
						</div>
					</HeroEntrance>
				</div>
			</PageContainer>
		</section>
	)
}
