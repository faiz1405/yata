'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import {
	EditorialReveal,
	StaggerItem,
	StaggerList,
} from '@/components/frontend/motion/editorial-reveal'
import { YataPillButton } from '@/components/frontend/ui/yata-pill-button'

export interface HomeProgramCardItem {
	slug: string
	titleLines: [string, string]
	description: string
	image: string
	imageAlt: string
	tiltDirection: 'left' | 'right'
	imagePositionClass?: string
}

const HOME_PROGRAM_CARDS: HomeProgramCardItem[] = [
	{
		slug: 'parent-family-education',
		titleLines: ['Parent &', 'Family Education'],
		description: 'Seminar, workshop, discussion group, dan edukasi untuk orang tua.',
		image: '/images/home/program-1.png',
		imageAlt: 'Orang tua mendampingi anak belajar permainan edukatif di rumah',
		tiltDirection: 'left',
	},
	{
		slug: 'community-awareness',
		titleLines: ['Community', 'Awareness'],
		description:
			'Kegiatan untuk meningkatkan pemahaman masyarakat mengenai anak berkebutuhan khusus.',
		image: '/images/home/program-2.png',
		imageAlt: 'Ibu dan anak-anak berdiskusi hangat bersama di ruang keluarga',
		tiltDirection: 'right',
	},
	{
		slug: 'professional-teacher-program',
		titleLines: ['Professional &', 'Teacher Education'],
		description:
			'Program untuk guru, caregiver, sekolah, dan profesional yang bekerja bersama anak.',
		image: '/images/home/program-3.png',
		imageAlt: 'Pendidik dan profesional berdiskusi dalam sesi pelatihan guru inklusif',
		tiltDirection: 'left',
	},
	{
		slug: 'family-support-program',
		titleLines: ['Family', 'Support Program'],
		description:
			'Dukungan bagi keluarga yang sedang menghadapi tantangan dalam perjalanan tumbuh kembang anak.',
		image: '/images/home/program-4.png',
		imageAlt: 'Orang tua mengangkat anak dengan penuh keceriaan di taman terbuka',
		tiltDirection: 'right',
		imagePositionClass: 'object-[50%_20%]',
	},
	{
		slug: 'children-youth-programs',
		titleLines: ['Children &', 'Youth Programs'],
		description:
			'Program yang berfokus pada keterampilan, partisipasi sosial, komunikasi, dan kemandirian anak sesuai kebutuhan masing-masing.',
		image: '/images/home/program-5.png',
		imageAlt: 'Dua anak bermain balok kayu bersama dalam program keterampilan sosial',
		tiltDirection: 'left',
	},
]

export const HomeProgramSection: React.FC = () => {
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
			<div className='max-w-[1432px] mx-auto w-full px-5 sm:px-8 xl:px-10'>
				<div className='flex flex-col md:flex-row md:items-center justify-between gap-6'>
					<EditorialReveal>
						<h2
							id='home-programs-heading'
							className='font-signika font-light text-[46px] min-[390px]:text-[52px] sm:text-[64px] xl:text-[80px] leading-[1.05] text-center md:text-left text-[#131A33]'
						>
							Program Kami
						</h2>
					</EditorialReveal>

					<EditorialReveal delay={0.06} className='hidden md:flex items-center'>
						<YataPillButton
							href='/what-we-do'
							label='Pelajari Lebih Lanjut'
							variant='plum'
							pillClassName='min-w-[220px] sm:min-w-[303px]'
						/>
					</EditorialReveal>
				</div>
			</div>

			<div className='mt-10 sm:mt-8 md:overflow-x-auto no-scrollbar md:snap-x md:snap-mandatory md:scroll-pl-8 xl:scroll-pl-10'>
				<div className='max-w-[1432px] mx-auto px-6 md:px-8 xl:px-10'>
					<StaggerList
						staggerDelay={0.055}
						className='flex flex-col items-center gap-12 pt-2 pb-4 md:flex-row md:items-start md:gap-10 lg:gap-[42px] md:pt-10 md:pb-14 md:pr-10 md:w-max'
					>
						{HOME_PROGRAM_CARDS.map((card) => {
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
												<Image
													src={card.image}
													alt={card.imageAlt}
													fill
													sizes='(min-width: 1024px) 424px, (min-width: 768px) 360px, 342px'
													className={`object-cover pointer-events-none select-none ${card.imagePositionClass ?? 'object-center'}`}
												/>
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

												<div
													aria-hidden={isPreviewOpen || undefined}
													className={`pointer-events-none min-w-0 absolute inset-x-5 sm:inset-x-6 md:inset-x-8 bottom-6 md:bottom-8 transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${
														isPreviewOpen
															? 'opacity-0 -translate-y-2'
															: 'opacity-100 translate-y-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-2'
													}`}
												>
													<h3 className='font-dm-sans font-medium text-[28px] min-[390px]:text-[32px] lg:text-[36px] leading-[1.24] text-[#FCF7F8]'>
														<span className='block'>{card.titleLines[0]}</span>
														<span className='block'>{card.titleLines[1]}</span>
													</h3>
												</div>

												<div
													id={panelId}
													aria-hidden={!isPreviewOpen}
													className={`pointer-events-none min-w-0 absolute inset-x-5 sm:inset-x-6 md:inset-x-8 bottom-6 md:bottom-10 flex flex-col gap-3 md:gap-4 transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${
														isPreviewOpen
															? 'opacity-100 translate-y-0'
															: 'opacity-0 translate-y-2 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-0'
													}`}
												>
													<p className='font-dm-sans font-medium text-[28px] min-[390px]:text-[32px] lg:text-[36px] leading-[1.24] text-[#FCF7F8]'>
														<span className='block'>{card.titleLines[0]}</span>
														<span className='block'>{card.titleLines[1]}</span>
													</p>
													<p className='font-dm-sans font-normal text-[16px] lg:text-[18px] leading-[24px] lg:leading-[26px] text-[#FCF7F8] text-pretty'>
														{card.description}
													</p>
												</div>
											</div>

											<button
												type='button'
												onClick={() => handleToggleCardPreview(card.slug)}
												onKeyDown={(event) => handleCardKeyDown(event, isPreviewOpen)}
												tabIndex={0}
												aria-expanded={isPreviewOpen}
												aria-controls={panelId}
												aria-label={`${titleFull} — lihat rincian program`}
												className='absolute inset-0 z-20 size-full rounded-[16px] cursor-pointer bg-transparent focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#131A33] focus-visible:ring-offset-4'
											/>
										</div>
									</article>
								</StaggerItem>
							)
						})}
					</StaggerList>
				</div>
			</div>

			<EditorialReveal
				delay={0.08}
				className='max-w-[1432px] mx-auto w-full px-5 mt-8 md:hidden flex justify-center'
			>
				<YataPillButton
					href='/what-we-do'
					label='Pelajari Lebih Lanjut'
					variant='plum'
					size='md'
					fullWidthOnMobile
				/>
			</EditorialReveal>
		</section>
	)
}
