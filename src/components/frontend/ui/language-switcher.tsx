'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { localizePath, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'

export interface LanguageSwitcherProps {
	locale: Locale
	variant?: 'desktop-light' | 'desktop-dark' | 'drawer'
	onNavigate?: () => void
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
	locale,
	variant = 'desktop-dark',
	onNavigate,
}) => {
	const pathname = usePathname()
	const dict = getDictionary(locale)

	const idHref = localizePath(pathname, 'id')
	const enHref = localizePath(pathname, 'en')

	if (variant === 'drawer') {
		return (
			<div
				role='group'
				aria-label={dict.common.languageSwitcherAriaLabel}
				className='inline-flex items-center font-signika text-[18px] font-normal leading-[24px] tracking-wide'
			>
				<Link
					href={idHref}
					onClick={onNavigate}
					tabIndex={0}
					aria-label={dict.common.switchToIndonesian}
					aria-current={locale === 'id' ? 'true' : undefined}
					className={`inline-flex items-center justify-center min-h-11 min-w-11 px-2 rounded-lg focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#A0E2FA] active:scale-[0.96] transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${
						locale === 'id'
							? 'text-[#A0E2FA] font-medium'
							: 'text-[#A0E2FA]/60 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#FCF7F8]'
					}`}
				>
					IN
				</Link>
				<span aria-hidden='true' className='text-[#A0E2FA]/60 select-none'>
					/
				</span>
				<Link
					href={enHref}
					onClick={onNavigate}
					tabIndex={0}
					aria-label={dict.common.switchToEnglish}
					aria-current={locale === 'en' ? 'true' : undefined}
					className={`inline-flex items-center justify-center min-h-11 min-w-11 px-2 rounded-lg focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#A0E2FA] active:scale-[0.96] transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${
						locale === 'en'
							? 'text-[#A0E2FA] font-medium'
							: 'text-[#A0E2FA]/60 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#FCF7F8]'
					}`}
				>
					EN
				</Link>
			</div>
		)
	}

	const isLightHeader = variant === 'desktop-light'

	const borderClass = isLightHeader
		? 'border-[#131A33] text-[#131A33]'
		: 'border-[#A0E2FA] text-[#A0E2FA]'

	const dividerClass = isLightHeader ? 'text-[#131A33]/65' : 'text-[#A0E2FA]/70'

	const activeLinkClass = isLightHeader
		? 'text-[#131A33] font-medium underline decoration-[1.5px] underline-offset-4'
		: 'text-[#A0E2FA] font-medium underline decoration-[1.5px] underline-offset-4'

	const inactiveLinkClass = isLightHeader
		? 'text-[#131A33]/75 font-normal [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#131A33]'
		: 'text-[#A0E2FA]/75 font-normal [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#FCF7F8]'

	const focusRingClass = isLightHeader
		? 'focus-visible:ring-[#131A33]'
		: 'focus-visible:ring-[#A0E2FA]'

	return (
		<div
			role='group'
			aria-label={dict.common.languageSwitcherAriaLabel}
			className={`relative inline-flex items-center justify-center h-[35px] min-w-[91px] px-3 rounded-[20px] border-[1.25px] font-signika text-[14px] leading-none transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${borderClass}`}
		>
			<Link
				href={idHref}
				onClick={onNavigate}
				tabIndex={0}
				aria-label={dict.common.switchToIndonesian}
				aria-current={locale === 'id' ? 'true' : undefined}
				className={`inline-flex items-center justify-center min-h-11 px-1.5 rounded-full focus:outline-hidden focus-visible:ring-2 active:scale-[0.96] transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${focusRingClass} ${
					locale === 'id' ? activeLinkClass : inactiveLinkClass
				}`}
			>
				IN
			</Link>
			<span aria-hidden='true' className={`px-1 select-none ${dividerClass}`}>
				/
			</span>
			<Link
				href={enHref}
				onClick={onNavigate}
				tabIndex={0}
				aria-label={dict.common.switchToEnglish}
				aria-current={locale === 'en' ? 'true' : undefined}
				className={`inline-flex items-center justify-center min-h-11 px-1.5 rounded-full focus:outline-hidden focus-visible:ring-2 active:scale-[0.96] transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${focusRingClass} ${
					locale === 'en' ? activeLinkClass : inactiveLinkClass
				}`}
			>
				EN
			</Link>
		</div>
	)
}
