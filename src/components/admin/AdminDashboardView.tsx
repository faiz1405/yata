'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

export interface ChecklistItem {
	id: string
	title: string
	description?: string
	isCompleted: boolean
	actionHref?: string
}

export interface MarketAnalytics {
	domain: string
	currency: 'IDR' | 'USD'
	accentColor: 'red' | 'blue'
	sales7Days: string
	todaySales: string
	orderCount: string
	averageValue: string
}

export const AdminDashboardView: React.FC = () => {
	const router = useRouter()

	const [checklistItems] = useState<ChecklistItem[]>([
		{
			id: 'add-product',
			title: 'Tambah produk pertama',
			description: 'Foto, harga IDR & USD, berat & dimensi paket.',
			isCompleted: false,
			actionHref: '/admin/collections/products/create',
		},
		{
			id: 'create-category',
			title: 'Buat kategori',
			description: 'Mis. Peralatan Dapur, Perabot Rumah, Furnitur.',
			isCompleted: false,
			actionHref: '/admin/collections/categories/create',
		},
		{
			id: 'about-policy',
			title: 'Tulis halaman About & kebijakan',
			description: 'Tentang kami, pengiriman, retur, privasi.',
			isCompleted: false,
			actionHref: '/admin/collections/pages',
		},
		{
			id: 'warehouse-address',
			title: 'Lengkapi alamat gudang',
			isCompleted: true,
			actionHref: '/admin/collections/shipping-countries',
		},
		{
			id: 'target-country',
			title: 'Pilih negara tujuan .com',
			description: 'Checkout internasional hanya ke negara ini.',
			isCompleted: false,
			actionHref: '/admin/collections/shipping-countries',
		},
		{
			id: 'currency-rate',
			title: 'Atur kurs pembayaran .com',
			description: "Mode 'idr_converted' + kurs IDR per USD.",
			isCompleted: false,
			actionHref: '/admin/collections/shipping-countries',
		},
		{
			id: 'order-email',
			title: 'Aktifkan email pesanan',
			isCompleted: true,
			actionHref: '/admin/collections/email-logs',
		},
		{
			id: 'payment-gateway',
			title: 'Hubungkan DOKU & Biteship',
			isCompleted: true,
			actionHref: '/admin',
		},
		{
			id: 'test-payment',
			title: 'Uji pembayaran sungguhan',
			description: 'Satu transaksi kecil di .id & .com sebelum buka.',
			isCompleted: false,
			actionHref: '/admin/collections/orders',
		},
	])

	const marketAnalyticsList: MarketAnalytics[] = [
		{
			domain: 'hauskayu.id',
			currency: 'IDR',
			accentColor: 'red',
			sales7Days: 'Rp 0',
			todaySales: 'Rp 0',
			orderCount: '0 —',
			averageValue: 'Rp 0',
		},
		{
			domain: 'hauskayu.com',
			currency: 'USD',
			accentColor: 'blue',
			sales7Days: '$0.00',
			todaySales: '$0.00',
			orderCount: '0 —',
			averageValue: '$0.00',
		},
	]

	const completedCount = checklistItems.filter((item) => item.isCompleted).length
	const totalCount = checklistItems.length
	const progressPercentage = Math.round((completedCount / totalCount) * 100)

	const handleItemClick = (href?: string) => {
		if (!href) return
		router.push(href)
	}

	const handleItemKeyDown = (
		event: React.KeyboardEvent<HTMLDivElement>,
		href?: string
	) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault()
			handleItemClick(href)
		}
	}

	const handleCreateArticleClick = () => {
		router.push('/admin/collections/posts/create')
	}

	const handleAddProductClick = () => {
		router.push('/admin/collections/products/create')
	}

	return (
		<div className='flex flex-col gap-6 p-8 max-w-7xl mx-auto w-full'>
			{/* Top Header & Greeting Bar */}
			<header className='flex flex-col sm:flex-row sm:items-end justify-between gap-4'>
				<div>
					<p className='text-xs font-medium text-zinc-400'>
						Sabtu, 26 September 2026
					</p>
					<h1 className='text-3xl font-bold tracking-tight text-zinc-900 mt-1'>
						Selamat siang, hi
					</h1>
				</div>

				<div className='flex items-center gap-3'>
					<button
						type='button'
						onClick={handleCreateArticleClick}
						tabIndex={0}
						aria-label='Tulis artikel'
						className='inline-flex items-center gap-2 px-4 py-2 bg-white border border-zinc-200/90 rounded-xl text-sm font-semibold text-zinc-700 shadow-xs hover:bg-zinc-50 active:scale-95 transition-all'
					>
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[2]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<path d='M12 20h9' />
							<path d='M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z' />
						</svg>
						<span>Tulis artikel</span>
					</button>

					<button
						type='button'
						onClick={handleAddProductClick}
						tabIndex={0}
						aria-label='Tambah produk'
						className='inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white rounded-xl text-sm font-semibold shadow-xs hover:bg-zinc-800 active:scale-95 transition-all'
					>
						<svg
							className='w-4 h-4 stroke-current fill-none stroke-[2.5]'
							viewBox='0 0 24 24'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<line x1='12' y1='5' x2='12' y2='19' />
							<line x1='5' y1='12' x2='19' y2='12' />
						</svg>
						<span>Tambah produk</span>
					</button>
				</div>
			</header>

			{/* Section: Persiapan Buka Toko */}
			<section
				className='bg-gradient-to-b from-[#fbf8f5] to-white border border-[#ece4d8] rounded-2xl p-6 shadow-xs flex flex-col gap-6'
				aria-label='Persiapan Buka Toko'
			>
				{/* Card Header & Progress Bar */}
				<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
					<div>
						<h2 className='text-base font-bold text-zinc-900 leading-tight'>
							Persiapan buka toko
						</h2>
						<p className='text-xs text-zinc-500 font-medium mt-1'>
							{completedCount} dari {totalCount} langkah selesai
						</p>
					</div>

					{/* Custom Progress Bar */}
					<div className='w-full sm:w-64 h-2 bg-[#e8e2d8] rounded-full overflow-hidden shrink-0'>
						<div
							className='h-full bg-[#9c6644] rounded-full transition-all duration-500 ease-out'
							style={{ width: `${progressPercentage}%` }}
							role='progressbar'
							aria-valuenow={progressPercentage}
							aria-valuemin={0}
							aria-valuemax={100}
						/>
					</div>
				</div>

				{/* 3 Columns x 3 Rows Checklist Grid */}
				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5'>
					{checklistItems.map((item) => {
						if (item.isCompleted) {
							return (
								<div
									key={item.id}
									onClick={() => handleItemClick(item.actionHref)}
									onKeyDown={(e) => handleItemKeyDown(e, item.actionHref)}
									tabIndex={0}
									role='button'
									aria-label={`${item.title} (Selesai)`}
									className='flex items-start gap-3 p-1 rounded-xl cursor-pointer hover:bg-black/[0.02] transition-colors focus:outline-hidden focus:ring-2 focus:ring-zinc-400'
								>
									<div className='w-5 h-5 rounded-full bg-[#9c6644] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs'>
										<svg
											className='w-3 h-3 stroke-current fill-none stroke-[3]'
											viewBox='0 0 24 24'
											strokeLinecap='round'
											strokeLinejoin='round'
										>
											<polyline points='20 6 9 17 4 12' />
										</svg>
									</div>
									<div className='min-w-0 flex-1'>
										<p className='text-sm font-semibold text-zinc-800 leading-snug'>
											{item.title}
										</p>
									</div>
								</div>
							)
						}

						return (
							<div
								key={item.id}
								onClick={() => handleItemClick(item.actionHref)}
								onKeyDown={(e) => handleItemKeyDown(e, item.actionHref)}
								tabIndex={0}
								role='button'
								aria-label={item.title}
								className='flex items-start gap-3 p-1 rounded-xl cursor-pointer hover:bg-black/[0.02] transition-colors focus:outline-hidden focus:ring-2 focus:ring-zinc-400'
							>
								<div className='w-5 h-5 rounded-full border border-dashed border-zinc-400 shrink-0 mt-0.5' />
								<div className='min-w-0 flex-1'>
									<div className='flex items-center justify-between gap-1'>
										<p className='text-sm font-semibold text-zinc-800 leading-snug'>
											{item.title}
										</p>
										<svg
											className='w-3.5 h-3.5 text-zinc-400 shrink-0 stroke-current fill-none stroke-[2]'
											viewBox='0 0 24 24'
											strokeLinecap='round'
											strokeLinejoin='round'
										>
											<polyline points='9 18 15 12 9 6' />
										</svg>
									</div>
									{item.description && (
										<p className='text-xs text-zinc-400 font-normal leading-relaxed mt-0.5'>
											{item.description}
										</p>
									)}
								</div>
							</div>
						)
					})}
				</div>
			</section>

			{/* Section: Dual Analytics Cards (IDR & USD) */}
			<section
				className='grid grid-cols-1 lg:grid-cols-2 gap-6'
				aria-label='Ringkasan Penjualan Pasar'
			>
				{marketAnalyticsList.map((market) => (
					<article
						key={market.domain}
						className='bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-xs flex flex-col gap-5 hover:shadow-sm transition-shadow'
					>
						{/* Card Header: Domain & Currency Badge */}
						<div className='flex items-center justify-between'>
							<div className='flex items-center gap-2.5'>
								<span
									className={`w-2.5 h-2.5 rounded-full ${
										market.accentColor === 'red'
											? 'bg-red-500'
											: 'bg-blue-600'
									}`}
								/>
								<span className='text-sm font-bold text-zinc-900'>
									{market.domain}
								</span>
							</div>

							<span className='text-[11px] font-semibold text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-full'>
								{market.currency}
							</span>
						</div>

						{/* 7-Days Sales Figure */}
						<div>
							<span className='text-xs font-medium text-zinc-400 block'>
								Penjualan 7 hari
							</span>
							<div className='flex items-baseline justify-between mt-1'>
								<h3 className='text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900'>
									{market.sales7Days}
								</h3>
								<span className='text-zinc-300 font-light text-lg'>—</span>
							</div>
						</div>

						{/* Faint Hatched Chart Placeholder Area */}
						<div
							className='h-24 sm:h-28 rounded-xl border border-dashed border-zinc-200/90 bg-[repeating-linear-gradient(45deg,#fafafb,#fafafb_8px,#f4f4f5_8px,#f4f4f5_16px)] flex items-center justify-center gap-2 px-4 text-xs font-medium text-zinc-400 text-center select-none'
							aria-label='Area grafik kosong'
						>
							<svg
								className='w-4 h-4 stroke-current fill-none stroke-[1.8] text-zinc-400 shrink-0'
								viewBox='0 0 24 24'
								strokeLinecap='round'
								strokeLinejoin='round'
							>
								<path d='M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83' />
							</svg>
							<span>Grafik muncul setelah ada penjualan pertama.</span>
						</div>

						{/* 3-Column Footer Stats */}
						<div className='grid grid-cols-3 pt-3 border-t border-zinc-100 text-xs'>
							<div className='flex flex-col gap-0.5'>
								<span className='text-zinc-400 font-medium'>Hari ini</span>
								<strong className='text-zinc-900 font-bold'>
									{market.todaySales}
								</strong>
							</div>

							<div className='flex flex-col gap-0.5'>
								<span className='text-zinc-400 font-medium'>Pesanan</span>
								<strong className='text-zinc-900 font-bold'>
									{market.orderCount}
								</strong>
							</div>

							<div className='flex flex-col gap-0.5'>
								<span className='text-zinc-400 font-medium'>Rata-rata</span>
								<strong className='text-zinc-900 font-bold'>
									{market.averageValue}
								</strong>
							</div>
						</div>
					</article>
				))}
			</section>
		</div>
	)
}

export default AdminDashboardView
