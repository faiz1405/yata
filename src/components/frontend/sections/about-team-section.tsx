import React from 'react'
import Image from 'next/image'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { ABOUT_TEAM_MEMBERS, type AboutTeamMember } from '@/data/yata-data'
import {
	EditorialReveal,
	StaggerItem,
	StaggerList,
} from '@/components/frontend/motion/editorial-reveal'
import { PageContainer } from '@/components/frontend/ui/page-container'

export interface AboutTeamSectionProps {
	members?: AboutTeamMember[]
	locale?: Locale
}

export const AboutTeamSection: React.FC<AboutTeamSectionProps> = ({
	members = ABOUT_TEAM_MEMBERS,
	locale = DEFAULT_LOCALE,
}) => {
	const dict = getDictionary(locale)
	return (
		<section
			aria-labelledby='about-team-heading'
			className='bg-[#FCF7F8] text-[#131A33] py-14 sm:py-20 lg:pt-[76px] lg:pb-[64px]'
		>
			<PageContainer>
				<EditorialReveal>
					<div className='grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-start'>
						<div className='lg:col-span-5'>
							<h2
								id='about-team-heading'
								className='inline-flex items-center justify-center h-[32px] sm:h-[35px] px-5 rounded-[20px] border-[1.25px] border-[#131A33] font-signika font-light text-[16px] leading-none text-[#131A33]'
							>
								{dict.about.teamHeading}
							</h2>
						</div>

						<div className='lg:col-span-7'>
							<p className='max-w-[706px] lg:ml-auto font-dm-sans font-normal text-[20px] sm:text-[22px] lg:text-[24px] leading-[28px] sm:leading-[1.5] text-[#131A33] text-pretty'>
								{dict.about.teamDescription}
							</p>
						</div>
					</div>
				</EditorialReveal>

				<StaggerList
					as='ul'
					staggerDelay={0.055}
					ariaLabel={dict.about.teamListAriaLabel}
					className='mt-10 sm:mt-16 lg:mt-[96px] grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6 sm:gap-5'
				>
					{members.map((member) => (
						<StaggerItem
							as='li'
							key={member.id}
							className='min-w-0 bg-[#A0E2FA] rounded-[12px] p-2 sm:p-[15px] flex flex-col gap-3 sm:gap-5'
						>
							<div className='relative w-full aspect-[154/153] sm:aspect-[314/311] rounded-[10px] sm:rounded-[12px] overflow-hidden bg-[#FCF7F8]'>
								<Image
									src={member.photo ?? '/images/about/team-placeholder.png'}
									alt={
										member.photo
											? member.name
											: `${dict.about.teamPhotoFallbackPrefix} ${member.name}`
									}
									fill
									sizes='(min-width: 1024px) 22vw, 45vw'
									className={
										member.photo
											? 'object-cover object-top'
											: 'object-cover opacity-10'
									}
								/>
							</div>

							<div className='min-w-0 px-0.5 pb-1 sm:pb-1.5 flex flex-col gap-0.5 sm:gap-1'>
								<p className='font-signika font-normal text-[12px] sm:text-[14px] leading-normal text-[#131A33]'>
									{member.role}
								</p>
								<h3 className='font-dm-sans font-medium text-[14px] sm:text-[20px] leading-snug text-[#131A33]'>
									{member.name}
								</h3>
							</div>
						</StaggerItem>
					))}
				</StaggerList>
			</PageContainer>
		</section>
	)
}
