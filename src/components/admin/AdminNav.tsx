'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export interface NavItemConfig {
	title: string
	href: string
	icon: React.ReactNode
	isActive?: boolean
}

export interface NavGroupConfig {
	groupTitle?: string
	items: NavItemConfig[]
}

export const AdminNav: React.FC = () => {
	const pathname = usePathname()

	const isItemActive = (href: string): boolean => {
		if (href === '/admin') {
			return pathname === '/admin'
		}
		return pathname.startsWith(href)
	}

	const navGroups: NavGroupConfig[] = [
		{
			items: [
				{
					title: 'Beranda',
					href: '/admin',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<path d='M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V9.5z' />
						</svg>
					),
				},
			],
		},
		{
			groupTitle: 'Pesanan',
			items: [
				{
					title: 'Pesanan',
					href: '/admin/collections/orders',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<path d='M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2' />
							<rect x='9' y='3' width='6' height='4' rx='1' />
							<path d='M9 12h6M9 16h6' />
						</svg>
					),
				},
				{
					title: 'Keranjang',
					href: '/admin/collections/carts',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<circle cx='9' cy='20' r='1' />
							<circle cx='18' cy='20' r='1' />
							<path d='M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6' />
						</svg>
					),
				},
				{
					title: 'Transaksi',
					href: '/admin/collections/transactions',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<rect x='2' y='5' width='20' height='14' rx='2' />
							<line x1='2' y1='10' x2='22' y2='10' />
						</svg>
					),
				},
			],
		},
		{
			groupTitle: 'Produk',
			items: [
				{
					title: 'Produk',
					href: '/admin/collections/products',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<path d='M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z' />
							<line x1='7' y1='7' x2='7.01' y2='7' />
						</svg>
					),
				},
				{
					title: 'Tipe varian',
					href: '/admin/collections/variant-types',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<line x1='4' y1='21' x2='4' y2='14' />
							<line x1='4' y1='10' x2='4' y2='3' />
							<line x1='12' y1='21' x2='12' y2='12' />
							<line x1='12' y1='8' x2='12' y2='3' />
							<line x1='20' y1='21' x2='20' y2='16' />
							<line x1='20' y1='12' x2='20' y2='3' />
							<line x1='1' y1='14' x2='7' y2='14' />
							<line x1='9' y1='8' x2='15' y2='8' />
							<line x1='17' y1='16' x2='23' y2='16' />
						</svg>
					),
				},
				{
					title: 'Opsi varian',
					href: '/admin/collections/variant-options',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<line x1='8' y1='6' x2='21' y2='6' />
							<line x1='8' y1='12' x2='21' y2='12' />
							<line x1='8' y1='18' x2='21' y2='18' />
							<line x1='3' y1='6' x2='3.01' y2='6' />
							<line x1='3' y1='12' x2='3.01' y2='12' />
							<line x1='3' y1='18' x2='3.01' y2='18' />
						</svg>
					),
				},
				{
					title: 'Kategori',
					href: '/admin/collections/categories',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<path d='M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z' />
						</svg>
					),
				},
				{
					title: 'Koleksi',
					href: '/admin/collections/collections',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<polygon points='12 2 2 7 12 12 22 7 12 2' />
							<polyline points='2 17 12 22 22 17' />
							<polyline points='2 12 12 17 22 12' />
						</svg>
					),
				},
			],
		},
		{
			groupTitle: 'Pelanggan',
			items: [
				{
					title: 'Pelanggan',
					href: '/admin/collections/customers',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<path d='M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' />
							<circle cx='9' cy='7' r='4' />
							<path d='M23 21v-2a4 4 0 0 0-3-3.87' />
							<path d='M16 3.13a4 4 0 0 1 0 7.75' />
						</svg>
					),
				},
			],
		},
		{
			groupTitle: 'Konten',
			items: [
				{
					title: 'Blog',
					href: '/admin/collections/posts',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<path d='M12 20h9' />
							<path d='M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z' />
						</svg>
					),
				},
				{
					title: 'Halaman',
					href: '/admin/collections/pages',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' />
							<polyline points='14 2 14 8 20 8' />
							<line x1='16' y1='13' x2='8' y2='13' />
							<line x1='16' y1='17' x2='8' y2='17' />
							<polyline points='10 9 9 9 8 9' />
						</svg>
					),
				},
				{
					title: 'Media',
					href: '/admin/collections/media',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<rect x='3' y='3' width='18' height='18' rx='2' ry='2' />
							<circle cx='8.5' cy='8.5' r='1.5' />
							<polyline points='21 15 16 10 5 21' />
						</svg>
					),
				},
			],
		},
		{
			groupTitle: 'Pengaturan',
			items: [
				{
					title: 'Negara tujuan (.com)',
					href: '/admin/collections/shipping-countries',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<circle cx='12' cy='12' r='10' />
							<line x1='2' y1='12' x2='22' y2='12' />
							<path d='M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z' />
						</svg>
					),
				},
				{
					title: 'Staf',
					href: '/admin/collections/users',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' />
						</svg>
					),
				},
				{
					title: 'Log email',
					href: '/admin/collections/email-logs',
					icon: (
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[1.8]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<path d='M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z' />
							<polyline points='22,6 12,13 2,6' />
						</svg>
					),
				},
			],
		},
	]

	return (
		<aside
			className='w-64 min-w-[16rem] bg-[#f6f6f7] border-r border-zinc-200/70 min-h-screen p-4 flex flex-col gap-6 select-none shrink-0'
			aria-label='Sidebar Navigasi Admin'
		>
			{/* Brand Header Card */}
			<div className='bg-white rounded-2xl p-3.5 shadow-xs border border-zinc-200/80 flex items-center gap-3 transition-shadow hover:shadow-sm'>
				<div className='w-9 h-9 bg-zinc-900 text-white rounded-xl flex items-center justify-center font-bold tracking-tighter shrink-0 shadow-xs'>
					<span className='text-sm leading-none font-black'>//</span>
				</div>
				<div className='flex flex-col min-w-0'>
					<h2 className='text-sm font-bold text-zinc-900 truncate leading-tight'>Haus Kayu</h2>
					<p className='text-[11px] text-zinc-400 font-medium truncate mt-0.5'>
						hauskayu.id · hauskayu.com
					</p>
				</div>
			</div>

			{/* Navigation List */}
			<nav className='flex flex-col gap-5 overflow-y-auto pr-1'>
				{navGroups.map((group, groupIndex) => (
					<div key={group.groupTitle || `group-${groupIndex}`} className='flex flex-col gap-1.5'>
						{group.groupTitle && (
							<span className='text-[11px] font-semibold text-zinc-400 px-3 uppercase tracking-wider'>
								{group.groupTitle}
							</span>
						)}

						<ul className='flex flex-col gap-0.5'>
							{group.items.map((item) => {
								const active = isItemActive(item.href)
								return (
									<li key={item.title}>
										<Link
											href={item.href}
											tabIndex={0}
											aria-label={item.title}
											className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
												active
													? 'bg-[#e9e9ea] text-zinc-900'
													: 'text-zinc-600 hover:bg-zinc-200/50 hover:text-zinc-900'
											}`}
										>
											<span
												className={`shrink-0 ${
													active ? 'text-zinc-900' : 'text-zinc-400'
												}`}
											>
												{item.icon}
											</span>
											<span className='truncate'>{item.title}</span>
										</Link>
									</li>
								)
							})}
						</ul>
					</div>
				))}
			</nav>
		</aside>
	)
}

export default AdminNav
