import React from 'react'
import Image from 'next/image'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { HeroEntrance } from '@/components/frontend/motion/editorial-reveal'
import { PageContainer } from '@/components/frontend/ui/page-container'

export interface NewsHeroSectionProps {
	locale?: Locale
}

export const NewsHeroSection: React.FC<NewsHeroSectionProps> = ({
	locale = DEFAULT_LOCALE,
}) => {
	const dict = getDictionary(locale)
	return (
		<section
			aria-labelledby='news-hero-heading'
			className='relative overflow-hidden bg-[#131A33] text-[#FCF7F8]'
		>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 overflow-hidden'
			>
				<div className='relative max-w-[1512px] mx-auto h-full'>
					<img
						src='/images/news/hero-ribbon-mobile.svg'
						alt=''
						width={678}
						height={668}
						className='lg:hidden absolute left-[calc(50%-140px)] top-[-86px] w-[678px] h-[668px] max-w-none rotate-[-105deg] origin-center'
					/>
					<img
						src='/images/news/hero-ribbon.svg'
						alt=''
						width={963}
						height={816}
						className='hidden lg:block absolute left-[219px] top-0 w-[963px] h-auto max-w-none'
					/>
				</div>
			</div>

			<PageContainer className='relative z-10 pt-[124px] sm:pt-[127px] pb-5 sm:pb-12 lg:pb-[35px] min-h-[743px] sm:min-h-0 lg:min-h-[816px] flex flex-col justify-between lg:justify-end'>
				<div className='flex-1 lg:flex-none flex flex-col justify-between gap-8 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-stretch'>
					<div className='lg:col-span-6 xl:col-span-7 min-w-0 flex flex-col gap-5 sm:gap-6 lg:justify-between lg:gap-10 lg:min-h-[654px]'>
						<HeroEntrance delay={0.04} className='min-w-0'>
							<h1
								id='news-hero-heading'
								className='pt-0 sm:pt-2 lg:pt-[61px] font-signika font-light text-[56px] sm:text-[84px] lg:text-[100px] xl:text-[116px] leading-[1.14] sm:leading-[1.07] tracking-[-0.01em] text-[#FCF7F8]'
							>
								<span className='block'>{dict.news.heroHeadingLine1}</span>
								<span className='block'>{dict.news.heroHeadingLine2}</span>
							</h1>
						</HeroEntrance>

						<HeroEntrance delay={0.11} yOffset={14}>
							<p className='max-w-[245px] sm:max-w-[343px] lg:pb-4 font-dm-sans font-normal text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] text-[#FCF7F8] text-pretty'>
								{dict.news.heroDescription}
							</p>
						</HeroEntrance>
					</div>

					<HeroEntrance
						delay={0.16}
						scaleFrom={0.97}
						className='lg:col-span-6 xl:col-span-5 flex justify-end'
					>
						<div className='relative ml-auto lg:ml-0 w-[257px] h-[286px] sm:w-[340px] sm:h-auto sm:aspect-[587/654] lg:w-full lg:max-w-[587px] rounded-[16px] overflow-hidden bg-[#1D284D]'>
							<Image
								src='/images/news/hero-photo.png'
								alt={dict.news.heroImageAlt}
								fill
								priority
								sizes='(min-width: 1280px) 587px, (min-width: 1024px) 46vw, (min-width: 640px) 340px, 257px'
								className='object-cover object-[center_18%]'
							/>
						</div>
					</HeroEntrance>
				</div>
			</PageContainer>
		</section>
	)
}
