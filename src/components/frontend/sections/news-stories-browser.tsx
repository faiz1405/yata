'use client'

import React, { useMemo, useRef, useState } from 'react'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import type { StoryItem } from '@/data/yata-data'
import {
	EditorialReveal,
	StaggerItem,
	StaggerList,
} from '@/components/frontend/motion/editorial-reveal'
import { PageContainer } from '@/components/frontend/ui/page-container'
import { YataNewsCard } from '@/components/frontend/ui/yata-news-card'

export type NewsFilterTab = 'all' | 'articles' | 'events'

const FILTER_TABS: NewsFilterTab[] = ['all', 'articles', 'events']
const ITEMS_PER_PAGE = 6

export interface NewsStoriesBrowserProps {
	stories: StoryItem[]
	locale?: Locale
}

const matchesFilterTab = (story: StoryItem, tab: NewsFilterTab): boolean => {
	if (tab === 'all') return true
	if (tab === 'articles') {
		return story.category === 'Stories' || story.category === 'Insights'
	}
	return story.category === 'News' || story.category === 'Podcast'
}

type PaginationSlot = number | 'ellipsis'

const getPaginationSlots = (currentPage: number, totalPages: number): PaginationSlot[] => {
	if (totalPages <= 5) {
		return Array.from({ length: totalPages }, (_, index) => index + 1)
	}

	if (currentPage <= 3) {
		return [1, 2, 3, 'ellipsis', totalPages]
	}

	if (currentPage >= totalPages - 2) {
		return [1, 'ellipsis', totalPages - 2, totalPages - 1, totalPages]
	}

	return [1, 'ellipsis', currentPage, 'ellipsis', totalPages]
}

