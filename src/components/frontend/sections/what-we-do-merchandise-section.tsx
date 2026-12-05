import React from 'react'
import Image from 'next/image'
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { EditorialReveal } from '@/components/frontend/motion/editorial-reveal'
import { PageContainer } from '@/components/frontend/ui/page-container'
import { YataPillButton } from '@/components/frontend/ui/yata-pill-button'

export interface WhatWeDoMerchandiseSectionProps {
	locale?: Locale
}

export const WhatWeDoMerchandiseSection: React.FC<WhatWeDoMerchandiseSectionProps> = ({
	locale = DEFAULT_LOCALE,
}) => {
	const dict = getDictionary(locale)
	const merchandiseHref = localizePath('/contact?type=merchandise', locale)
	return (
		<section
			aria-labelledby='what-we-do-merchandise-heading'
			className='bg-[#FCF7F8] pb-14 sm:pb-16 lg:pb-[40px]'
		>
			<PageContainer>
				<EditorialReveal className='w-full max-w-[353px] sm:max-w-[440px] lg:max-w-none mx-auto'>
				<div className='group/merch relative rounded-[25px] overflow-hidden bg-[#9C3B7E] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#5398D3] transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] h-[353px] sm:h-[380px] lg:h-auto lg:min-h-[375px]'>
					{/* Decorative Swirl Ribbon & Sparkle Layers (Default Plum <-> Hover Sky) */}
					<div
						aria-hidden='true'
						className='pointer-events-none absolute inset-0 overflow-hidden'
					>
						<div className='absolute left-[-185px] top-[-220px] w-[560px] h-[525px] lg:left-[12%] lg:top-[-110%] lg:w-[1120px] lg:h-[1050px] rotate-[22.33deg] opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover/merch:opacity-0 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]'>
							<img
								src='/images/what-we-do/merch-ribbon-default.svg'
								alt=''
								className='block size-full max-w-none'
							/>
						</div>

						<div className='absolute left-[-185px] top-[-220px] w-[560px] h-[525px] lg:left-[12%] lg:top-[-110%] lg:w-[1120px] lg:h-[1050px] rotate-[22.33deg] opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover/merch:opacity-100 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]'>
							<img
								src='/images/what-we-do/merch-ribbon-hover.svg'
								alt=''
								className='block size-full max-w-none'
							/>
						</div>

						<div className='hidden lg:block absolute left-[3.74%] bottom-[16.84%] w-[83px] h-[83px] rotate-[20.66deg] opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover/merch:opacity-0 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]'>
							<img
								src='/images/what-we-do/merch-sparkle-default.svg'
								alt=''
								width={83}
								height={83}
								className='block size-full'
							/>
						</div>

						<div className='hidden lg:block absolute left-[3.74%] bottom-[16.84%] w-[83px] h-[83px] rotate-[20.66deg] opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover/merch:opacity-100 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]'>
							<img
								src='/images/what-we-do/merch-sparkle-hover.svg'
								alt=''
								width={83}
								height={83}
								className='block size-full'
							/>
						</div>
					</div>

					{/* Mobile Book Artwork (Flush Bottom Inside 353x353 Card) */}
					<div
						aria-hidden='true'
						className='lg:hidden pointer-events-none absolute left-1/2 -translate-x-1/2 top-[7px] w-[285px] min-[390px]:w-[303px] aspect-[303/454]'
					>
						<Image
							src='/images/what-we-do/merch-book.png'
							alt=''
							fill
							sizes='(min-width: 390px) 303px, 285px'
							className='object-cover object-top'
						/>
					</div>

					{/* Desktop Center Book Artwork */}
					<div
						aria-hidden='true'
						className='hidden lg:block pointer-events-none absolute left-1/2 -translate-x-1/2 top-[-152px] w-[489px] h-[733px]'
					>
						<Image
							src='/images/what-we-do/merch-book.png'
							alt=''
							fill
							sizes='489px'
							className='object-cover object-center transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/merch:scale-[1.03] motion-reduce:transform-none'
						/>
					</div>

					{/* Content Layer */}
					<div className='relative z-10 h-full lg:min-h-[375px] px-7 pt-9 lg:px-[47px] lg:pt-[56px] lg:pb-[30px] flex flex-col justify-between gap-8'>
						<h2
							id='what-we-do-merchandise-heading'
							className='font-signika font-light text-[36px] min-[390px]:text-[40px] lg:text-[64px] leading-[1.08] text-[#FCF7F8]'
						>
							{dict.whatWeDo.merchandiseHeading}
						</h2>

						<div className='hidden lg:flex justify-end'>
							<YataPillButton
								href={merchandiseHref}
								label={dict.whatWeDo.merchandiseCta}
								variant='sky-light'
								size='md'
								surfaceClassName='[@media(hover:hover)_and_(pointer:fine)]:group-hover/merch:bg-[#FCF7F8]'
								ariaLabel={dict.whatWeDo.merchandiseCtaAriaLabel}
							/>
						</div>
					</div>
				</div>
			</EditorialReveal>

				<div className='lg:hidden mt-5 w-full max-w-[353px] sm:max-w-[440px] mx-auto flex justify-center'>
					<YataPillButton
						href={merchandiseHref}
						label={dict.whatWeDo.merchandiseCta}
						variant='sky-navy'
						size='md'
						fullWidthOnMobile
						ariaLabel={dict.whatWeDo.merchandiseCtaAriaLabel}
					/>
				</div>
			</PageContainer>
		</section>
	)
}
