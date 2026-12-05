import React from 'react'
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import type { StoryItem } from '@/data/yata-data'
import {
	EditorialReveal,
	StaggerItem,
	StaggerList,
} from '@/components/frontend/motion/editorial-reveal'
import { YataNewsCard } from '@/components/frontend/ui/yata-news-card'
import { PageContainer } from '@/components/frontend/ui/page-container'
import { YataPillButton } from '@/components/frontend/ui/yata-pill-button'

export interface HomeNewsSectionProps {
	stories: StoryItem[]
	locale?: Locale
	heading?: string
}

export const HomeNewsSection: React.FC<HomeNewsSectionProps> = ({
	stories,
	locale = DEFAULT_LOCALE,
	heading,
}) => {
	const dict = getDictionary(locale)
	const sectionHeading = heading?.trim() || dict.home.newsHeading
	const visibleStories = stories.slice(0, 3)

	return (
		<section
			aria-labelledby='home-news-heading'
			className='relative z-10 pt-10 sm:pt-16 lg:pt-[104px] pb-16 sm:pb-24 lg:pb-[114px]'
		>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute left-1/2 lg:left-[calc(50%+75px)] top-[135px] sm:top-[155px] lg:top-[170px] -translate-x-1/2 -translate-y-1/2 w-[580px] sm:w-[1000px] lg:w-[1228px] aspect-[1228/1151] rotate-[19.07deg] -z-10'
			>
				<img
					src='/images/home/news-bg-ribbon.svg'
					alt=''
					width={1228}
					height={1151}
					className='block size-full max-w-none'
				/>
			</div>

			<PageContainer className='relative z-10 flex flex-col items-center'>
				<EditorialReveal className='flex flex-col items-center text-center'>
					<span className='inline-flex items-center justify-center h-[32px] lg:h-[35px] px-[18px] lg:px-5 rounded-[20px] bg-[#131A33] border-[1.25px] border-[#131A33] font-signika font-light text-[14px] lg:text-[16px] leading-none text-[#FCF7F8]'>
						{dict.home.newsBadge}
					</span>

					<h2
						id='home-news-heading'
						className='mt-7 sm:mt-12 lg:mt-[72px] font-signika font-light text-[44px] min-[390px]:text-[52px] sm:text-[60px] xl:text-[80px] leading-[1.08] max-w-[354px] sm:max-w-none text-[#131A33]'
					>
						{sectionHeading}
					</h2>
				</EditorialReveal>

				<StaggerList
					staggerDelay={0.06}
					className='mt-11 sm:mt-14 lg:mt-[64px] w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-5'
				>
					{visibleStories.map((story) => (
						<StaggerItem key={story.slug} className='min-w-0 h-full'>
							<YataNewsCard story={story} locale={locale} />
						</StaggerItem>
					))}
				</StaggerList>

				<EditorialReveal
					delay={0.1}
					className='mt-8 sm:mt-12 w-full sm:w-auto flex justify-center'
				>
					<YataPillButton
						href={localizePath('/news-stories', locale)}
						label={dict.home.newsCta}
						variant='sky-navy'
						size='md'
						fullWidthOnMobile
					/>
				</EditorialReveal>
			</PageContainer>
		</section>
	)
}