export const NewsStoriesBrowser: React.FC<NewsStoriesBrowserProps> = ({
	stories,
	locale = DEFAULT_LOCALE,
}) => {
	const dict = getDictionary(locale)
	const [activeTab, setActiveTab] = useState<NewsFilterTab>('all')
	const [currentPage, setCurrentPage] = useState<number>(1)
	const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

	const filteredStories = useMemo(
		() => stories.filter((story) => matchesFilterTab(story, activeTab)),
		[stories, activeTab]
	)

	const totalPages = Math.max(1, Math.ceil(filteredStories.length / ITEMS_PER_PAGE))
	const safeCurrentPage = Math.min(currentPage, totalPages)

	const paginatedStories = useMemo(() => {
		const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE
		return filteredStories.slice(startIndex, startIndex + ITEMS_PER_PAGE)
	}, [filteredStories, safeCurrentPage])

	const paginationSlots = useMemo(
		() => getPaginationSlots(safeCurrentPage, totalPages),
		[safeCurrentPage, totalPages]
	)

	const handleSelectTab = (tab: NewsFilterTab) => {
		setActiveTab(tab)
		setCurrentPage(1)
	}

	const handleTabKeyDown = (
		event: React.KeyboardEvent<HTMLButtonElement>,
		index: number
	) => {
		let nextIndex: number | null = null
		if (event.key === 'ArrowRight') {
			nextIndex = (index + 1) % FILTER_TABS.length
		} else if (event.key === 'ArrowLeft') {
			nextIndex = (index - 1 + FILTER_TABS.length) % FILTER_TABS.length
		} else if (event.key === 'Home') {
			nextIndex = 0
		} else if (event.key === 'End') {
			nextIndex = FILTER_TABS.length - 1
		}

		if (nextIndex === null) return

		event.preventDefault()
		handleSelectTab(FILTER_TABS[nextIndex])
		tabRefs.current[nextIndex]?.focus()
	}

	const handleSelectPage = (page: number) => {
		setCurrentPage(page)
	}

	return (
		<section
			aria-labelledby='news-stories-browser-heading'
			className='bg-[#FCF7F8] text-[#131A33] pt-10 sm:pt-20 lg:pt-[95px] pb-12 sm:pb-24 lg:pb-[88px]'
		>
			<PageContainer>
				<h2 id='news-stories-browser-heading' className='sr-only'>
					{dict.news.browserSrHeading}
				</h2>

				<EditorialReveal>
					<div
						role='tablist'
						aria-label={dict.news.filterAriaLabel}
						className='grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-5'
					>
						{FILTER_TABS.map((tab, index) => {
							const isSelected = activeTab === tab

							return (
								<button
									key={tab}
									ref={(node) => {
										tabRefs.current[index] = node
									}}
									id={`news-tab-${tab}`}
									type='button'
									role='tab'
									aria-selected={isSelected}
									aria-controls='news-stories-tabpanel'
									tabIndex={isSelected ? 0 : -1}
									onClick={() => handleSelectTab(tab)}
									onKeyDown={(event) => handleTabKeyDown(event, index)}
									className={`inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[101px] min-h-11 px-3 sm:px-5 rounded-[22px] border-[1.25px] border-[#131A33] font-signika font-light text-[14px] sm:text-[16px] leading-none transition-[background-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transform-none cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#131A33] focus-visible:ring-offset-2 ${
										isSelected
											? 'bg-[#131A33] text-[#FCF7F8]'
											: 'bg-transparent text-[#131A33] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#131A33]/8'
									}`}
								>
									{dict.news.tabs[tab]}
								</button>
							)
						})}
					</div>
				</EditorialReveal>

				<div
					id='news-stories-tabpanel'
					role='tabpanel'
					tabIndex={paginatedStories.length === 0 ? 0 : undefined}
					aria-labelledby={`news-tab-${activeTab}`}
				>
					{paginatedStories.length === 0 ? (
						<div className='mt-8 sm:mt-16 rounded-[16px] border border-[#131A33]/15 bg-white/60 px-6 py-14 text-center'>
							<p className='font-dm-sans text-[18px] text-[#131A33]/80'>
								{dict.news.emptyState}
							</p>
						</div>
					) : (
						<StaggerList
							key={`${activeTab}-${safeCurrentPage}`}
							staggerDelay={0.045}
							className='mt-7 sm:mt-14 lg:mt-[64px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-6 sm:gap-y-10 lg:gap-y-[56px]'
						>
							{paginatedStories.map((story) => (
								<StaggerItem key={story.slug} className='min-w-0 h-full'>
									<YataNewsCard story={story} locale={locale} />
								</StaggerItem>
							))}
						</StaggerList>
					)}
				</div>

				{totalPages > 1 && (
					<nav
						aria-label={dict.news.paginationAriaLabel}
						className='mt-10 sm:mt-16 lg:mt-[72px] flex items-center justify-center gap-0.5 sm:gap-6'
					>
						{paginationSlots.map((slot, index) => {
							if (slot === 'ellipsis') {
								return (
									<span
										key={`ellipsis-${index}`}
										aria-hidden='true'
										className='px-1 font-dm-sans font-semibold text-[19px] leading-none text-[#C4C4C4]/70 select-none'
									>
										...
									</span>
								)
							}

							const isCurrent = slot === safeCurrentPage

							return (
								<button
									key={slot}
									type='button'
									onClick={() => handleSelectPage(slot)}
									tabIndex={0}
									aria-label={`${dict.news.pageAriaPrefix} ${slot}`}
									aria-current={isCurrent ? 'page' : undefined}
									className='inline-flex items-center justify-center min-h-11 min-w-11 rounded-full cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#131A33] active:scale-[0.95] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none'
								>
									<span
										className={`inline-flex items-center justify-center w-[27px] h-[27px] sm:w-[39px] sm:h-[39px] rounded-full font-dm-sans font-semibold text-[14px] sm:text-[18px] leading-none transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
											isCurrent
												? 'bg-[#25639A] text-[#FCF7F8]'
												: 'bg-[#D9D9D9] text-[#131A33] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#131A33] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#FCF7F8]'
										}`}
									>
										{slot}
									</span>
								</button>
							)
						})}
					</nav>
				)}
			</PageContainer>
		</section>
	)
}
