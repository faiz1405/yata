'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useConfig, useNav } from '@payloadcms/ui'
import { formatAdminURL } from 'payload/shared'
import { AdminIcon } from './AdminIcon'
import { AdminLivePreviewResizer } from './AdminLivePreviewResizer'
import styles from './yata-admin.module.css'

interface NavItemConfig {
	title: string
	href: string
	icon: React.ReactNode
}

interface NavGroupConfig {
	groupTitle?: string
	items: NavItemConfig[]
}

const NAV_GROUPS: NavGroupConfig[] = [
	{
		groupTitle: 'Ruang Kerja',
		items: [
			{
				title: 'Dasbor Utama',
				href: '/admin',
				icon: (
					<svg
						className={styles.navIcon}
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth={1.9}
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'
					>
						<path d='M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V9.5z' />
					</svg>
				),
			},
		],
	},
	{
		groupTitle: 'Halaman Utama',
		items: [
			{
				title: 'Beranda',
				href: '/admin/globals/home-page',
				icon: (
					<svg
						className={styles.navIcon}
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth={1.9}
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'
					>
						<rect x='3' y='3' width='18' height='18' rx='2.5' />
						<path d='M3 9h18' />
						<path d='M9 21V9' />
					</svg>
				),
			},
		],
	},
	{
		groupTitle: 'Konten Website',
		items: [
			{
				title: 'Kabar & Inspirasi',
				href: '/admin/collections/stories',
				icon: (
					<svg
						className={styles.navIcon}
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth={1.9}
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'
					>
						<path d='M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2' />
						<path d='M10 6h8' />
						<path d='M10 10h8' />
						<path d='M10 14h4' />
					</svg>
				),
			},
			{
				title: 'Program Kami',
				href: '/admin/collections/programs',
				icon: (
					<svg
						className={styles.navIcon}
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth={1.9}
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'
					>
						<rect x='3' y='3' width='7' height='7' rx='1.5' />
						<rect x='14' y='3' width='7' height='7' rx='1.5' />
						<rect x='3' y='14' width='7' height='7' rx='1.5' />
						<rect x='14' y='14' width='7' height='7' rx='1.5' />
					</svg>
				),
			},
			{
				title: 'Pengurus YATA',
				href: '/admin/collections/team-members',
				icon: (
					<svg
						className={styles.navIcon}
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth={1.9}
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'
					>
						<path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' />
						<circle cx='9' cy='7' r='4' />
						<path d='M22 21v-2a4 4 0 0 0-3-3.87' />
						<path d='M16 3.13a4 4 0 0 1 0 7.75' />
					</svg>
				),
			},
			{
				title: 'Galeri Media',
				href: '/admin/collections/media',
				icon: (
					<svg
						className={styles.navIcon}
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth={1.9}
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'
					>
						<rect x='3' y='3' width='18' height='18' rx='2' />
						<circle cx='9' cy='9' r='2' />
						<path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21' />
					</svg>
				),
			},
		],
	},
	{
		groupTitle: 'Kotak Masuk & Sistem',
		items: [
			{
				title: 'Pesan Kontak',
				href: '/admin/collections/contact-submissions',
				icon: (
					<svg
						className={styles.navIcon}
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth={1.9}
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'
					>
						<path d='M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z' />
						<polyline points='22,6 12,13 2,6' />
					</svg>
				),
			},
			{
				title: 'Pengaturan Situs',
				href: '/admin/globals/site-settings',
				icon: (
					<svg
						className={styles.navIcon}
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth={1.9}
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'
					>
						<circle cx='12' cy='12' r='3' />
						<path d='M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.4 1.13H21a2 2 0 0 1 0 4h-.09c-.63.11-1.14.53-1.51 1Z' />
					</svg>
				),
			},
			{
				title: 'Akun Admin',
				href: '/admin/collections/users',
				icon: (
					<svg
						className={styles.navIcon}
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth={1.9}
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'
					>
						<path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' />
					</svg>
				),
			},
		],
	},
]

