import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/i18n/config'
import type { StoryItem } from '@/data/yata-data'

export interface YataNewsCardProps {
	story: StoryItem
	locale?: Locale
}

export const YataNewsCard: React.FC<YataNewsCardProps> = ({
	story,
	locale = DEFAULT_LOCALE,
}) => {
	return (
		<article className='min-w-0'>
			<Link
				href={localizePath(`/news-stories/${story.slug}`, locale)}
				tabIndex={0}
				className='group relative flex flex-col justify-between h-full min-h-[352px] sm:min-h-[420px] lg:min-h-[462px] rounded-[16px] overflow-hidden bg-[#9C3B7E] text-[#FCF7F8] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#A0E2FA] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#131A33] focus-visible:bg-[#A0E2FA] focus-visible:text-[#131A33] active:scale-[0.98] transition-[background-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#131A33] focus-visible:ring-offset-2'
			>
				<div
					aria-hidden='true'
					className='pointer-events-none absolute inset-0 overflow-hidden'
				>
					<div className='absolute left-[42.5%] sm:left-[56%] top-[-80px] sm:top-[-50px] h-[326px] w-[227px] flex items-center justify-center opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-0 group-focus-visible:opacity-0 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]'>
						<div className='-scale-y-100 rotate-180 h-[326px] w-[227px]'>
							<img
								src='/images/home/news-card-swirl-default.svg'
								alt=''
								className='block size-full max-w-none'
							/>
						</div>
					</div>

					<div className='absolute left-[42.5%] sm:left-[56%] top-[-110px] sm:top-[-98px] h-[375px] w-[261px] flex items-center justify-center opacity-0 translate-y-2 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none'>
						<div className='-scale-y-100 rotate-180 h-[375px] w-[261px]'>
							<img
								src='/images/home/news-card-swirl-hover.svg'
								alt=''
								className='block size-full max-w-none'
							/>
						</div>
					</div>
				</div>

				<div className='relative z-10 px-5 sm:px-[27px] pt-6 sm:pt-[34px] pb-4 sm:pb-5 flex flex-col gap-5 sm:gap-10'>
					<time
						dateTime={story.isoDate}
						className='font-dm-sans text-[14px] font-normal leading-normal'
					>
						{story.shortDate ?? story.date}
					</time>

					<h3 className='font-dm-sans font-semibold text-[22px] sm:text-[26px] xl:text-[28px] leading-[1.24] line-clamp-2'>
						{story.title}
					</h3>
				</div>

				<div className='relative z-10 px-3 pb-3 sm:px-4 sm:pb-4 mt-auto'>
					<div className='relative w-full aspect-[328/180] sm:aspect-[432/237] rounded-[12px] overflow-hidden bg-[#131A33]/15'>
						<Image
							src={story.image}
							alt={story.imageAlt}
							fill
							sizes='(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 94vw'
							className='object-cover transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.06] group-focus-visible:scale-[1.06] motion-reduce:transform-none'
						/>
					</div>
				</div>
			</Link>
		</article>
	)
}
