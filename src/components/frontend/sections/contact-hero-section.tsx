import React from 'react'
import Image from 'next/image'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { DEFAULT_SITE_SETTINGS, type SiteSettingsData } from '@/data/yata-data'
import { HeroEntrance } from '@/components/frontend/motion/editorial-reveal'
import { PageContainer } from '@/components/frontend/ui/page-container'

export interface ContactHeroSectionProps {
	settings?: SiteSettingsData
	locale?: Locale
}

const toTelHref = (rawPhone: string): string => {
	const digits = rawPhone.replace(/[^\d+]/g, '')
	if (digits.startsWith('+')) return `tel:${digits}`
	if (digits.startsWith('0')) return `tel:+62${digits.slice(1)}`
	return `tel:${digits}`
}

export const ContactHeroSection: React.FC<ContactHeroSectionProps> = ({
	settings = DEFAULT_SITE_SETTINGS,
	locale = DEFAULT_LOCALE,
}) => {
	const dict = getDictionary(locale)
	return (
		<section
			aria-labelledby='contact-hero-heading'
			className='relative overflow-hidden bg-[#FCF7F8] text-[#131A33]'
		>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 overflow-hidden'
			>
				<div className='relative max-w-[1512px] mx-auto h-full'>
					<div className='lg:hidden absolute left-[calc(50%-440px)] top-[-41px] w-[678px] h-[668px] -scale-y-100'>
						<img
							src='/images/contact/hero-ribbon-mobile.svg'
							alt=''
							width={678}
							height={668}
							className='block rotate-[113deg] origin-center max-w-none'
						/>
					</div>
					<img
						src='/images/contact/hero-ribbon.svg'
						alt=''
						width={912}
						height={816}
						className='hidden lg:block absolute left-0 top-0 w-[912px] h-auto max-w-none'
					/>
				</div>
			</div>

			<PageContainer className='relative z-10 pt-[124px] sm:pt-[127px] pb-5 sm:pb-16 lg:pb-[35px] min-h-[743px] sm:min-h-0 lg:min-h-[816px] flex flex-col justify-between lg:justify-end'>
				<div className='flex-1 lg:flex-none flex flex-col justify-between gap-7 sm:gap-10 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-stretch'>
					<div className='lg:col-span-6 xl:col-span-7 min-w-0 flex flex-col gap-4 sm:gap-6 lg:justify-between lg:gap-12 lg:min-h-[654px]'>
						<HeroEntrance delay={0.04} className='min-w-0'>
							<h1
								id='contact-hero-heading'
								className='pt-0 sm:pt-2 lg:pt-[61px] font-signika font-light text-[56px] sm:text-[84px] lg:text-[100px] xl:text-[116px] leading-[1.14] sm:leading-[1.07] tracking-[-0.01em] text-[#131A33]'
							>
								{dict.contact.heroHeading}
							</h1>
						</HeroEntrance>

						<HeroEntrance delay={0.11} yOffset={14} className='min-w-0'>
							<address className='not-italic w-full max-w-[253px] sm:max-w-[379px] min-w-0 lg:pb-3 flex flex-col gap-6 font-dm-sans text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] text-[#131A33]'>
								<div>
									<p className='font-bold sm:font-semibold'>{dict.contact.officeLabel}</p>
									<p className='font-normal text-pretty'>
										{settings.operationalAddress}, {settings.addressCity}
									</p>
								</div>

								<div>
									<p className='font-bold sm:font-semibold'>{dict.contact.phoneLabel}</p>
									<p className='font-normal flex flex-wrap items-center gap-x-1.5'>
										<a
											href={toTelHref(settings.primaryPhone)}
											tabIndex={0}
											className='inline-flex items-center min-h-11 hover:underline underline-offset-4 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#131A33] rounded'
										>
											{settings.primaryPhone}
										</a>
										<span aria-hidden='true'>/</span>
										<a
											href={toTelHref(settings.secondaryPhone)}
											tabIndex={0}
											className='inline-flex items-center min-h-11 hover:underline underline-offset-4 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#131A33] rounded'
										>
											{settings.secondaryPhone}
										</a>
									</p>
								</div>

								<div>
									<p className='font-bold sm:font-semibold'>{dict.contact.emailLabel}</p>
									<p className='font-normal'>
										<a
											href={`mailto:${settings.contactEmail}`}
											tabIndex={0}
											className='inline-flex items-center min-h-11 max-w-full min-w-0 hover:underline underline-offset-4 break-all focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#131A33] rounded'
										>
											{settings.contactEmail}
										</a>
									</p>
								</div>
							</address>
						</HeroEntrance>
					</div>

					<HeroEntrance
						delay={0.16}
						scaleFrom={0.97}
						className='lg:col-span-6 xl:col-span-5 flex justify-end'
					>
						<div className='relative ml-auto lg:ml-0 w-[257px] h-[286px] sm:w-[340px] sm:h-auto sm:aspect-[587/654] lg:w-full lg:max-w-[587px] rounded-[16px] overflow-hidden bg-[#ECE6E8]'>
							<Image
								src='/images/contact/hero-photo.png'
								alt={dict.contact.heroImageAlt}
								fill
								priority
								sizes='(min-width: 1280px) 587px, (min-width: 1024px) 46vw, (min-width: 640px) 340px, 257px'
								className='object-cover object-[42%_center] lg:object-center'
							/>
						</div>
					</HeroEntrance>
				</div>
			</PageContainer>
		</section>
	)
}
