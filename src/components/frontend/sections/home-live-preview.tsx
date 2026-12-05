'use client'

import React, { useEffect, useState } from 'react'
import type { Locale } from '@/i18n/config'
import type {
	HomePageContentData,
	HomeProgramCardItem,
	StoryItem,
} from '@/data/yata-data'
import { HomeHeroSection } from '@/components/frontend/sections/home-hero-section'
import { HomeAboutSection } from '@/components/frontend/sections/home-about-section'
import { HomeProgramSection } from '@/components/frontend/sections/home-program-section'
import { HomeNewsSection } from '@/components/frontend/sections/home-news-section'

export interface HomeLivePreviewProps {
	initialContent: HomePageContentData
	stories: StoryItem[]
	locale: Locale
}

const asNonEmptyString = (value: unknown): string | undefined => {
	if (typeof value !== 'string') return undefined
	const trimmed = value.trim()
	return trimmed.length > 0 ? trimmed : undefined
}

const parseParagraphs = (raw: unknown, fallback: string[]): string[] => {
	const text = asNonEmptyString(raw)
	if (!text) return fallback

	const parsed = text
		.split(/\r?\n\s*\r?\n|\r?\n/)
		.map((line) => line.trim())
		.filter(Boolean)

	return parsed.length > 0 ? parsed : fallback
}

const mergeLiveProgramCards = (
	rawCards: unknown,
	baselineCards: HomeProgramCardItem[]
): HomeProgramCardItem[] => {
	if (!Array.isArray(rawCards) || rawCards.length === 0) {
		return baselineCards
	}

	const usedSlugs = new Set<string>()

	return rawCards.map((entry, index) => {
		const row =
			entry && typeof entry === 'object'
				? (entry as Record<string, unknown>)
				: {}
		const rowFallbackSlug = asNonEmptyString(row.fallbackSlug)
		const rowId = asNonEmptyString(row.id)
		const baseline =
			(rowFallbackSlug
				? baselineCards.find((item) => item.slug === rowFallbackSlug)
				: undefined) ??
			(rowId ? baselineCards.find((item) => item.slug === rowId) : undefined) ??
			baselineCards[index]

		const titleLine1 =
			asNonEmptyString(row.titleLine1) ??
			baseline?.titleLines[0] ??
			`Program ${index + 1}`
		const hasTitleLine1 = Boolean(asNonEmptyString(row.titleLine1))
		const titleLine2 = hasTitleLine1
			? asNonEmptyString(row.titleLine2) ?? ''
			: baseline?.titleLines[1] ?? ''

		const candidateSlug =
			rowFallbackSlug ?? rowId ?? baseline?.slug ?? `live-program-${index + 1}`
		const slug = usedSlugs.has(candidateSlug)
			? `${candidateSlug}-${index + 1}`
			: candidateSlug
		usedSlugs.add(slug)

		const tiltRaw = asNonEmptyString(row.tiltDirection)
		const tiltDirection: 'left' | 'right' =
			tiltRaw === 'left'
				? 'left'
				: tiltRaw === 'right'
					? 'right'
					: index % 2 === 0
						? 'left'
						: 'right'

		const resolvedTitle = [titleLine1, titleLine2].filter(Boolean).join(' ')

		return {
			slug,
			titleLines: [titleLine1, titleLine2],
			description:
				asNonEmptyString(row.description) ?? baseline?.description ?? '',
			image:
				baseline?.image ??
				asNonEmptyString(row.fallbackImagePath) ??
				'/images/home/program-1.png',
			imageMobile: baseline?.imageMobile,
			imageAlt:
				asNonEmptyString(row.imageAlt) ??
				baseline?.imageAlt ??
				resolvedTitle,
			tiltDirection,
			imagePositionClass: baseline?.imagePositionClass,
		}
	})
}

export const HomeLivePreview: React.FC<HomeLivePreviewProps> = ({
	initialContent,
	stories,
	locale,
}) => {
	const [liveContent, setLiveContent] = useState<HomePageContentData>(initialContent)

	useEffect(() => {
		setLiveContent(initialContent)
	}, [initialContent])

	useEffect(() => {
		const handleMessage = (event: MessageEvent) => {
			if (event.origin !== window.location.origin) {
				return
			}

			const payload = event.data
			if (
				!payload ||
				typeof payload !== 'object' ||
				payload.type !== 'payload-live-preview' ||
				payload.globalSlug !== 'home-page'
			) {
				return
			}

			if (typeof payload.locale === 'string' && payload.locale !== locale) {
				return
			}

			const formData =
				payload.data && typeof payload.data === 'object'
					? (payload.data as Record<string, unknown>)
					: null
			if (!formData) {
				return
			}

			setLiveContent({
				heroHeading:
					asNonEmptyString(formData.heroHeading) ?? initialContent.heroHeading,
				heroDescription:
					asNonEmptyString(formData.heroDescription) ??
					initialContent.heroDescription,
				heroImageDesktop: initialContent.heroImageDesktop,
				heroImageMobile: initialContent.heroImageMobile,
				heroImageAlt:
					asNonEmptyString(formData.heroImageAlt) ?? initialContent.heroImageAlt,
				aboutHeading:
					asNonEmptyString(formData.aboutHeading) ?? initialContent.aboutHeading,
				aboutParagraphs: parseParagraphs(
					formData.aboutDescription,
					initialContent.aboutParagraphs
				),
				aboutImageDesktop: initialContent.aboutImageDesktop,
				aboutImageWidth: initialContent.aboutImageWidth,
				aboutImageHeight: initialContent.aboutImageHeight,
				aboutImageMobile: initialContent.aboutImageMobile,
				aboutImageMobileWidth: initialContent.aboutImageMobileWidth,
				aboutImageMobileHeight: initialContent.aboutImageMobileHeight,
				aboutImageAlt:
					asNonEmptyString(formData.aboutImageAlt) ?? initialContent.aboutImageAlt,
				programsHeading:
					asNonEmptyString(formData.programsHeading) ??
					initialContent.programsHeading,
				programCards: mergeLiveProgramCards(
					formData.programCards,
					initialContent.programCards
				),
				newsHeading:
					asNonEmptyString(formData.newsHeading) ?? initialContent.newsHeading,
			})
		}

		window.addEventListener('message', handleMessage)
		return () => {
			window.removeEventListener('message', handleMessage)
		}
	}, [initialContent, locale])

	return (
		<>
			<HomeHeroSection locale={locale} content={liveContent} />
			<HomeAboutSection locale={locale} content={liveContent} />

			<div className='relative overflow-hidden bg-[#FCF7F8]'>
				<HomeProgramSection
					cards={liveContent.programCards}
					locale={locale}
					heading={liveContent.programsHeading}
				/>
				<HomeNewsSection
					stories={stories}
					locale={locale}
					heading={liveContent.newsHeading}
				/>
			</div>
		</>
	)
}
