'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
	EASE_DRAWER,
	EASE_OUT,
} from '@/components/frontend/motion/editorial-reveal'
import { YataLogo } from '@/components/frontend/ui/yata-logo'

interface HeaderNavItem {
	label: string
	href: string
}

const DESKTOP_NAV_ITEMS: HeaderNavItem[] = [
	{ label: 'Tentang Kami', href: '/about' },
	{ label: 'Upaya Kami', href: '/what-we-do' },
	{ label: 'Kabar & Inspirasi', href: '/news-stories' },
]

const MOBILE_MENU_ITEMS: HeaderNavItem[] = [
	{ label: 'Beranda', href: '/' },
	{ label: 'Tentang Kami', href: '/about' },
	{ label: 'Upaya Kami', href: '/what-we-do' },
	{ label: 'Kabar & Inspirasi', href: '/news-stories' },
	{ label: 'Kontak', href: '/contact' },
]

const MOBILE_ITEM_DELAYS = [0.06, 0.1, 0.135, 0.165, 0.19] as const

interface HeaderContactButtonProps {
	onNavigate?: () => void
}

const HeaderContactButton: React.FC<HeaderContactButtonProps> = ({
	onNavigate,
}) => {
	return (
		<Link
			href='/contact'
			onClick={onNavigate}
			tabIndex={0}
			aria-label='Hubungi Kami'
			className='group relative inline-flex items-center rounded-[22px] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#FCF7F8] active:scale-[0.97] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none'
		>
			<span className='inline-flex items-center justify-center min-h-11 px-[22px] rounded-[22px] bg-[#25639A] [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[#1E5382] transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] text-[#FCF7F8] font-signika text-[18px] font-normal leading-none whitespace-nowrap'>
				Hubungi Kami
			</span>

			<span
				aria-hidden='true'
				className='pointer-events-none absolute left-[calc(100%+4px)] top-1/2 -translate-y-1/2 inline-flex items-center justify-center h-[40px] w-[40px] opacity-0 scale-[0.92] -translate-x-2 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:scale-100 group-focus-visible:translate-x-0 transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-opacity motion-reduce:transform-none'
			>
				<img
					src='/images/header/cta-sparkle-kv.svg'
					alt=''
					width={40}
					height={40}
					className='block shrink-0'
				/>
			</span>
		</Link>
	)
}

interface SparkleMenuTriggerProps {
	buttonRef: React.RefObject<HTMLButtonElement | null>
	isOpen: boolean
	isHomepage: boolean
	useDarkFocusRing: boolean
	onToggle: () => void
}

