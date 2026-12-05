import React from 'react'
import Image from 'next/image'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { DEFAULT_SITE_SETTINGS, type SiteSettingsData } from '@/data/yata-data'
import { EditorialReveal } from '@/components/frontend/motion/editorial-reveal'
import { PageContainer } from '@/components/frontend/ui/page-container'
import { YataPillButton } from '@/components/frontend/ui/yata-pill-button'

export interface JbcPartnerSectionProps {
	settings?: SiteSettingsData
	locale?: Locale
}

export const JbcPartnerSection: React.FC<JbcPartnerSectionProps> = ({
	settings = DEFAULT_SITE_SETTINGS,
	locale = DEFAULT_LOCALE,
}) => {
	const dict = getDictionary(locale)
	const visitAriaLabel = dict.about.jbcCtaAriaTemplate.replace('{name}', settings.jbcName)
	return (
		<section
			aria-labelledby='jbc-partner-heading'
			className='bg-[#FCF7F8] text-[#131A33] py-14 sm:py-20 lg:pt-[62px] lg:pb-[114px]'
		>
			<PageContainer>
				<EditorialReveal>
					<div className='grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-stretch'>
						<div className='lg:col-span-5 min-w-0 flex flex-col justify-between gap-6 sm:gap-8 lg:gap-10 max-w-[464px]'>
							<div>
								<h2 id='jbc-partner-heading' className='sr-only'>
									{dict.about.jbcHeadingPrefix} {settings.jbcName}
								</h2>
								<img
									src='/images/about/jbc-logo.svg'
									alt={settings.jbcName}
									width={190}
									height={42}
									className='block h-[35px] sm:h-[42px] w-auto'
								/>
							</div>

							<p className='font-dm-sans font-normal text-[20px] sm:text-[26px] xl:text-[28px] leading-[1.32] tracking-[-0.28px] text-black lg:text-[#131A33] text-pretty'>
								{settings.jbcDescription}
							</p>

							<div className='hidden lg:block min-w-0'>
								<YataPillButton
									href={settings.jbcUrl}
									external
									label={dict.about.jbcCta}
									variant='navy'
									size='lg'
									pillClassName='flex-1 min-w-0 max-w-[420px]'
									ariaLabel={visitAriaLabel}
									className='w-full max-w-[464px]'
								/>
							</div>
						</div>

						<div className='lg:col-span-7 min-w-0 flex lg:justify-end'>
							<div className='relative w-full max-w-[827px] aspect-[353/187] sm:aspect-[827/438] rounded-[16px] lg:rounded-[25px] overflow-hidden bg-[#E7EDF3]'>
								<Image
									src='/images/about/jbc-photo.png'
									alt={dict.about.jbcImageAlt}
									fill
									sizes='(min-width: 1280px) 827px, (min-width: 1024px) 58vw, 100vw'
									className='object-cover object-center'
								/>
							</div>
						</div>
					</div>

					<div className='lg:hidden mt-7 sm:mt-8'>
						<YataPillButton
							href={settings.jbcUrl}
							external
							label={dict.about.jbcCta}
							variant='navy'
							size='lg'
							fullWidthOnMobile
							ariaLabel={visitAriaLabel}
							className='max-w-[464px]'
						/>
					</div>
				</EditorialReveal>
			</PageContainer>
		</section>
	)
}
