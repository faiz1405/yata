'use client'

import React, { useRef, useState } from 'react'
import Image from 'next/image'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { WHAT_WE_DO_CARDS, type WhatWeDoCardItem } from '@/data/yata-data'
import {
	EditorialReveal,
	StaggerItem,
	StaggerList,
} from '@/components/frontend/motion/editorial-reveal'
import { PageContainer } from '@/components/frontend/ui/page-container'

interface SparkleBulletIconProps {
	color: string
}

const SparkleBulletIcon: React.FC<SparkleBulletIconProps> = ({ color }) => (
	<span
		aria-hidden='true'
		className='inline-flex items-center justify-center w-[14px] h-[14px] rounded-full shrink-0 mt-[5px]'
		style={{ backgroundColor: color }}
	>
		<svg viewBox='0 0 12 12' width={8} height={8} fill='none' className='block'>
			<path
				d='M6 0.5C6.35 3.15 7.35 4.8 11.5 6C7.35 7.2 6.35 8.85 6 11.5C5.65 8.85 4.65 7.2 0.5 6C4.65 4.8 5.65 3.15 6 0.5Z'
				fill='#FCF7F8'
			/>
		</svg>
	</span>
)

interface WhatWeDoProgramCardProps {
	card: WhatWeDoCardItem
	locale: Locale
	mobileTilt?: 'left' | 'right'
	isTouchPreview: boolean
	onTogglePreview: (slug: string) => void
	onClosePreview: () => void
	offsetClass?: string
}

