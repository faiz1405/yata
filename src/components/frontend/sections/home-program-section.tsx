'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { HOME_PROGRAM_CARDS, type HomeProgramCardItem } from '@/data/yata-data'
import {
	EditorialReveal,
	StaggerItem,
	StaggerList,
} from '@/components/frontend/motion/editorial-reveal'
import {
	PAGE_CONTAINER_CLASS,
	PageContainer,
} from '@/components/frontend/ui/page-container'
import { YataPillButton } from '@/components/frontend/ui/yata-pill-button'

export interface HomeProgramSectionProps {
	cards?: HomeProgramCardItem[]
	locale?: Locale
	heading?: string
}

export const HomeProgramSection: React.FC<HomeProgramSectionProps> = ({
	cards = HOME_PROGRAM_CARDS,
	locale = DEFAULT_LOCALE,
	heading,
}) => {
	const dict = getDictionary(locale)
	const sectionHeading = heading?.trim() || dict.home.programsHeading
	const [previewSlug, setPreviewSlug] = useState<string | null>(null)

	const handleToggleCardPreview = (slug: string) => {
		setPreviewSlug((prev) => (prev === slug ? null : slug))
	}

	const handleCardKeyDown = (
		event: React.KeyboardEvent<HTMLButtonElement>,
		isPreviewOpen: boolean
	) => {
		if (event.key !== 'Escape' || !isPreviewOpen) return
		event.preventDefault()
		setPreviewSlug(null)
	}

	return (
		<section
			aria-labelledby='home-programs-heading'
			className='relative z-20 pt-16 sm:pt-24 lg:pt-[114px] pb-14 md:pb-0'
		>
			<PageContainer>
				<div className='flex flex-col md:flex-row md:items-center justify-between gap-6'>
					<EditorialReveal>
						<h2
							id='home-programs-heading'
							className='font-signika font-light text-[46px] min-[390px]:text-[52px] sm:text-[64px] xl:text-[80px] leading-[1.05] text-center md:text-left text-[#131A33]'
						>
							{sectionHeading}
						</h2>
					</EditorialReveal>

					<EditorialReveal delay={0.06} className='hidden md:flex items-center'>
						<YataPillButton
							href={localizePath('/what-we-do', locale)}
							label={dict.home.programsCta}
							variant='plum'
							pillClassName='min-w-[220px] sm:min-w-[303px]'
						/>
					</EditorialReveal>
				</div>
			</PageContainer>

			<div className='mt-10 sm:mt-8 md:overflow-x-auto no-scrollbar md:snap-x md:snap-mandatory md:scroll-pl-8 lg:scroll-pl-10'>
				<PageContainer>
					<StaggerList
						staggerDelay={0.055}
						className='flex flex-col items-center gap-12 pt-2 pb-4 md:flex-row md:items-start md:gap-10 lg:gap-[42px] md:pt-10 md:pb-14 md:pr-10 md:w-max'
					>
						{cards.map((card) => {
							const isLeftTilt = card.tiltDirection === 'left'
							const isPreviewOpen = previewSlug === card.slug
							const titleFull = `${card.titleLines[0]} ${card.titleLines[1]}`
							const panelId = `home-program-panel-${card.slug}`

							return (
								<StaggerItem
									key={card.slug}
									className={`min-w-0 shrink-0 md:snap-start w-full max-w-[324px] min-[390px]:max-w-[342px] md:max-w-none md:w-[360px] lg:w-[424px] aspect-[342/362] md:aspect-auto md:h-[420px] lg:h-[449px] ${
										isLeftTilt ? 'md:mt-[31px]' : 'md:mt-0'
									}`}
								>
									<article
										data-preview={isPreviewOpen ? 'open' : 'closed'}
										className='group relative size-full min-w-0'
									>
										<div
											className={`relative size-full rounded-[16px] shadow-[9px_12px_0px_0px_#A0E2FA] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${
												isLeftTilt ? '-rotate-3' : 'rotate-3'
											} ${
												isPreviewOpen
													? 'rotate-0 -translate-y-4'
													: '[@media(hover:hover)_and_(pointer:fine)]:group-hover:rotate-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-6'
											} active:scale-[0.98]`}
										>
											<div className='relative size-full rounded-[16px] overflow-hidden'>
												{card.imageMobile && card.imageMobile !== card.image ? (
													<>
														<Image
															src={card.imageMobile}
															alt={card.imageAlt}
															fill
															sizes='342px'
															className={`md:hidden object-cover pointer-events-none select-none ${card.imagePositionClass ?? 'object-center'}`}
														/>
														<Image
															src={card.image}
															alt={card.imageAlt}
															fill
															sizes='(min-width: 1024px) 424px, 360px'
															className={`hidden md:block object-cover pointer-events-none select-none ${card.imagePositionClass ?? 'object-center'}`}
														/>
													</>
												) : (
													<Image
														src={card.image}
														alt={card.imageAlt}
														fill
														sizes='(min-width: 1024px) 424px, (min-width: 768px) 360px, 342px'
														className={`object-cover pointer-events-none select-none ${card.imagePositionClass ?? 'object-center'}`}
													/>
												)}
												<div
													aria-hidden='true'
													className='pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-black/15 to-black/55'
												/>

												<div
													aria-hidden='true'
													className={`pointer-events-none absolute inset-0 bg-[#131A33] transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
														isPreviewOpen
															? 'opacity-100'
															: 'opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100'
													}`}
												>
													<img
														src='/images/home/program-card-kv.svg'
														alt=''
														width={273}
														height={204}
														className='absolute left-0 top-0 block w-[64.4%] max-w-[273px] h-auto'
													/>
												</div>

												<span
													aria-hidden='true'
													className='pointer-events-none absolute top-6 right-6 md:top-7 md:right-7 w-[32px] h-[32px] md:w-[40px] md:h-[40px]'
												>
													<img
														src='/images/home/program-badge-default.svg'
														alt=''
														width={40}
														height={40}
														className={`absolute inset-0 block size-full transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
															isPreviewOpen
																? 'opacity-0'
																: 'opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-0'
														}`}
													/>
													<img
														src='/images/home/program-badge-hover.svg'
														alt=''
														width={40}
														height={40}
														className={`absolute inset-0 block size-full transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
															isPreviewOpen
																? 'opacity-100'
																: 'opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100'
														}`}
													/>
												</span>

												<div className='pointer-events-none min-w-0 absolute inset-x-5 sm:inset-x-6 md:inset-x-8 bottom-6 md:bottom-8'>
													<h3 className='font-dm-sans font-medium text-[28px] min-[390px]:text-[32px] lg:text-[36px] leading-[1.24] text-[#FCF7F8]'>
														<span className='block'>{card.titleLines[0]}</span>
														{card.titleLines[1] && (
															<span className='block'>{card.titleLines[1]}</span>
														)}
													</h3>

													<div
														id={panelId}
														aria-hidden={!isPreviewOpen}
														className={`grid transition-[grid-template-rows,opacity] duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-opacity ${
															isPreviewOpen
																? 'grid-rows-[1fr] opacity-100'
																: 'grid-rows-[0fr] opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:grid-rows-[1fr] [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100'
														}`}
													>
														<div className='overflow-hidden'>
															<p
																className={`pt-3 md:pt-4 font-dm-sans font-normal text-[16px] lg:text-[18px] leading-[24px] lg:leading-[26px] text-[#FCF7F8] text-pretty transition-transform duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${
																	isPreviewOpen
																		? '[transform:translate3d(0,0,0)]'
																		: '[transform:translate3d(0,10px,0)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:[transform:translate3d(0,0,0)]'
																}`}
															>
																{card.description}
															</p>
														</div>
													</div>
												</div>
											</div>

											<button
												type='button'
												onClick={() => handleToggleCardPreview(card.slug)}
												onKeyDown={(event) => handleCardKeyDown(event, isPreviewOpen)}
												tabIndex={0}
												aria-expanded={isPreviewOpen}
												aria-controls={panelId}
												aria-label={`${titleFull} — ${dict.home.programCardAriaSuffix}`}
												className='absolute inset-0 z-20 size-full rounded-[16px] cursor-pointer bg-transparent focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#131A33] focus-visible:ring-offset-4'
											/>
										</div>
									</article>
								</StaggerItem>
							)
						})}
					</StaggerList>
				</PageContainer>
			</div>

			<EditorialReveal
				delay={0.08}
				className={`${PAGE_CONTAINER_CLASS} mt-8 md:hidden flex justify-center`}
			>
				<YataPillButton
					href={localizePath('/what-we-do', locale)}
					label={dict.home.programsCta}
					variant='plum'
					size='md'
					fullWidthOnMobile
				/>
			</EditorialReveal>
		</section>
	)
}
