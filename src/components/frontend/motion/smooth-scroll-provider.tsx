'use client'

import React, { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export interface SmoothScrollProviderProps {
	children: React.ReactNode
}

export const SmoothScrollProvider: React.FC<SmoothScrollProviderProps> = ({
	children,
}) => {
	const pathname = usePathname()
	const lenisRef = useRef<Lenis | null>(null)

	useEffect(() => {
		const reducedMotionQuery = window.matchMedia(
			'(prefers-reduced-motion: reduce)'
		)
		if (reducedMotionQuery.matches) return

		const lenis = new Lenis({
			lerp: 0.1,
			smoothWheel: true,
			syncTouch: false,
			anchors: true,
		})
		lenisRef.current = lenis

		let rafId = 0
		const handleFrame = (time: number) => {
			lenis.raf(time)
			rafId = window.requestAnimationFrame(handleFrame)
		}
		rafId = window.requestAnimationFrame(handleFrame)

		const syncBodyScrollLock = () => {
			if (document.body.style.overflow === 'hidden') {
				lenis.stop()
				return
			}
			lenis.start()
		}

		const observer = new MutationObserver(syncBodyScrollLock)
		observer.observe(document.body, {
			attributes: true,
			attributeFilter: ['style'],
		})

		const handleMotionChange = (event: MediaQueryListEvent) => {
			if (!event.matches) return
			observer.disconnect()
			window.cancelAnimationFrame(rafId)
			lenis.destroy()
			lenisRef.current = null
		}
		reducedMotionQuery.addEventListener('change', handleMotionChange)

		return () => {
			reducedMotionQuery.removeEventListener('change', handleMotionChange)
			observer.disconnect()
			window.cancelAnimationFrame(rafId)
			lenis.destroy()
			lenisRef.current = null
		}
	}, [])

	useEffect(() => {
		const lenis = lenisRef.current
		if (!lenis || window.location.hash) return
		lenis.scrollTo(0, { immediate: true })
	}, [pathname])

	return <>{children}</>
}
