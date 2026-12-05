import React from 'react'
import Image from 'next/image'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { EditorialReveal } from '@/components/frontend/motion/editorial-reveal'
import { PageContainer } from '@/components/frontend/ui/page-container'

export interface AboutHistorySectionProps {
	locale?: Locale
}

export const AboutHistorySection: React.FC<AboutHistorySectionProps> = ({
	locale = DEFAULT_LOCALE,
}) => {
	const dict = getDictionary(locale)
	return (
		<section
			aria-labelledby='about-history-heading'
			className='bg-[#FCF7F8] text-[#131A33] py-14 sm:py-20 lg:pt-[95px] lg:pb-[96px]'
		>
			<PageContainer>
				<EditorialReveal>
					<div className='grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-6 items-start'>
						<div className='lg:col-span-3'>
							<h2
								id='about-history-heading'
								className='inline-flex items-center justify-center h-[32px] sm:h-[35px] px-5 rounded-[20px] border-[1.25px] border-[#131A33] font-signika font-light text-[16px] leading-none text-[#131A33]'
							>
								{dict.about.historyHeading}
							</h2>
						</div>

						<div className='lg:col-span-6 min-w-0 flex flex-col gap-7 font-dm-sans font-normal text-[20px] sm:text-[22px] lg:text-[24px] leading-[28px] sm:leading-[1.5] text-[#131A33] text-pretty'>
							<p>{dict.about.historyParagraph1}</p>
							<p>{dict.about.historyParagraph2}</p>
						</div>
					</div>
				</EditorialReveal>

				<EditorialReveal delay={0.08}>
					<div className='mt-10 sm:mt-16 lg:mt-[96px] -mx-5 px-5 md:mx-0 md:px-0 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-[15px] md:grid md:grid-cols-12 md:gap-5 md:overflow-visible'>
						<div className='shrink-0 snap-start w-[262px] md:w-auto md:col-span-3 relative h-[261px] md:h-[300px] lg:h-[342px] rounded-[16px] overflow-hidden bg-[#E9E4E6]'>
							<Image
								src='/images/about/history-1.png'
								alt={dict.about.historyImageAlts[0]}
								fill
								sizes='(min-width: 1024px) 24vw, (min-width: 768px) 25vw, 262px'
								className='object-cover object-[86%_center]'
							/>
						</div>

						<div className='shrink-0 snap-start w-[88vw] max-w-[539px] md:w-auto md:max-w-none md:col-span-6 relative h-[261px] md:h-[300px] lg:h-[342px] rounded-[16px] overflow-hidden bg-[#E9E4E6]'>
							<Image
								src='/images/about/history-2.png'
								alt={dict.about.historyImageAlts[1]}
								fill
								sizes='(min-width: 1024px) 49vw, (min-width: 768px) 50vw, 88vw'
								className='object-cover object-center'
							/>
						</div>

						<div className='shrink-0 snap-start w-[263px] md:w-auto md:col-span-3 relative h-[261px] md:h-[300px] lg:h-[342px] rounded-[16px] overflow-hidden bg-[#E9E4E6]'>
							<Image
								src='/images/about/history-3.png'
								alt={dict.about.historyImageAlts[2]}
								fill
								sizes='(min-width: 1024px) 24vw, (min-width: 768px) 25vw, 263px'
								className='object-cover object-center'
							/>
						</div>
					</div>
				</EditorialReveal>
			</PageContainer>
		</section>
	)
}
