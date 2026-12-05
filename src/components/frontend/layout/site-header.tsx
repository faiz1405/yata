'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
	DEFAULT_LOCALE,
	localizePath,
	stripLocalePrefix,
	type Locale,
} from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import {
	EASE_DRAWER,
	EASE_OUT,
} from '@/components/frontend/motion/editorial-reveal'
import { LanguageSwitcher } from '@/components/frontend/ui/language-switcher'
import { PageContainer } from '@/components/frontend/ui/page-container'
import { SlideUpButtonLabel } from '@/components/frontend/ui/slide-up-button-label'
import { YataLogo } from '@/components/frontend/ui/yata-logo'

interface HeaderNavItem {
	label: string
	href: string
}

const MOBILE_ITEM_DELAYS = [0.06, 0.1, 0.135, 0.165, 0.19] as const

interface HeaderContactButtonProps {
	href: string
	label: string
	useDarkFocusRing?: boolean
	onNavigate?: () => void
}

const HeaderContactButton: React.FC<HeaderContactButtonProps> = ({
	href,
	label,
	useDarkFocusRing = false,
	onNavigate,
}) => {
	const focusRingClass = useDarkFocusRing
		? 'focus-visible:ring-[#131A33]'
		: 'focus-visible:ring-[#FCF7F8]'

	return (
		<Link
			href={href}
			onClick={onNavigate}
			data-header-cta=''
			tabIndex={0}
			aria-label={label}
			className={`group relative inline-flex items-center min-h-11 rounded-[20px] focus:outline-hidden focus-visible:ring-2 active:scale-[0.97] transition-[scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100 ${focusRingClass}`}
		>
			<span className='inline-flex items-center justify-center h-[40px] min-w-[154px] px-6 rounded-[20px] bg-[#5398D3] [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[#3B82BE] group-focus-visible:bg-[#3B82BE] transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] text-[#FCF7F8] font-signika text-[18px] font-normal leading-none whitespace-nowrap'>
				<SlideUpButtonLabel label={label} />
			</span>

			<span
				aria-hidden='true'
				className='pointer-events-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:pointer-events-auto group-focus-visible:pointer-events-auto absolute left-full top-1/2 -translate-y-1/2 pl-[4px] inline-flex items-center justify-center h-[40px] w-[44px] opacity-0 scale-[0.92] -translate-x-2 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:scale-100 group-focus-visible:translate-x-0 transition-[translate,scale,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-opacity motion-reduce:scale-100 motion-reduce:translate-x-0'
			>
				<img
					src='/images/header/cta-sparkle-kv.svg'
					alt=''
					width={40}
					height={40}
					className='block size-[40px] shrink-0'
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
	openAriaLabel: string
	closeAriaLabel: string
	onToggle: () => void
}

const SparkleMenuTrigger: React.FC<SparkleMenuTriggerProps> = ({
	buttonRef,
	isOpen,
	isHomepage,
	useDarkFocusRing,
	openAriaLabel,
	closeAriaLabel,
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
			aria-label={isOpen ? closeAriaLabel : openAriaLabel}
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

export interface SiteHeaderProps {
	locale?: Locale
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({ locale = DEFAULT_LOCALE }) => {
	const pathname = usePathname()
	const basePathname = stripLocalePrefix(pathname)
	const dict = getDictionary(locale)
	const shouldReduceMotion = useReducedMotion()
	const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)
	const [isMenuExiting, setIsMenuExiting] = useState<boolean>(false)
	const [hasScrolled, setHasScrolled] = useState<boolean>(false)
	const triggerButtonRef = useRef<HTMLButtonElement | null>(null)
	const drawerRef = useRef<HTMLDivElement | null>(null)
	const isMenuOpenRef = useRef<boolean>(false)

	const desktopNavItems: HeaderNavItem[] = [
		{ label: dict.nav.about, href: '/about' },
		{ label: dict.nav.whatWeDo, href: '/what-we-do' },
		{ label: dict.nav.newsStories, href: '/news-stories' },
	]

	const mobileMenuItems: HeaderNavItem[] = [
		{ label: dict.nav.home, href: '/' },
		{ label: dict.nav.about, href: '/about' },
		{ label: dict.nav.whatWeDo, href: '/what-we-do' },
		{ label: dict.nav.newsStories, href: '/news-stories' },
		{ label: dict.nav.contact, href: '/contact' },
	]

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
			return basePathname === '/'
		}
		return basePathname === href || basePathname.startsWith(`${href}/`)
	}

	const isHomepage = basePathname === '/'
	const isLightHeroPage =
		basePathname === '/about' ||
		basePathname === '/contact' ||
		basePathname.startsWith('/contact/')

	const isOverlayVisible = isMenuOpen || isMenuExiting
	const useDarkInkHeader = isLightHeroPage && !isOverlayVisible

	const headerSurfaceClass = isMenuOpen
		? 'bg-transparent shadow-none'
		: isMenuExiting
			? 'bg-[#131A33]/92 backdrop-blur-md shadow-none'
			: isLightHeroPage
				? hasScrolled
					? 'bg-[#FCF7F8]/92 backdrop-blur-md shadow-[inset_0_-1px_0_0_rgba(19,26,51,0.1),0_1px_2px_0_rgba(0,0,0,0.05)]'
					: 'bg-transparent shadow-none'
				: hasScrolled
					? 'bg-[#131A33]/92 backdrop-blur-md shadow-[inset_0_-1px_0_0_rgba(255,255,255,0.1),0_1px_2px_0_rgba(0,0,0,0.05)]'
					: 'bg-gradient-to-b from-[#131A33]/55 via-[#131A33]/18 to-transparent shadow-none'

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
				className={`fixed top-0 inset-x-0 z-50 border-0 transition-[background-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${headerSurfaceClass}`}
			>
				<PageContainer className='h-[84px] sm:h-[94px] lg:h-auto lg:py-[18px] flex items-center justify-between gap-4 lg:gap-6'>
					<Link
						href={localizePath('/', locale)}
						onClick={isMenuOpen ? handleCloseMenu : undefined}
						tabIndex={isMenuOpen ? -1 : 0}
						aria-hidden={isMenuOpen || undefined}
						aria-label={dict.common.homeAriaLabel}
						className={`inline-flex items-center shrink-0 rounded-lg focus:outline-hidden focus-visible:ring-2 transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-90 ${
							useDarkInkHeader
								? 'focus-visible:ring-[#131A33]'
								: 'focus-visible:ring-[#FCF7F8]'
						}`}
					>
						<YataLogo variant={useDarkInkHeader ? 'dark' : 'color'} />
					</Link>

					<nav
						aria-label={dict.nav.primaryNavAriaLabel}
						className='hidden lg:flex items-center gap-8 xl:gap-[56px]'
					>
						{desktopNavItems.map((item) => {
							const active = isLinkActive(item.href)
							return (
								<Link
									key={item.href}
									href={localizePath(item.href, locale)}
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
										className={`absolute left-0 right-0 -bottom-0.5 h-[2px] origin-left rounded-full transition-transform duration-[240ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:duration-[1ms] ${
											useDarkInkHeader ? 'bg-[#131A33]' : 'bg-[#FCF7F8]'
										} ${
											active
												? '[transform:scaleX(1)]'
												: '[transform:scaleX(0)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:[transform:scaleX(1)] group-focus-visible:[transform:scaleX(1)]'
										}`}
									/>
								</Link>
							)
						})}
					</nav>

					<div className='flex items-center gap-3'>
						<div className='hidden lg:flex items-center gap-3 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:has-[[data-header-cta]:hover]:[transform:translate3d(-44px,0,0)] has-[[data-header-cta]:focus-visible]:[transform:translate3d(-44px,0,0)]'>
							<LanguageSwitcher
								locale={locale}
								variant={useDarkInkHeader ? 'desktop-light' : 'desktop-dark'}
							/>
							<HeaderContactButton
								href={localizePath('/contact', locale)}
								label={dict.nav.contactButton}
								useDarkFocusRing={useDarkInkHeader}
							/>
						</div>

						<SparkleMenuTrigger
							buttonRef={triggerButtonRef}
							isOpen={isMenuOpen}
							isHomepage={isHomepage}
							useDarkFocusRing={useDarkInkHeader}
							openAriaLabel={dict.nav.openMenuAriaLabel}
							closeAriaLabel={dict.nav.closeMenuAriaLabel}
							onToggle={handleToggleMenu}
						/>
					</div>
				</PageContainer>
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
						aria-label={dict.nav.mobileDrawerAriaLabel}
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
								{dict.nav.exitMenuLabel}
							</button>
						</div>

						<nav
							aria-label={dict.nav.mobileDrawerAriaLabel}
							className='my-auto flex flex-col items-center gap-6 sm:gap-8 py-4'
						>
							{mobileMenuItems.map((item, index) => {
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
											href={localizePath(item.href, locale)}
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
								{dict.common.copyright}
							</p>
							<LanguageSwitcher
								locale={locale}
								variant='drawer'
								onNavigate={handleCloseMenu}
							/>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	)
}