const WhatWeDoProgramCard: React.FC<WhatWeDoProgramCardProps> = ({
	card,
	locale,
	mobileTilt,
	isTouchPreview,
	onTogglePreview,
	onClosePreview,
	offsetClass = '',
}) => {
	const dict = getDictionary(locale)
	const triggerButtonRef = useRef<HTMLButtonElement | null>(null)
	const isSky = card.tone === 'sky'
	const resolvedMobileTilt = mobileTilt ?? card.tilt
	const mobileTiltClass = resolvedMobileTilt === 'left' ? '-rotate-3' : 'rotate-3'
	const desktopTiltClass =
		card.tilt === 'left' ? 'lg:-rotate-3' : 'lg:rotate-3'
	const titleFull = `${card.titleLines[0]} ${card.titleLines[1]}`
	const panelId = `what-we-do-panel-${card.slug}`

	const handleToggleClick = () => {
		onTogglePreview(card.slug)
	}

	const handleCloseWithFocus = () => {
		onClosePreview()
		window.requestAnimationFrame(() => triggerButtonRef.current?.focus())
	}

	const handleButtonKeyDown = (
		event: React.KeyboardEvent<HTMLButtonElement | HTMLDivElement>
	) => {
		if (event.key !== 'Escape' || !isTouchPreview) return
		event.preventDefault()
		handleCloseWithFocus()
	}

	return (
		<article
			id={card.slug}
			data-preview={isTouchPreview ? 'open' : 'closed'}
			className={`group relative min-w-0 w-full max-w-[324px] min-[390px]:max-w-[342px] mx-auto md:max-w-none scroll-mt-28 ${offsetClass}`}
		>
			<div
				className={`relative w-full min-h-[363px] md:min-h-[476px] xl:h-[492px] rounded-[16px] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${mobileTiltClass} ${desktopTiltClass} ${
					isTouchPreview
						? 'rotate-0 lg:rotate-0 -translate-y-2'
						: '[@media(hover:hover)_and_(pointer:fine)]:group-hover:rotate-0 [@media(hover:hover)_and_(pointer:fine)]:lg:group-hover:rotate-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-3'
				} active:scale-[0.98]`}
			>
				<div
					className={`relative size-full min-h-[363px] md:min-h-[476px] xl:h-[492px] rounded-[16px] overflow-hidden ${
						isSky ? 'bg-[#A0E2FA] text-[#131A33]' : 'bg-[#70095D] text-[#FCF7F8]'
					}`}
				>
					{/* Layer 1: Default Photo + Bottom-Right Sparkle (Fades Out In Place) */}
					<div
						aria-hidden='true'
						className={`pointer-events-none select-none absolute inset-0 z-0 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
							isTouchPreview
								? 'opacity-0'
								: 'opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-0'
						}`}
					>
						<div
							className={`absolute inset-x-[8px] top-[8px] md:inset-x-[14px] md:top-[14px] h-[246px] min-[390px]:h-[254px] md:h-[314px] xl:h-[322px] rounded-[12px] overflow-hidden bg-[#131A33]/10 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${
								isTouchPreview
									? '[transform:scale(0.97)]'
									: '[transform:scale(1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:[transform:scale(0.97)]'
							}`}
						>
							<Image
								src={card.image}
								alt={card.imageAlt}
								fill
								sizes='(min-width: 1280px) 440px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, 342px'
								className='object-cover object-center'
							/>
						</div>

						<div className='absolute inset-x-5 bottom-5 md:inset-x-7 md:bottom-7 xl:inset-x-8 xl:bottom-7 flex items-start justify-between gap-3 md:gap-4'>
							<span className='invisible min-w-0 font-dm-sans font-medium text-[24px] min-[390px]:text-[28px] md:text-[30px] xl:text-[34px] leading-[1.15] tracking-[-0.01em]'>
								<span className='block'>{card.titleLines[0]}</span>
								<span className='block'>{card.titleLines[1]}</span>
							</span>
							<img
								src={card.badgeSrc}
								alt=''
								width={40}
								height={40}
								className='block w-[32px] h-[32px] md:w-[40px] md:h-[40px] shrink-0 mt-0.5'
							/>
						</div>
					</div>

					{/* Layer 2: Navy Backdrop Overlay */}
					<div
						aria-hidden='true'
						className={`pointer-events-none absolute inset-0 z-10 bg-[#131A33] transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
							isTouchPreview
								? 'opacity-100'
								: 'opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100'
						}`}
					/>

					{/* Layer 3: Stationary Hover Details + Top-Right Sparkle (Fades In Place) */}
					<div
						id={panelId}
						aria-hidden={!isTouchPreview}
						data-lenis-prevent={isTouchPreview ? '' : undefined}
						onKeyDown={isTouchPreview ? handleButtonKeyDown : undefined}
						className={`absolute inset-0 min-w-0 p-5 md:p-7 xl:px-8 xl:py-7 flex flex-col overflow-hidden transition-opacity duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
							isTouchPreview
								? 'z-30 pointer-events-auto opacity-100'
								: 'z-10 pointer-events-none select-none opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100'
						}`}
					>
						<div className='min-w-0 shrink-0 flex items-start justify-between gap-3 md:gap-4'>
							<div
								aria-hidden='true'
								className='invisible select-none min-w-0 font-dm-sans font-medium text-[24px] min-[390px]:text-[28px] md:text-[30px] xl:text-[34px] leading-[1.15] tracking-[-0.01em]'
							>
								<span className='block'>{card.titleLines[0]}</span>
								<span className='block'>{card.titleLines[1]}</span>
							</div>

							{isTouchPreview ? (
								<button
									type='button'
									onClick={handleCloseWithFocus}
									aria-label={`${dict.whatWeDo.programCloseAriaPrefix} ${titleFull}`}
									className='inline-flex items-center justify-center min-h-11 min-w-11 -m-1.5 rounded-full shrink-0 cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#A0E2FA] active:scale-95 transition-[scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]'
								>
									<img
										src={card.badgeSrc}
										alt=''
										aria-hidden='true'
										width={40}
										height={40}
										className='block w-[32px] h-[32px] md:w-[40px] md:h-[40px]'
									/>
								</button>
							) : (
								<img
									src={card.badgeSrc}
									alt=''
									aria-hidden='true'
									width={40}
									height={40}
									className='block w-[32px] h-[32px] md:w-[40px] md:h-[40px] shrink-0 mt-0.5'
								/>
							)}
						</div>

						<div className='flex-1 min-h-0 overflow-y-auto no-scrollbar pt-4 md:pt-6 text-[#FCF7F8]'>
							<p className='font-dm-sans font-normal text-[14px] min-[390px]:text-[15px] md:text-[17px] leading-[21px] md:leading-[25px] text-[#FCF7F8]/95 text-pretty max-w-[360px] md:min-h-[75px]'>
								{card.description}
							</p>

							{card.bullets && card.bullets.length > 0 && (
								<ul className='mt-6 md:mt-9 flex flex-col gap-1.5 md:gap-2'>
									{card.bullets.map((item) => (
										<li
											key={item}
											className='flex items-start gap-2.5 font-dm-sans font-normal text-[13px] min-[390px]:text-[14px] md:text-[16px] leading-[21px] md:leading-[24px] text-[#FCF7F8]'
										>
											<SparkleBulletIcon color={card.bulletColor ?? '#9C3B7E'} />
											<span className='min-w-0'>{item}</span>
										</li>
									))}
								</ul>
							)}
						</div>
					</div>

					{/* Layer 4: Sliding Single Title Only (Bottom-Left -> Top-Left) */}
					<div
						className={`pointer-events-none relative z-40 grid size-full min-h-[363px] md:min-h-[476px] xl:h-[492px] p-5 md:p-7 xl:px-8 xl:py-7 transition-[grid-template-rows] duration-[280ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
							isTouchPreview
								? '[grid-template-rows:0fr_auto_1fr]'
								: '[grid-template-rows:1fr_auto_0fr] [@media(hover:hover)_and_(pointer:fine)]:group-hover:[grid-template-rows:0fr_auto_1fr]'
						}`}
					>
						<div aria-hidden='true' className='min-h-0' />

						<div className='min-w-0 flex items-start justify-between gap-3 md:gap-4'>
							<h3
								className={`min-w-0 font-dm-sans font-medium text-[24px] min-[390px]:text-[28px] md:text-[30px] xl:text-[34px] leading-[1.15] tracking-[-0.01em] transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
									isSky
										? isTouchPreview
											? 'text-[#FCF7F8]'
											: 'text-[#131A33] [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#FCF7F8]'
										: 'text-[#FCF7F8]'
								}`}
							>
								<span className='block'>{card.titleLines[0]}</span>
								<span className='block'>{card.titleLines[1]}</span>
							</h3>
							<span
								aria-hidden='true'
								className='block w-[32px] h-[32px] md:w-[40px] md:h-[40px] shrink-0 mt-0.5'
							/>
						</div>

						<div aria-hidden='true' className='min-h-0' />
					</div>
				</div>

				<button
					ref={triggerButtonRef}
					type='button'
					onClick={handleToggleClick}
					onKeyDown={handleButtonKeyDown}
					tabIndex={0}
					aria-expanded={isTouchPreview}
					aria-controls={panelId}
					aria-label={`${titleFull} — ${dict.whatWeDo.programCardAriaSuffix}`}
					className='absolute inset-0 z-20 size-full rounded-[16px] cursor-pointer bg-transparent focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#131A33] focus-visible:ring-offset-4'
				/>
			</div>
		</article>
	)
}