const SparkleMenuTrigger: React.FC<SparkleMenuTriggerProps> = ({
	buttonRef,
	isOpen,
	isHomepage,
	useDarkFocusRing,
	onToggle,
}) => {
	const collapsedIconSrc = isHomepage
		? '/images/header/mobile-menu-sky.svg'
		: '/images/header/mobile-menu-blue.svg'

	const focusRingClass = useDarkFocusRing
		? 'focus-visible:ring-[#131A33]'
		: 'focus-visible:ring-[#FCF7F8]'

	return (
		<button
			ref={buttonRef}
			type='button'
			onClick={onToggle}
			tabIndex={0}
			aria-label={isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
			aria-expanded={isOpen}
			aria-controls='mobile-navigation-drawer'
			className={`lg:hidden group relative inline-flex items-center justify-center min-h-11 min-w-11 -mr-1 rounded-full cursor-pointer active:scale-[0.95] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none focus:outline-hidden focus-visible:ring-2 ${focusRingClass}`}
		>
			<span
				aria-hidden='true'
				className={`relative block w-[36px] h-[36px] rounded-full overflow-hidden transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105 motion-reduce:transform-none ${
					isOpen ? '-rotate-90' : 'rotate-0'
				}`}
			>
				<img
					src={collapsedIconSrc}
					alt=''
					width={36}
					height={36}
					className={`absolute inset-0 block shrink-0 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
						isOpen ? 'opacity-0' : 'opacity-100'
					}`}
				/>
				<img
					src='/images/header/mobile-menu-close.svg'
					alt=''
					width={36}
					height={36}
					className={`absolute inset-0 block shrink-0 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
						isOpen ? 'opacity-100' : 'opacity-0'
					}`}
				/>
			</span>
		</button>
	)
}

export const SiteHeader: React.FC = () => {
	const pathname = usePathname()
	const shouldReduceMotion = useReducedMotion()
	const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)
	const [isMenuExiting, setIsMenuExiting] = useState<boolean>(false)
	const [hasScrolled, setHasScrolled] = useState<boolean>(false)
	const triggerButtonRef = useRef<HTMLButtonElement | null>(null)
	const drawerRef = useRef<HTMLDivElement | null>(null)
	const isMenuOpenRef = useRef<boolean>(false)

	useEffect(() => {
		isMenuOpenRef.current = isMenuOpen
	}, [isMenuOpen])

	useEffect(() => {
		const handleScroll = () => {
			setHasScrolled(window.scrollY > 18)
		}

		handleScroll()
		window.addEventListener('scroll', handleScroll, { passive: true })
		return () => {
			window.removeEventListener('scroll', handleScroll)
		}
	}, [])

	useEffect(() => {
		if (!isMenuOpenRef.current) return
		setIsMenuExiting(true)
		setIsMenuOpen(false)
	}, [pathname])

	useEffect(() => {
		if (!isMenuOpen) return

		const previousOverflow = document.body.style.overflow
		document.body.style.overflow = 'hidden'

		const backgroundNodes = Array.from(
			document.querySelectorAll<HTMLElement>("main, footer, a[href='#main-content']")
		)
		const previousStates = backgroundNodes.map((node) => ({
			node,
			hadInert: node.hasAttribute('inert'),
			prevAriaHidden: node.getAttribute('aria-hidden'),
		}))

		backgroundNodes.forEach((node) => {
			node.setAttribute('inert', '')
			node.setAttribute('aria-hidden', 'true')
		})

		const focusFrame = window.requestAnimationFrame(() => {
			const firstNavLink = drawerRef.current?.querySelector<HTMLElement>('nav a[href]')
			firstNavLink?.focus()
		})

		const desktopMediaQuery = window.matchMedia('(min-width: 1024px)')

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				event.preventDefault()
				setIsMenuOpen(false)
				setIsMenuExiting(true)
				window.requestAnimationFrame(() => triggerButtonRef.current?.focus())
				return
			}

			if (event.key !== 'Tab') return

			const drawerFocusables = Array.from(
				drawerRef.current?.querySelectorAll<HTMLElement>(
					'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
				) ?? []
			)
			const focusables = [
				...(triggerButtonRef.current ? [triggerButtonRef.current] : []),
				...drawerFocusables,
			]
			if (focusables.length === 0) return

			const first = focusables[0]
			const last = focusables[focusables.length - 1]
			const activeElement = document.activeElement as HTMLElement | null

			if (event.shiftKey) {
				if (!activeElement || activeElement === first || !focusables.includes(activeElement)) {
					event.preventDefault()
					last.focus()
				}
				return
			}

			if (!activeElement || activeElement === last || !focusables.includes(activeElement)) {
				event.preventDefault()
				first.focus()
			}
		}

		const handleBreakpointChange = (event: MediaQueryListEvent) => {
			if (!event.matches) return
			setIsMenuOpen(false)
			setIsMenuExiting(true)
		}

		window.addEventListener('keydown', handleKeyDown)
		desktopMediaQuery.addEventListener('change', handleBreakpointChange)

		return () => {
			window.cancelAnimationFrame(focusFrame)
			document.body.style.overflow = previousOverflow
			previousStates.forEach(({ node, hadInert, prevAriaHidden }) => {
				if (!hadInert) {
					node.removeAttribute('inert')
				}
				if (prevAriaHidden === null) {
					node.removeAttribute('aria-hidden')
				} else {
					node.setAttribute('aria-hidden', prevAriaHidden)
				}
			})
			window.removeEventListener('keydown', handleKeyDown)
			desktopMediaQuery.removeEventListener('change', handleBreakpointChange)
		}
	}, [isMenuOpen])

	const isLinkActive = (href: string): boolean => {
		if (href === '/') {
			return pathname === '/'
		}
		return pathname === href || pathname.startsWith(`${href}/`)
	}

	const isHomepage = pathname === '/'
	const isLightHeroPage =
		pathname === '/about' ||
		pathname === '/contact' ||
		pathname.startsWith('/contact/')

	const isOverlayVisible = isMenuOpen || isMenuExiting
	const useDarkInkHeader = isLightHeroPage && !isOverlayVisible

	const headerSurfaceClass = isMenuOpen
		? 'bg-transparent border-b border-transparent'
		: isMenuExiting
			? 'bg-[#131A33]/92 backdrop-blur-md border-b border-transparent'
			: isLightHeroPage
				? hasScrolled
					? 'bg-[#FCF7F8]/92 backdrop-blur-md border-b border-[#131A33]/10 shadow-sm'
					: 'bg-transparent border-b border-transparent'
				: hasScrolled
					? 'bg-[#131A33]/92 backdrop-blur-md border-b border-white/10 shadow-sm'
					: 'bg-gradient-to-b from-[#131A33]/55 via-[#131A33]/18 to-transparent border-b border-transparent'

	const handleToggleMenu = () => {
		if (isMenuOpen) {
			setIsMenuExiting(true)
			setIsMenuOpen(false)
			return
		}
		setIsMenuExiting(false)
		setIsMenuOpen(true)
	}

	const handleCloseMenu = () => {
		if (!isMenuOpen) return
		setIsMenuExiting(true)
		setIsMenuOpen(false)
	}

	const handleCloseMenuWithFocus = () => {
		if (!isMenuOpen) return
		setIsMenuExiting(true)
		setIsMenuOpen(false)
		window.requestAnimationFrame(() => triggerButtonRef.current?.focus())
	}

	const handleOverlayExitComplete = () => {
		setIsMenuExiting(false)
	}

	return (
		<>
			<header
				className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${headerSurfaceClass}`}
			>
				<div className='max-w-[1432px] mx-auto w-full px-5 sm:px-8 lg:pr-16 xl:px-10 h-[84px] sm:h-[94px] flex items-center justify-between gap-6'>
					<Link
						href='/'
						onClick={isMenuOpen ? handleCloseMenu : undefined}
						tabIndex={isMenuOpen ? -1 : 0}
						aria-hidden={isMenuOpen || undefined}
						aria-label='Beranda Yayasan Aswana Tumbuh Ananda'
						className={`inline-flex items-center shrink-0 rounded-lg focus:outline-hidden focus-visible:ring-2 transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-90 ${
							useDarkInkHeader
								? 'focus-visible:ring-[#131A33]'
								: 'focus-visible:ring-[#FCF7F8]'
						}`}
					>
						<YataLogo variant={useDarkInkHeader ? 'dark' : 'color'} />
					</Link>

					<nav
						aria-label='Navigasi utama'
						className='hidden lg:flex items-center gap-12 xl:gap-[69px]'
					>
						{DESKTOP_NAV_ITEMS.map((item) => {
							const active = isLinkActive(item.href)
							return (
								<Link
									key={item.href}
									href={item.href}
									tabIndex={0}
									aria-current={active ? 'page' : undefined}
									className={`group relative inline-flex items-center min-h-11 font-signika text-[18px] font-normal leading-normal whitespace-nowrap focus:outline-hidden focus-visible:ring-2 rounded transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
										useDarkInkHeader
											? 'text-[#131A33] focus-visible:ring-[#131A33]'
											: 'text-[#FCF7F8] focus-visible:ring-[#FCF7F8]'
									}`}
								>
									<span>{item.label}</span>
									<span
										aria-hidden='true'
										className={`absolute left-0 right-0 -bottom-0.5 h-[2px] origin-left rounded-full transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-opacity ${
											useDarkInkHeader ? 'bg-[#131A33]' : 'bg-[#FCF7F8]'
										} ${
											active
												? 'scale-x-100 opacity-100'
												: 'scale-x-0 opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-x-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 group-focus-visible:scale-x-100 group-focus-visible:opacity-100'
										}`}
									/>
								</Link>
							)
						})}
					</nav>

					<div className='flex items-center gap-3'>
						<div className='hidden lg:flex items-center xl:mr-6'>
							<HeaderContactButton />
						</div>

						<SparkleMenuTrigger
							buttonRef={triggerButtonRef}
							isOpen={isMenuOpen}
							isHomepage={isHomepage}
							useDarkFocusRing={useDarkInkHeader}
							onToggle={handleToggleMenu}
						/>
					</div>
				</div>
			</header>

			<AnimatePresence onExitComplete={handleOverlayExitComplete}>
				{isMenuOpen && (
					<motion.div
						ref={drawerRef}
						key='mobile-navigation-overlay'
						id='mobile-navigation-drawer'
						data-lenis-prevent
						role='dialog'
						aria-modal='true'
						aria-label='Menu navigasi'
						initial={
							shouldReduceMotion
								? { opacity: 0 }
								: { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.92 }
						}
						animate={
							shouldReduceMotion
								? {
										opacity: 1,
										transition: { duration: 0.16, ease: EASE_OUT },
									}
								: {
										clipPath: 'inset(0% 0% 0% 0%)',
										opacity: 1,
										transition: {
											clipPath: { duration: 0.38, ease: EASE_DRAWER },
											opacity: { duration: 0.2, ease: EASE_OUT },
										},
									}
						}
						exit={
							shouldReduceMotion
								? {
										opacity: 0,
										transition: { duration: 0.14, ease: EASE_OUT },
									}
								: {
										clipPath: 'inset(0% 0% 100% 0%)',
										opacity: 0.88,
										transition: {
											clipPath: { duration: 0.28, ease: EASE_DRAWER },
											opacity: { duration: 0.2, ease: EASE_OUT },
										},
									}
						}
						className='fixed inset-0 z-40 lg:hidden h-dvh bg-[#131A33] text-[#FCF7F8] flex flex-col justify-between px-5 pt-[92px] pb-7 overflow-y-auto'
					>
						<div className='flex items-center justify-end h-4 shrink-0'>
							<button
								type='button'
								onClick={handleCloseMenuWithFocus}
								className='sr-only focus:not-sr-only focus:min-h-11 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#FCF7F8] focus:text-[#131A33] focus:font-signika focus:text-sm focus:font-medium'
							>
								Keluar dari menu navigasi
							</button>
						</div>

						<nav
							aria-label='Navigasi mobile'
							className='my-auto flex flex-col items-center gap-6 sm:gap-8 py-4'
						>
							{MOBILE_MENU_ITEMS.map((item, index) => {
								const active = isLinkActive(item.href)
								return (
									<motion.div
										key={item.href}
										initial={{
											opacity: 0,
											y: shouldReduceMotion ? 0 : 12,
										}}
										animate={{
											opacity: 1,
											y: 0,
											transition: {
												duration: shouldReduceMotion ? 0.14 : 0.26,
												delay: shouldReduceMotion
													? 0
													: MOBILE_ITEM_DELAYS[index],
												ease: EASE_OUT,
											},
										}}
										exit={{
											opacity: 0,
											y: shouldReduceMotion ? 0 : -8,
											transition: { duration: 0.16, ease: EASE_OUT },
										}}
									>
										<Link
											href={item.href}
											onClick={handleCloseMenu}
											tabIndex={0}
											aria-current={active ? 'page' : undefined}
											className={`min-h-11 px-4 inline-flex items-center justify-center font-signika font-light text-[clamp(2rem,9.5vw,2.5rem)] leading-[1.15] text-center rounded-lg focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#A0E2FA] active:scale-[0.97] transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${
												active
													? 'text-[#A0E2FA]'
													: 'text-[#FCF7F8] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#A0E2FA]'
											}`}
										>
											{item.label}
										</Link>
									</motion.div>
								)
							})}
						</nav>

						<motion.div
							initial={{
								opacity: 0,
								y: shouldReduceMotion ? 0 : 8,
							}}
							animate={{
								opacity: 1,
								y: 0,
								transition: {
									duration: shouldReduceMotion ? 0.14 : 0.24,
									delay: shouldReduceMotion ? 0 : 0.16,
									ease: EASE_OUT,
								},
							}}
							exit={{
								opacity: 0,
								y: shouldReduceMotion ? 0 : -6,
								transition: { duration: 0.14, ease: EASE_OUT },
							}}
							className='flex items-center justify-between gap-4 pt-4 shrink-0'
						>
							<p className='font-dm-sans text-[12px] font-normal leading-normal text-[#FCF7F8]'>
								Copyright 2026
							</p>
							<p className='font-signika text-[18px] font-normal leading-[24px] tracking-wide text-[#A0E2FA]'>
								<span className='sr-only'>Bahasa Indonesia aktif</span>
								<span aria-hidden='true'>IN</span>
								<span aria-hidden='true' className='mx-2 text-[#A0E2FA]/60'>
									/
								</span>
								<span aria-hidden='true' className='text-[#A0E2FA]/60'>
									EN
								</span>
							</p>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	)
}
