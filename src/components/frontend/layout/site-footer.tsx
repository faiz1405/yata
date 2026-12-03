'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { YataLogo } from '@/components/frontend/ui/yata-logo'
import { YataPillButton } from '@/components/frontend/ui/yata-pill-button'

interface FooterNavItem {
	label: string
	href: string
}

const FOOTER_COLUMN_LEFT: FooterNavItem[] = [
	{ label: 'Beranda', href: '/' },
	{ label: 'Tentang Kami', href: '/about' },
	{ label: 'Upaya Kami', href: '/what-we-do' },
]

const FOOTER_COLUMN_RIGHT: FooterNavItem[] = [
	{ label: 'Kabar & Inspirasi', href: '/news-stories' },
	{ label: 'Hubungi Kami', href: '/contact' },
]

export const SiteFooter: React.FC = () => {
	const pathname = usePathname()

	const isLinkActive = (href: string): boolean => {
		if (href === '/') {
			return pathname === '/'
		}
		return pathname === href || pathname.startsWith(`${href}/`)
	}

	return (
		<footer className='relative overflow-hidden bg-[#131A33] text-[#FEFFFE]'>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 overflow-hidden'
			>
				<div className='sm:hidden absolute left-[-190px] top-[56px] w-[740px] aspect-[1312/581] rotate-[-155.11deg]'>
					<img
						src='/images/footer/footer-ribbon.svg'
						alt=''
						className='block size-full max-w-none'
					/>
				</div>

				<div
					className='hidden sm:flex absolute inset-[-107.28%_-7.82%_-54.54%_12.96%] items-center justify-center'
					style={{ containerType: 'size' }}
				>
					<div className='flex-none h-[hypot(17.0387cqw,-48.8273cqh)] rotate-[-155.11deg] w-[hypot(-82.9613cqw,-51.1727cqh)]'>
						<div className='relative size-full'>
							<img
								src='/images/footer/footer-ribbon.svg'
								alt=''
								className='absolute inset-0 block max-w-none size-full'
							/>
						</div>
					</div>
				</div>
			</div>

			<div className='relative z-10 max-w-[1432px] mx-auto w-full px-5 sm:px-8 xl:px-10 pt-[60px] sm:pt-[72px] pb-9 sm:pb-7 min-h-[615px] lg:min-h-[412px] flex flex-col justify-between gap-12 lg:gap-14'>
				<div className='grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start'>
					<div className='lg:col-span-8'>
						<h2 className='font-signika font-light text-[42px] min-[390px]:text-[48px] sm:text-5xl lg:text-[64px] xl:text-[72px] leading-[1.08] tracking-[-0.01em] text-[#A0E2FA] sm:text-[#7FD7F7]'>
							<span className='block'>Mari Peduli,</span>
							<span className='block'>Mari Mendukung</span>
						</h2>
					</div>

					<div className='lg:col-span-4 flex flex-col gap-12'>
						<nav
							aria-label='Navigasi footer'
							className='order-2 lg:order-1 grid grid-cols-2 gap-x-8 sm:gap-x-12 items-start'
						>
							<ul className='flex flex-col gap-1 sm:gap-2'>
								{FOOTER_COLUMN_LEFT.map((item) => {
									const active = isLinkActive(item.href)
									return (
										<li key={item.href}>
											<Link
												href={item.href}
												tabIndex={0}
												aria-current={active ? 'page' : undefined}
												className={`inline-flex items-center min-h-11 font-dm-sans text-[18px] font-normal leading-normal transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#A0E2FA] rounded ${
													active
														? 'text-[#A0E2FA]'
														: 'text-[#FEFFFE] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#A0E2FA]'
												}`}
											>
												{item.label}
											</Link>
										</li>
									)
								})}
							</ul>

							<ul className='flex flex-col gap-1 sm:gap-2'>
								{FOOTER_COLUMN_RIGHT.map((item) => {
									const active = isLinkActive(item.href)
									return (
										<li key={item.href}>
											<Link
												href={item.href}
												tabIndex={0}
												aria-current={active ? 'page' : undefined}
												className={`inline-flex items-center min-h-11 font-dm-sans text-[18px] font-normal leading-normal transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#A0E2FA] rounded ${
													active
														? 'text-[#A0E2FA]'
														: 'text-[#FEFFFE] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#A0E2FA]'
												}`}
											>
												{item.label}
											</Link>
										</li>
									)
								})}
							</ul>
						</nav>

						<YataPillButton
							href='/contact?type=sponsor'
							label='Dukung Kami'
							variant='plum'
							size='sm'
							className='order-1 lg:order-2 self-start'
						/>
					</div>
				</div>

				<div className='flex flex-row items-center sm:items-end justify-between gap-4 pt-2'>
					<Link
						href='/'
						tabIndex={0}
						aria-label='Beranda Yayasan Aswana Tumbuh Ananda'
						className='inline-flex items-center min-h-11 shrink-0 rounded-lg focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#A0E2FA] transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-90'
					>
						<YataLogo variant='white' />
					</Link>

					<p className='font-dm-sans text-[12px] font-normal leading-normal text-[#FEFFFE] text-right'>
						Copyright 2026
					</p>
				</div>
			</div>
		</footer>
	)
}
