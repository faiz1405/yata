'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'yata-cms-live-preview-form-width'
const DEFAULT_FORM_WIDTH = 400
const MIN_EXPANDED_WIDTH = 280
const MAX_EXPANDED_WIDTH = 760
const COLLAPSE_SNAP_THRESHOLD = 160
const MIN_PREVIEW_WIDTH = 360
const HEADER_OFFSET_PX = 60
const DESKTOP_BREAKPOINT = 1024

interface SplitBounds {
	top: number
	height: number
	left: number
	wrapperLeft: number
	wrapperWidth: number
}

const readStoredWidth = (): number => {
	if (typeof window === 'undefined') {
		return DEFAULT_FORM_WIDTH
	}

	try {
		const raw = window.localStorage.getItem(STORAGE_KEY)
		if (!raw) {
			return DEFAULT_FORM_WIDTH
		}

		const parsed = Number(raw)
		if (!Number.isFinite(parsed)) {
			return DEFAULT_FORM_WIDTH
		}

		if (parsed === 0) {
			return 0
		}

		return Math.min(Math.max(Math.round(parsed), MIN_EXPANDED_WIDTH), MAX_EXPANDED_WIDTH)
	} catch {
		return DEFAULT_FORM_WIDTH
	}
}

const persistWidth = (width: number) => {
	try {
		window.localStorage.setItem(STORAGE_KEY, String(width))
	} catch {
		// Ignore storage quota or restricted context
	}
}

const clampExpandedWidth = (rawWidth: number, wrapperWidth: number): number => {
	const availableMax =
		wrapperWidth > 0
			? Math.max(MIN_EXPANDED_WIDTH, Math.min(MAX_EXPANDED_WIDTH, wrapperWidth - MIN_PREVIEW_WIDTH))
			: MAX_EXPANDED_WIDTH
	return Math.min(Math.max(Math.round(rawWidth), MIN_EXPANDED_WIDTH), availableMax)
}

