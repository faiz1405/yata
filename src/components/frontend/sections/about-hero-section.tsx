import React from 'react'
import Image from 'next/image'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { HeroEntrance } from '@/components/frontend/motion/editorial-reveal'
import { PageContainer } from '@/components/frontend/ui/page-container'

export interface AboutHeroSectionProps {
	locale?: Locale
}

export const AboutHeroSection: React.FC<AboutHeroSectionProps> = ({
	locale = DEFAULT_LOCALE,
}) => {
	const dict = getDictionary(locale)
	return (
		<section
			aria-labelledby='about-hero-heading'
			className='relative overflow-hidden bg-[#A0E2FA] text-[#131A33]'
		>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 overflow-hidden'
			>
				<div className='relative max-w-[1512px] mx-auto h-full'>
					<img
						src='/images/about/hero-ribbon.svg'
						alt=''
						width={1082}
						height={816}
						className='absolute left-[-65px] sm:left-[20px] lg:left-[99px] top-[95px] sm:top-[60px] lg:top-0 w-[640px] sm:w-[880px] lg:w-[1082px] h-auto max-w-none'
					/>
				</div>
			</div>

			<PageContainer className='relative z-10 pt-[108px] sm:pt-[127px] pb-8 sm:pb-12 lg:pb-[35px] min-h-[743px] sm:min-h-0 lg:min-h-[816px] flex flex-col justify-end'>
				<div className='grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-8 items-stretch'>
					<div className='lg:col-span-6 xl:col-span-7 min-w-0 flex flex-col justify-between gap-7 sm:gap-10 lg:min-h-[654px]'>
						<HeroEntrance delay={0.04} className='min-w-0'>
							<h1
								id='about-hero-heading'
								className='pt-2 lg:pt-[61px] font-signika font-light text-[56px] sm:text-[84px] lg:text-[100px] xl:text-[116px] leading-[1.07] tracking-[-0.01em] text-[#131A33]'
							>
								{dict.about.heroHeading}
							</h1>
						</HeroEntrance>

						<HeroEntrance delay={0.11} yOffset={14}>
							<p className='max-w-[245px] sm:max-w-[343px] lg:pb-4 font-dm-sans font-normal text-[16px] sm:text-[18px] leading-[26px] text-[#131A33] text-pretty'>
								{dict.about.heroDescription}
							</p>
						</HeroEntrance>
					</div>

					<HeroEntrance
						delay={0.16}
						scaleFrom={0.97}
						className='lg:col-span-6 xl:col-span-5 flex justify-end'
					>
						<div className='relative ml-auto lg:ml-0 w-[257px] h-[286px] sm:w-[340px] sm:h-auto sm:aspect-[587/654] lg:w-full lg:max-w-[587px] rounded-[16px] overflow-hidden bg-[#131A33]/10'>
							<Image
								src='/images/about/hero-photo.png'
								alt={dict.about.heroImageAlt}
								fill
								priority
								sizes='(min-width: 1280px) 587px, (min-width: 1024px) 46vw, (min-width: 640px) 340px, 257px'
								className='object-cover object-center'
							/>
						</div>
					</HeroEntrance>
				</div>
			</PageContainer>
		</section>
	)
}
