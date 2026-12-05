import React from 'react'
import Image from 'next/image'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import {
	EditorialReveal,
	StaggerItem,
	StaggerList,
} from '@/components/frontend/motion/editorial-reveal'
import { PageContainer } from '@/components/frontend/ui/page-container'

export interface AboutMissionSectionProps {
	locale?: Locale
}

export const AboutMissionSection: React.FC<AboutMissionSectionProps> = ({
	locale = DEFAULT_LOCALE,
}) => {
	const dict = getDictionary(locale)
	return (
		<section
			aria-labelledby='about-mission-heading'
			className='bg-[#FCF7F8] pt-10 sm:pt-12 lg:pt-[40px] pb-12 lg:pb-[48px]'
		>
			<PageContainer>
				<div className='lg:relative lg:rounded-[25px] lg:overflow-hidden lg:min-h-[776px] lg:flex lg:flex-col lg:justify-end lg:bg-[#0E2841]'>
					<div className='relative rounded-[25px] overflow-hidden min-h-[420px] sm:min-h-[480px] flex flex-col justify-end lg:block lg:static lg:min-h-0 lg:overflow-visible bg-[#0E2841] lg:bg-transparent'>
						<Image
							src='/images/about/mission-composite.png'
							alt={dict.about.missionImageAlt}
							fill
							sizes='(min-width: 1512px) 1432px, 95vw'
							className='object-cover object-[30%_center] lg:object-center'
						/>

					<div
						aria-hidden='true'
						className='pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08111F]/70 via-[#08111F]/20 to-transparent lg:from-black/30 lg:via-transparent'
					/>

					<div className='relative z-10 px-6 sm:px-10 lg:px-[47px] pb-7 sm:pb-10 lg:pb-0 lg:pt-[320px]'>
						<EditorialReveal>
							<h2
								id='about-mission-heading'
								className='font-signika font-light text-[44px] min-[390px]:text-[48px] sm:text-[64px] xl:text-[88px] leading-[1.06] text-[#FCF7F8] lg:text-right'
							>
								{dict.about.missionHeading}
							</h2>
						</EditorialReveal>
					</div>
				</div>

				<StaggerList
					as='ol'
					staggerDelay={0.06}
					className='relative z-10 mt-8 sm:mt-10 lg:mt-[88px] px-1 sm:px-4 lg:px-[47px] lg:pb-[48px] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#131A33]/25 lg:divide-white/40'
				>
					{dict.about.missions.map((mission, index) => (
						<StaggerItem
							as='li'
							key={mission.id}
							className={`min-w-0 flex flex-col gap-5 lg:gap-6 ${
								index === 0
									? 'pb-6 lg:py-2 lg:pr-8 xl:pr-12'
									: index === 1
										? 'py-6 lg:py-2 lg:px-8 xl:px-12'
										: 'pt-6 lg:py-2 lg:pl-8 xl:pl-12'
							}`}
						>
							<div
								aria-hidden='true'
								className='flex items-center gap-1'
							>
								{Array.from({ length: mission.dotCount }).map((_, dotIdx) => (
									<span
										key={`${mission.id}-dot-${dotIdx}`}
										className='inline-flex shrink-0'
									>
										<img
											src='/images/about/mission-dot-dark.svg'
											alt=''
											width={23}
											height={23}
											className='block lg:hidden w-[23px] h-[23px] shrink-0'
										/>
										<img
											src='/images/about/mission-dot.svg'
											alt=''
											width={23}
											height={23}
											className='hidden lg:block w-[23px] h-[23px] shrink-0'
										/>
									</span>
								))}
							</div>

							<div className='font-dm-sans text-[16px] sm:text-[18px] leading-[26px] text-[#131A33] lg:text-[#FCF7F8] max-w-[560px] lg:max-w-[374px]'>
								<h3 className='font-semibold'>{mission.title}</h3>
								<p className='font-normal text-pretty'>{mission.description}</p>
							</div>
						</StaggerItem>
					))}
				</StaggerList>
				</div>
			</PageContainer>
		</section>
	)
}
