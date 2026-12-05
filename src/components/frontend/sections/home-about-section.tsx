import React from 'react'
import Image from 'next/image'
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import type { HomePageContentData } from '@/data/yata-data'
import { EditorialReveal } from '@/components/frontend/motion/editorial-reveal'
import { PageContainer } from '@/components/frontend/ui/page-container'
import { YataPillButton } from '@/components/frontend/ui/yata-pill-button'

export interface HomeAboutSectionProps {
	locale?: Locale
	content?: HomePageContentData
}

export const HomeAboutSection: React.FC<HomeAboutSectionProps> = ({
	locale = DEFAULT_LOCALE,
	content,
}) => {
	const dict = getDictionary(locale)
	const aboutHeading = content?.aboutHeading ?? dict.home.aboutHeading
	const aboutParagraphs = content?.aboutParagraphs?.length
		? content.aboutParagraphs
		: [
				dict.home.aboutParagraph1,
				dict.home.aboutParagraph2,
				dict.home.aboutParagraph3,
			]
	const desktopImage = content?.aboutImageDesktop ?? '/images/home/about-photo.png'
	const desktopWidth = content?.aboutImageWidth ?? 736
	const desktopHeight = content?.aboutImageHeight ?? 981
	const mobileImage = content?.aboutImageMobile
	const mobileWidth = content?.aboutImageMobileWidth ?? desktopWidth
	const mobileHeight = content?.aboutImageMobileHeight ?? desktopHeight
	const aboutImageAlt = content?.aboutImageAlt ?? dict.home.aboutImageAlt

	return (
		<section
			aria-labelledby='home-about-heading'
			className='relative overflow-hidden bg-[#9C3B7E] text-[#FCF7F8]'
		>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 overflow-hidden'
			>
				<div className='absolute left-[-699px] top-[80px] w-[1290px] h-[1176px] lg:left-[-10px] lg:top-[-190px] lg:w-[1492px] lg:h-[1399px] max-w-none'>
					<img
						src='/images/home/about-ribbon.svg'
						alt=''
						className='block size-full max-w-none'
					/>
				</div>
			</div>

			<PageContainer className='relative z-10 py-10 sm:py-20 lg:pt-[56px] lg:pb-[72px]'>
				<EditorialReveal>
					<span className='inline-flex items-center justify-center h-[32px] lg:h-[35px] px-[18px] lg:px-5 rounded-[20px] border-[1.25px] border-[#FCF7F8] font-signika font-light text-[14px] lg:text-[16px] leading-none text-[#FCF7F8]'>
						{dict.home.aboutBadge}
					</span>

					<h2
						id='home-about-heading'
						className='mt-12 sm:mt-14 lg:mt-[72px] max-w-[948px] font-signika font-medium text-[28px] sm:text-[38px] lg:text-[48px] leading-[1.22] text-[#FCF7F8]'
					>
						{aboutHeading}
					</h2>
				</EditorialReveal>

				<div className='mt-12 sm:mt-14 lg:mt-[72px] flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-14 xl:gap-20 2xl:gap-[141px]'>
					<EditorialReveal className='hidden lg:block shrink-0 lg:w-[52%] xl:w-[640px] 2xl:w-[706px]'>
						<div className='w-full max-w-[706px] rounded-[25px] overflow-hidden bg-[#7E2C65]'>
							<Image
								src={desktopImage}
								alt={aboutImageAlt}
								width={desktopWidth}
								height={desktopHeight}
								sizes='(min-width: 1280px) 706px, (min-width: 1024px) 52vw, 100vw'
								className='block w-full h-auto max-h-[680px] object-cover object-[50%_26%]'
							/>
						</div>
					</EditorialReveal>

					<EditorialReveal
						delay={0.08}
						className='min-w-0 flex-1 flex flex-col gap-9 lg:gap-10 sm:max-w-[478px]'
					>
						{mobileImage && (
							<div className='lg:hidden w-full rounded-[20px] overflow-hidden bg-[#7E2C65]'>
								<Image
									src={mobileImage}
									alt={aboutImageAlt}
									width={mobileWidth}
									height={mobileHeight}
									sizes='(min-width: 640px) 505px, 92vw'
									className='block w-full h-auto max-h-[520px] object-cover object-center'
								/>
							</div>
						)}

						<div className='flex flex-col gap-5 font-dm-sans font-normal text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] text-[#FCF7F8]'>
							{aboutParagraphs.map((paragraph, index) => (
								<p key={`home-about-p-${index}`}>{paragraph}</p>
							))}
						</div>

						<YataPillButton
							href={localizePath('/about', locale)}
							label={dict.home.aboutCta}
							variant='sky-light'
							size='md'
							fullWidthOnMobile
							className='sm:self-start'
						/>
					</EditorialReveal>
				</div>
			</PageContainer>
		</section>
	)
}
