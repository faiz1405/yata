'use client'

import React, { useState } from 'react'

export interface AdminHeaderLocaleProps {
	className?: string
}

export const AdminHeaderLocale: React.FC<AdminHeaderLocaleProps> = ({
	className = '',
}) => {
	const [selectedLocale, setSelectedLocale] = useState<string>('English')
	const [isOpen, setIsOpen] = useState<boolean>(false)

	const handleToggleClick = () => {
		setIsOpen((prev) => !prev)
	}

	const handleSelectLocale = (locale: string) => {
		setSelectedLocale(locale)
		setIsOpen(false)
	}

	const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault()
			handleToggleClick()
		}
		if (event.key === 'Escape') {
			setIsOpen(false)
		}
	}

	return (
		<div className={`relative flex items-center select-none ${className}`}>
			<div
				onClick={handleToggleClick}
				onKeyDown={handleKeyDown}
				tabIndex={0}
				role='button'
				aria-expanded={isOpen}
				aria-haspopup='listbox'
				aria-label='Pilih bahasa admin'
				className='flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 cursor-pointer px-2.5 py-1.5 rounded-lg hover:bg-zinc-100/80 transition-colors focus:outline-hidden focus:ring-2 focus:ring-zinc-300'
			>
				<span>
					Locale: <strong className='font-semibold text-zinc-800'>{selectedLocale}</strong>
				</span>
				<svg
					className={`w-3.5 h-3.5 text-zinc-400 stroke-current fill-none stroke-[2] transition-transform duration-200 ${
						isOpen ? 'rotate-180' : ''
					}`}
					viewBox='0 0 24 24'
					strokeLinecap='round'
					strokeLinejoin='round'
				>
					<polyline points='6 9 12 15 18 9' />
				</svg>
			</div>

			{isOpen && (
				<div
					role='listbox'
					aria-label='Daftar pilihan bahasa'
					className='absolute right-0 top-full mt-1.5 w-32 bg-white rounded-xl shadow-lg border border-zinc-200/80 py-1 z-50 animate-in fade-in zoom-in-95 duration-150'
				>
					{['English', 'Indonesia'].map((locale) => (
						<div
							key={locale}
							role='option'
							tabIndex={0}
							aria-selected={selectedLocale === locale}
							onClick={() => handleSelectLocale(locale)}
							onKeyDown={(e) => {
								if (e.key === 'Enter' || e.key === ' ') {
									e.preventDefault()
									handleSelectLocale(locale)
								}
							}}
							className={`px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
								selectedLocale === locale
									? 'bg-zinc-100 text-zinc-900 font-semibold'
									: 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
							}`}
						>
							{locale}
						</div>
					))}
				</div>
			)}
		</div>
	)
}

export default AdminHeaderLocale
