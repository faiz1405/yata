'use client'

import React, { useRef } from 'react'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { ABOUT_VALUE_CARDS } from '@/data/yata-data'
import {
	EditorialReveal,
	StaggerItem,
	StaggerList,
} from '@/components/frontend/motion/editorial-reveal'
import { YataScrollArrowButton } from '@/components/frontend/ui/yata-scroll-arrow-button'

export interface AboutValuesSectionProps {
	locale?: Locale
}

export const AboutValuesSection: React.FC<AboutValuesSectionProps> = ({
	locale = DEFAULT_LOCALE,
}) => {
	const dict = getDictionary(locale)
	const railRef = useRef<HTMLDivElement | null>(null)

	const handleScrollNext = () => {
		const rail = railRef.current
		if (!rail) return

		const maxScrollLeft = rail.scrollWidth - rail.clientWidth
		if (rail.scrollLeft >= maxScrollLeft - 24) {
			rail.scrollTo({ left: 0, behavior: 'smooth' })
			return
		}

		const step = window.innerWidth < 640 ? 320 : 430
		rail.scrollBy({ left: step, behavior: 'smooth' })
	}

	return (
		<section
			aria-labelledby='about-values-heading'
			className='relative bg-[#131A33] text-[#FCF7F8] py-14 sm:py-20 lg:pt-[72px] lg:pb-[104px] overflow-x-clip'
		>
			<div className='max-w-[1432px] mx-auto w-full px-5 sm:px-8 xl:px-10'>
				<EditorialReveal className='flex flex-col sm:flex-row sm:items-end justify-between gap-6'>
					<h2
						id='about-values-heading'
						className='text-center sm:text-left font-signika font-light text-[46px] min-[390px]:text-[52px] sm:text-[64px] xl:text-[80px] leading-[1.05] text-[#FCF7F8]'
					>
						{dict.about.valuesHeading}
					</h2>

					<div className='hidden sm:flex flex-col items-end gap-3'>
						<YataScrollArrowButton
							onClick={handleScrollNext}
							ariaLabel={dict.about.valuesScrollAriaLabel}
						/>
						<span className='font-dm-sans font-normal text-[14px] sm:text-[16px] leading-normal text-[#FCF7F8]'>
							{dict.about.valuesScrollLabel}
						</span>
					</div>
				</EditorialReveal>
			</div>

			<div
				ref={railRef}
				className='mt-6 sm:mt-10 lg:mt-[54px] overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-pl-5 sm:scroll-pl-8 xl:scroll-pl-10'
			>
				<div className='max-w-[1432px] mx-auto px-5 sm:px-8 xl:px-10'>
					<StaggerList
						as='ul'
						staggerDelay={0.05}
						ariaLabel={dict.about.valuesListAriaLabel}
						className='flex items-start gap-7 sm:gap-10 lg:gap-[46px] pt-6 sm:pt-8 pb-12 sm:pb-16 lg:pb-20 pr-6 sm:pr-10 w-max'
					>
						{ABOUT_VALUE_CARDS.map((card) => {
							const isPlum = card.tone === 'plum'

							return (
								<StaggerItem
									as='li'
									key={card.id}
									className={`shrink-0 snap-start w-[280px] min-[390px]:w-[295px] sm:w-[340px] lg:w-[384px] h-[276px] min-[390px]:h-[290px] sm:h-[340px] lg:h-[378px] ${
										isPlum ? 'mt-3 sm:mt-4 lg:mt-[42px]' : 'mt-0'
									}`}
								>
									<div
										className={`relative size-full rounded-[16px] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${
											isPlum
												? '-rotate-3 bg-[#9C3B7E] shadow-[9px_12px_0px_0px_#70095D]'
												: 'rotate-3 bg-[#25639A] shadow-[9px_12px_0px_0px_#A0E2FA]'
										} [@media(hover:hover)_and_(pointer:fine)]:hover:rotate-0 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-2`}
									>
										<div className='relative size-full rounded-[16px] overflow-hidden'>
											<h3 className='relative z-10 px-6 sm:px-[30px] pt-6 sm:pt-[34px] font-dm-sans font-medium text-[24px] min-[390px]:text-[28px] sm:text-[32px] lg:text-[36px] leading-[1.15] text-[#FCF7F8]'>
												{card.title}
											</h3>

											<div
												aria-hidden='true'
												className={`pointer-events-none absolute ${card.artworkPositionClass}`}
											>
												<img
													src={card.artworkSrc}
													alt=''
													className='block size-full max-w-none'
												/>
											</div>
										</div>
									</div>
								</StaggerItem>
							)
						})}
					</StaggerList>
				</div>
			</div>

			<div className='mt-2 flex sm:hidden flex-col items-center gap-3 px-5'>
				<YataScrollArrowButton
					onClick={handleScrollNext}
					ariaLabel={dict.about.valuesScrollAriaLabel}
				/>
				<span className='font-dm-sans font-normal text-[14px] leading-normal text-[#FCF7F8]'>
					{dict.about.valuesScrollLabel}
				</span>
			</div>
		</section>
	)
}
