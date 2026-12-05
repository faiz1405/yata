'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import type { Locale } from '@/i18n/config'

export interface LivePreviewListenerProps {
	isDraftMode: boolean
	locale: Locale
}

export const LivePreviewListener: React.FC<LivePreviewListenerProps> = ({
	isDraftMode,
	locale,
}) => {
	const router = useRouter()
	const pathname = usePathname()
	const [isEmbedded, setIsEmbedded] = useState(false)

	useEffect(() => {
		const embedded = window.self !== window.top
		setIsEmbedded(embedded)

		const targetWindow = embedded ? window.parent : window.opener
		if (!targetWindow) {
			return
		}

		targetWindow.postMessage(
			{
				type: 'payload-live-preview',
				ready: true,
			},
			window.location.origin
		)

		const handleMessage = (event: MessageEvent) => {
			if (event.origin !== window.location.origin) {
				return
			}

			if (
				event.data &&
				typeof event.data === 'object' &&
				event.data.type === 'payload-document-event'
			) {
				router.refresh()
			}
		}

		window.addEventListener('message', handleMessage)
		return () => {
			window.removeEventListener('message', handleMessage)
		}
	}, [router])

	if (!isDraftMode || isEmbedded) {
		return null
	}

	const isEnglish = locale === 'en'
	const redirectPath = pathname || (isEnglish ? '/en' : '/')

	return (
		<aside
			role='status'
			aria-live='polite'
			className='fixed bottom-4 right-4 z-[90] flex flex-wrap items-center gap-2.5 rounded-full bg-[#131A33] text-[#FCF7F8] px-4 py-2 shadow-xl border border-white/15 text-xs sm:text-sm'
		>
			<span className='inline-flex items-center gap-2 font-medium'>
				<span
					aria-hidden='true'
					className='size-2 rounded-full bg-[#A0E2FA] animate-pulse'
				/>
				{isEnglish ? 'Preview Mode Active' : 'Mode Preview Aktif'}
			</span>

			<Link
				href='/admin'
				tabIndex={0}
				className='rounded-full bg-white/12 hover:bg-white/20 px-3 py-1 font-medium text-[#FCF7F8] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#A0E2FA]'
			>
				{isEnglish ? 'Open CMS' : 'Buka CMS'}
			</Link>

			<form action='/preview/exit' method='post' className='inline-flex'>
				<input type='hidden' name='redirectTo' value={redirectPath} />
				<button
					type='submit'
					tabIndex={0}
					aria-label={isEnglish ? 'Exit preview mode' : 'Keluar dari mode preview'}
					className='rounded-full bg-[#A0E2FA] hover:bg-[#8cd7f5] text-[#131A33] font-semibold px-3 py-1 cursor-pointer transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#FCF7F8]'
				>
					{isEnglish ? 'Exit Preview' : 'Keluar Preview'}
				</button>
			</form>
		</aside>
	)
}