export const AdminNav: React.FC = () => {
	const pathname = usePathname()
	const { config } = useConfig()
	const { hydrated, navOpen, setNavOpen, navRef, shouldAnimate } = useNav()
	const navOpenRef = useRef(navOpen)
	const wasOpenBeforePreviewRef = useRef(false)
	const isLivePreviewActiveRef = useRef(false)

	useEffect(() => {
		navOpenRef.current = navOpen
	}, [navOpen])

	useEffect(() => {
		const syncLivePreviewSidebar = () => {
			const isActive = Boolean(
				document.querySelector('.live-preview-window--is-live-previewing')
			)
			if (isActive === isLivePreviewActiveRef.current) {
				return
			}

			isLivePreviewActiveRef.current = isActive

			if (isActive) {
				const isDomOpen = Boolean(document.querySelector('aside.nav--nav-open'))
				wasOpenBeforePreviewRef.current = navOpenRef.current || isDomOpen
				setNavOpen(false)
			} else if (wasOpenBeforePreviewRef.current) {
				wasOpenBeforePreviewRef.current = false
				setNavOpen(true)
			}
		}

		syncLivePreviewSidebar()

		const observer = new MutationObserver(syncLivePreviewSidebar)
		observer.observe(document.body, {
			subtree: true,
			childList: true,
			attributes: true,
			attributeFilter: ['class'],
		})

		return () => {
			observer.disconnect()
		}
	}, [setNavOpen])

	const logoutHref = formatAdminURL({
		adminRoute: config.routes.admin,
		path: config.admin.routes.logout,
	})

	const asideClasses = [
		'nav',
		navOpen && 'nav--nav-open',
		shouldAnimate && 'nav--nav-animate',
		hydrated && 'nav--nav-hydrated',
	]
		.filter(Boolean)
		.join(' ')

	const isItemActive = (href: string): boolean => {
		if (href === '/admin') {
			return pathname === '/admin'
		}
		return pathname.startsWith(href)
	}

	return (
		<>
			<aside
				className={asideClasses}
				inert={!navOpen ? true : undefined}
				aria-hidden={!navOpen || undefined}
				aria-label='Panel Navigasi YATA CMS'
			>
				<div className='nav__scroll' ref={navRef}>
					<div className={styles.sidebarInner}>
						<Link href='/admin' className={styles.sidebarBrandCard}>
							<AdminIcon />
							<div className={styles.logoTextWrap}>
								<span className={styles.logoTitle}>YATA CMS</span>
								<span className={styles.logoSubtitle}>Ruang Kerja Konten</span>
							</div>
						</Link>

						<nav
							className={styles.navScroll}
							aria-label='Navigasi koleksi dan pengaturan YATA'
						>
							{NAV_GROUPS.map((group, groupIndex) => (
								<div
									key={group.groupTitle || `group-${groupIndex}`}
									className={styles.navGroup}
								>
									{group.groupTitle && (
										<span className={styles.navGroupTitle}>{group.groupTitle}</span>
									)}

									<ul className={styles.navList}>
										{group.items.map((item) => {
											const active = isItemActive(item.href)
											return (
												<li key={item.href}>
													<Link
														href={item.href}
														tabIndex={0}
														aria-current={active ? 'page' : undefined}
														className={`${styles.navLink} ${
															active ? styles.navLinkActive : ''
														}`}
													>
														{item.icon}
														<span>{item.title}</span>
													</Link>
												</li>
											)
										})}
									</ul>
								</div>
							))}
						</nav>

						<div className={styles.sidebarFooter}>
							<Link
								href='/'
								target='_blank'
								rel='noopener noreferrer'
								className={styles.sidebarSiteLink}
							>
								<span>Buka Website Publik</span>
								<span aria-hidden='true'>↗</span>
							</Link>

							<Link
								href={logoutHref}
								prefetch={false}
								aria-label='Keluar Akun dari Sidebar'
								className={styles.sidebarLogoutLink}
							>
								<span>Keluar Akun</span>
								<svg
									width={15}
									height={15}
									viewBox='0 0 24 24'
									fill='none'
									stroke='currentColor'
									strokeWidth={2}
									strokeLinecap='round'
									strokeLinejoin='round'
									aria-hidden='true'
								>
									<path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' />
									<polyline points='16 17 21 12 16 7' />
									<line x1='21' y1='12' x2='9' y2='12' />
								</svg>
							</Link>
						</div>
					</div>
				</div>
			</aside>
			<AdminLivePreviewResizer />
		</>
	)
}

export default AdminNav