export interface WhatWeDoProgramsSectionProps {
	cards?: WhatWeDoCardItem[]
	locale?: Locale
}

export const WhatWeDoProgramsSection: React.FC<WhatWeDoProgramsSectionProps> = ({
	cards = WHAT_WE_DO_CARDS,
	locale = DEFAULT_LOCALE,
}) => {
	const dict = getDictionary(locale)
	const [previewSlug, setPreviewSlug] = useState<string | null>(null)

	const rowOneCards = cards.filter((card) => card.row === 1)
	const rowTwoCards = cards.filter((card) => card.row === 2)

	const handleTogglePreview = (slug: string) => {
		setPreviewSlug((prev) => (prev === slug ? null : slug))
	}

	const handleClosePreview = () => {
		setPreviewSlug(null)
	}

	return (
		<section
			aria-labelledby='what-we-do-programs-heading'
			className='bg-[#FCF7F8] text-[#131A33] pt-10 sm:pt-20 lg:pt-[96px] pb-14 sm:pb-24 lg:pb-[132px]'
		>
			<PageContainer>
				<EditorialReveal>
					<h2
						id='what-we-do-programs-heading'
						className='inline-flex items-center justify-center h-[32px] lg:h-[35px] px-[18px] lg:px-5 rounded-[20px] border-[1.25px] border-[#131A33] font-signika font-light text-[14px] lg:text-[16px] leading-none text-[#131A33]'
					>
						{dict.whatWeDo.programsHeading}
					</h2>
				</EditorialReveal>

				<div className='mt-12 sm:mt-14 lg:mt-[56px] flex flex-col gap-12 lg:gap-16'>
					<StaggerList
						staggerDelay={0.06}
						className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-9 lg:gap-6 items-start'
					>
						{rowOneCards.map((card, index) => (
							<StaggerItem key={card.slug} className='min-w-0'>
								<WhatWeDoProgramCard
									card={card}
									locale={locale}
									mobileTilt={index % 2 === 0 ? 'left' : 'right'}
									isTouchPreview={previewSlug === card.slug}
									onTogglePreview={handleTogglePreview}
									onClosePreview={handleClosePreview}
									offsetClass={index === 1 ? 'lg:-mt-8' : ''}
								/>
							</StaggerItem>
						))}
					</StaggerList>

					<StaggerList
						staggerDelay={0.06}
						className='grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-9 lg:gap-7 lg:max-w-[960px] lg:mx-auto w-full items-start'
					>
						{rowTwoCards.map((card, index) => (
							<StaggerItem key={card.slug} className='min-w-0'>
								<WhatWeDoProgramCard
									card={card}
									locale={locale}
									mobileTilt={index % 2 === 0 ? 'right' : 'left'}
									isTouchPreview={previewSlug === card.slug}
									onTogglePreview={handleTogglePreview}
									onClosePreview={handleClosePreview}
									offsetClass={index === 1 ? 'lg:mt-5' : ''}
								/>
							</StaggerItem>
						))}
					</StaggerList>
				</div>
			</PageContainer>
		</section>
	)
}