export const AdminLivePreviewResizer: React.FC = () => {
	const [formWidth, setFormWidth] = useState<number>(DEFAULT_FORM_WIDTH)
	const [bounds, setBounds] = useState<SplitBounds | null>(null)
	const [isDragging, setIsDragging] = useState(false)

	const wrapperRef = useRef<HTMLElement | null>(null)
	const formWidthRef = useRef<number>(DEFAULT_FORM_WIDTH)
	const lastExpandedWidthRef = useRef<number>(DEFAULT_FORM_WIDTH)

	const applyWidthToWrapper = useCallback(
		(targetWidth: number, wrapper: HTMLElement | null) => {
			if (!wrapper) {
				return
			}

			const clampedWidth =
				targetWidth === 0 ? 0 : clampExpandedWidth(targetWidth, wrapper.clientWidth)

			formWidthRef.current = clampedWidth
			if (clampedWidth > 0) {
				lastExpandedWidthRef.current = clampedWidth
			}

			wrapper.style.setProperty('--yata-live-form-width', `${clampedWidth}px`)
			wrapper.dataset.yataFormCollapsed = clampedWidth === 0 ? 'true' : 'false'
			setFormWidth(clampedWidth)
		},
		[]
	)

	const syncBounds = useCallback(() => {
		const isDesktop = window.innerWidth >= DESKTOP_BREAKPOINT
		const activeWrapper = document.querySelector<HTMLElement>(
			'.collection-edit__main-wrapper:has(.live-preview-window--is-live-previewing)'
		)

		if (!isDesktop || !activeWrapper) {
			if (wrapperRef.current) {
				wrapperRef.current.style.removeProperty('--yata-live-form-width')
				delete wrapperRef.current.dataset.yataFormCollapsed
				wrapperRef.current = null
			}
			setBounds(null)
			return
		}

		if (wrapperRef.current !== activeWrapper) {
			wrapperRef.current = activeWrapper
			const initial = readStoredWidth()
			if (initial > 0) {
				lastExpandedWidthRef.current = initial
			}
			applyWidthToWrapper(initial, activeWrapper)
		}

		const rect = activeWrapper.getBoundingClientRect()
		const currentWidth = formWidthRef.current
		const clamped =
			currentWidth === 0 ? 0 : clampExpandedWidth(currentWidth, rect.width)

		if (clamped !== currentWidth) {
			applyWidthToWrapper(clamped, activeWrapper)
		}

		const top = Math.max(rect.top, HEADER_OFFSET_PX)
		const bottom = Math.min(rect.bottom, window.innerHeight)
		const height = Math.max(0, bottom - top)

		if (height < 80) {
			setBounds(null)
			return
		}

		const splitLeft = clamped === 0 ? rect.left + 8 : rect.left + clamped

		setBounds({
			top,
			height,
			left: splitLeft,
			wrapperLeft: rect.left,
			wrapperWidth: rect.width,
		})
	}, [applyWidthToWrapper])

	useEffect(() => {
		syncBounds()

		const resizeObserver = new ResizeObserver(syncBounds)
		const mutationObserver = new MutationObserver(() => {
			syncBounds()
			if (wrapperRef.current) {
				resizeObserver.observe(wrapperRef.current)
			}
		})

		mutationObserver.observe(document.body, {
			subtree: true,
			childList: true,
			attributes: true,
			attributeFilter: ['class'],
		})

		if (wrapperRef.current) {
			resizeObserver.observe(wrapperRef.current)
		}

		window.addEventListener('resize', syncBounds, { passive: true })
		window.addEventListener('scroll', syncBounds, { passive: true })
		document.addEventListener('transitionend', syncBounds, { passive: true })

		return () => {
			mutationObserver.disconnect()
			resizeObserver.disconnect()
			window.removeEventListener('resize', syncBounds)
			window.removeEventListener('scroll', syncBounds)
			document.removeEventListener('transitionend', syncBounds)

			if (wrapperRef.current) {
				wrapperRef.current.style.removeProperty('--yata-live-form-width')
				delete wrapperRef.current.dataset.yataFormCollapsed
			}
			delete document.body.dataset.yataResizing
		}
	}, [syncBounds])

	const handleToggleCollapse = () => {
		const wrapper = wrapperRef.current
		if (!wrapper) {
			return
		}

		const nextWidth =
			formWidthRef.current === 0 ? lastExpandedWidthRef.current || DEFAULT_FORM_WIDTH : 0

		applyWidthToWrapper(nextWidth, wrapper)
		persistWidth(formWidthRef.current)
		window.requestAnimationFrame(syncBounds)
	}

	const handleSeparatorPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
		if (event.button !== 0 || !wrapperRef.current) {
			return
		}

		const wrapper = wrapperRef.current
		const targetEl = event.currentTarget
		targetEl.setPointerCapture(event.pointerId)
		document.body.dataset.yataResizing = 'true'
		setIsDragging(true)

		const updateFromClientX = (clientX: number) => {
			const rect = wrapper.getBoundingClientRect()
			const raw = clientX - rect.left
			const nextWidth =
				raw < COLLAPSE_SNAP_THRESHOLD ? 0 : clampExpandedWidth(raw, rect.width)

			applyWidthToWrapper(nextWidth, wrapper)
			const splitLeft = nextWidth === 0 ? rect.left + 8 : rect.left + nextWidth
			const top = Math.max(rect.top, HEADER_OFFSET_PX)
			const bottom = Math.min(rect.bottom, window.innerHeight)

			setBounds({
				top,
				height: Math.max(0, bottom - top),
				left: splitLeft,
				wrapperLeft: rect.left,
				wrapperWidth: rect.width,
			})
		}

		const handlePointerMove = (moveEvent: PointerEvent) => {
			updateFromClientX(moveEvent.clientX)
		}

		const handlePointerUp = () => {
			delete document.body.dataset.yataResizing
			setIsDragging(false)
			persistWidth(formWidthRef.current)
			window.removeEventListener('pointermove', handlePointerMove)
			window.removeEventListener('pointerup', handlePointerUp)
			window.removeEventListener('pointercancel', handlePointerUp)
			window.requestAnimationFrame(syncBounds)
		}

		window.addEventListener('pointermove', handlePointerMove)
		window.addEventListener('pointerup', handlePointerUp)
		window.addEventListener('pointercancel', handlePointerUp)
	}

	const handleSeparatorKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
		const wrapper = wrapperRef.current
		if (!wrapper) {
			return
		}

		let nextWidth: number | null = null
		const current = formWidthRef.current

		if (event.key === 'ArrowLeft') {
			const candidate = current - 24
			nextWidth = candidate < COLLAPSE_SNAP_THRESHOLD ? 0 : candidate
		} else if (event.key === 'ArrowRight') {
			nextWidth =
				current === 0 ? Math.min(MIN_EXPANDED_WIDTH, lastExpandedWidthRef.current) : current + 24
		} else if (event.key === 'Home') {
			nextWidth = 0
		} else if (event.key === 'End') {
			nextWidth = lastExpandedWidthRef.current || DEFAULT_FORM_WIDTH
		}

		if (nextWidth === null) {
			return
		}

		event.preventDefault()
		applyWidthToWrapper(nextWidth, wrapper)
		persistWidth(formWidthRef.current)
		window.requestAnimationFrame(syncBounds)
	}

	const handleToggleButtonPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
		event.stopPropagation()
	}

	if (!bounds) {
		return null
	}

	const isCollapsed = formWidth === 0
	const maxWidth = clampExpandedWidth(MAX_EXPANDED_WIDTH, bounds.wrapperWidth)
	const previewWidth = Math.max(0, Math.round(bounds.wrapperWidth - formWidth))

	return (
		<div
			role='separator'
			aria-orientation='vertical'
			tabIndex={0}
			aria-label='Geser batas ukuran form dan Live Preview'
			aria-valuemin={0}
			aria-valuemax={maxWidth}
			aria-valuenow={formWidth}
			data-yata-split-handle='true'
			data-collapsed={isCollapsed ? 'true' : 'false'}
			onPointerDown={handleSeparatorPointerDown}
			onDoubleClick={handleToggleCollapse}
			onKeyDown={handleSeparatorKeyDown}
			className='yata-split-resizer'
			style={{
				top: `${bounds.top}px`,
				height: `${bounds.height}px`,
				left: `${bounds.left}px`,
			}}
		>
			<span className='yata-split-resizer__line' aria-hidden='true' />

			<button
				type='button'
				tabIndex={0}
				onClick={handleToggleCollapse}
				onPointerDown={handleToggleButtonPointerDown}
				aria-label={isCollapsed ? 'Buka kembali panel form' : 'Sembunyikan panel form'}
				title={isCollapsed ? 'Buka form editor' : 'Lipat form untuk preview penuh'}
				className='yata-split-resizer__toggle'
			>
				<svg
					width={12}
					height={12}
					viewBox='0 0 24 24'
					fill='none'
					stroke='currentColor'
					strokeWidth={2.5}
					strokeLinecap='round'
					strokeLinejoin='round'
					aria-hidden='true'
				>
					{isCollapsed ? (
						<polyline points='9 18 15 12 9 6' />
					) : (
						<polyline points='15 18 9 12 15 6' />
					)}
				</svg>
			</button>

			{isDragging && (
				<span className='yata-split-resizer__readout' aria-live='polite'>
					{isCollapsed ? 'Full Preview' : `Form ${formWidth}px · Preview ${previewWidth}px`}
				</span>
			)}
		</div>
	)
}
