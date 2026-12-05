import React from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { yataLexicalConverters } from '@/lib/lexical-converters'
import {
	DEFAULT_LOCALE,
	isLocale,
	localizePath,
	SUPPORTED_LOCALES,
	type Locale,
} from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import {
	type RichTextSpan,
	type StoryBlock,
	type StoryCategory,
} from '@/data/yata-data'
import { HeroEntrance } from '@/components/frontend/motion/editorial-reveal'
import { PageContainer } from '@/components/frontend/ui/page-container'
import { YataPillButton } from '@/components/frontend/ui/yata-pill-button'
import { JsonLd } from '@/components/frontend/ui/json-ld'
import { getPublishedStories, getStoryBySlugFromCms } from '@/lib/payload-queries'
import { buildPageMetadata, buildStorySchema } from '@/lib/seo'

export const generateStaticParams = async () => {
	const stories = await getPublishedStories('id')
	return SUPPORTED_LOCALES.flatMap((locale) =>
		stories.map((story) => ({
			locale,
			slug: story.slug,
		}))
	)
}

export interface StoryDetailPageProps {
	params: Promise<{ locale: string; slug: string }>
}

const getCategoryBadgeLabel = (category: StoryCategory, locale: Locale): string => {
	const dict = getDictionary(locale)
	if (category === 'Stories' || category === 'Insights') {
		return dict.news.categoryArticle
	}
	return dict.news.categoryEvent
}

export const generateMetadata = async ({
	params,
}: StoryDetailPageProps): Promise<Metadata> => {
	const { locale: rawLocale, slug } = await params
	const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
	const dict = getDictionary(locale)
	const story = await getStoryBySlugFromCms(slug, locale)

	if (!story) {
		return {
			title: dict.news.notFoundTitle,
			robots: { index: false, follow: false },
		}
	}

	return buildPageMetadata({
		title: story.title,
		description: story.excerpt,
		path: `/news-stories/${story.slug}`,
		locale,
		ogImage: story.image,
		ogImageAlt: story.imageAlt,
		type: 'article',
		publishedTime: story.isoDate,
	})
}

const renderRichSpans = (spans: RichTextSpan[], keyPrefix: string) => {
	return spans.map((span, index) => {
		const key = `${keyPrefix}-span-${index}`

		if (span.type === 'bold-plum') {
			return (
				<strong key={key} className='font-bold text-[#9C3B7E]'>
					{span.value}
				</strong>
			)
		}

		if (span.type === 'bold') {
			return (
				<strong key={key} className='font-bold text-[#131A33]'>
					{span.value}
				</strong>
			)
		}

		if (span.type === 'italic') {
			return (
				<em key={key} className='italic'>
					{span.value}
				</em>
			)
		}

		if (span.type === 'link') {
			return (
				<a
					key={key}
					href={span.href}
					target='_blank'
					rel='noopener noreferrer'
					tabIndex={0}
					className='font-semibold break-words text-[#25639A] underline underline-offset-2 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#70095D] transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#131A33] rounded'
				>
					{span.value}
				</a>
			)
		}

		return <React.Fragment key={key}>{span.value}</React.Fragment>
	})
}

const renderStoryBlock = (block: StoryBlock, key: string) => {
	if (block.type === 'paragraph') {
		return (
			<p
				key={key}
				className='font-dm-sans font-normal text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] tracking-[0.08px] sm:tracking-normal text-[#131A33] text-pretty'
			>
				{renderRichSpans(block.spans, key)}
			</p>
		)
	}

	if (block.type === 'subheading') {
		return (
			<h3
				key={key}
				className='pt-2 sm:pt-5 font-dm-sans font-semibold text-[18px] sm:text-[24px] leading-[1.2] tracking-[0.09px] sm:tracking-[0.12px] text-[#131A33]/75'
			>
				{block.text}
			</h3>
		)
	}

	if (block.type === 'bullet-list') {
		return (
			<ul
				key={key}
				className='list-disc pl-5 sm:pl-6 flex flex-col gap-1.5 font-dm-sans font-normal text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] tracking-[0.08px] sm:tracking-normal text-[#131A33]'
			>
				{block.items.map((item) => (
					<li key={item} className='text-pretty'>
						{item}
					</li>
				))}
			</ul>
		)
	}

	if (block.type === 'ordered-list') {
		return (
			<ol
				key={key}
				className='list-decimal pl-5 sm:pl-6 flex flex-col gap-1.5 font-dm-sans font-normal text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] tracking-[0.08px] sm:tracking-normal text-[#131A33]'
			>
				{block.items.map((item) => (
					<li key={item} className='text-pretty'>
						{item}
					</li>
				))}
			</ol>
		)
	}

	return (
		<figure key={key} className='pt-2 sm:pt-4 flex flex-col gap-4 sm:gap-6'>
			<div className='relative w-full aspect-[3/2] rounded-[5px] sm:rounded-[12px] overflow-hidden bg-[#EAE5E7]'>
				<Image
					src={block.src}
					alt={block.alt}
					fill
					sizes='(min-width: 1024px) 706px, 94vw'
					className='object-cover object-center'
				/>
			</div>
			<figcaption className='font-dm-sans italic text-[12px] sm:text-[14px] leading-[1.48] tracking-[0.06px] sm:tracking-[0.07px] text-[#5A5C60] text-pretty'>
				{block.caption}
			</figcaption>
		</figure>
	)
}

const StoryDetailPage: React.FC<StoryDetailPageProps> = async ({ params }) => {
	const { locale: rawLocale, slug } = await params
	if (!isLocale(rawLocale)) {
		notFound()
	}

	const locale: Locale = rawLocale
	const dict = getDictionary(locale)
	const story = await getStoryBySlugFromCms(slug, locale)

	if (!story) {
		notFound()
	}

	const badgeLabel = getCategoryBadgeLabel(story.category, locale)
	const isPodcast = story.category === 'Podcast'
	const hasLexicalContent = Boolean(story.lexicalContent?.root?.children?.length)
	const hasRichContent = Boolean(story.richSections && story.richSections.length > 0)

	return (
		<article className='bg-[#FCF7F8] text-[#131A33] overflow-x-clip'>
			<JsonLd data={buildStorySchema(story, locale)} />
			<header className='relative overflow-hidden bg-[#131A33] text-[#FCF7F8]'>
				<div
					aria-hidden='true'
					className='pointer-events-none absolute inset-0 overflow-hidden'
				>
					<div className='relative max-w-[1512px] mx-auto h-full'>
						<img
							src='/images/news/detail-hero-ribbon-mobile.svg'
							alt=''
							width={393}
							height={743}
							className='lg:hidden absolute left-0 bottom-0 w-full h-auto max-w-none'
						/>
						<img
							src='/images/news/detail-hero-ribbon.svg'
							alt=''
							width={446}
							height={641}
							className='hidden lg:block absolute right-[-40px] bottom-[-110px] w-[400px] lg:w-[446px] h-auto max-w-none -rotate-180 -scale-x-100'
						/>
					</div>
				</div>

				<PageContainer className='relative z-10 pt-[124px] sm:pt-[127px] pb-4 sm:pb-12 lg:pb-[35px] min-h-[743px] sm:min-h-0 lg:min-h-[816px] flex flex-col justify-between lg:justify-end'>
					<div className='flex-1 lg:flex-none flex flex-col justify-between gap-7 sm:gap-8 lg:grid lg:grid-cols-12 lg:gap-12 lg:items-stretch'>
						<HeroEntrance
							delay={0.12}
							scaleFrom={0.97}
							className='order-2 lg:order-1 lg:col-span-5 xl:col-span-5'
						>
							<div className='relative mx-auto lg:mx-0 w-[277px] h-[306px] sm:w-[360px] sm:h-auto sm:aspect-[587/654] lg:w-full lg:max-w-[587px] rounded-[16px] overflow-hidden bg-[#1D284D]'>
								<Image
									src={story.image}
									alt={story.imageAlt}
									fill
									priority
									sizes='(min-width: 1280px) 587px, (min-width: 1024px) 42vw, (min-width: 640px) 360px, 277px'
									className='object-cover object-center'
								/>
							</div>
						</HeroEntrance>

						<div className='contents lg:flex lg:order-2 lg:col-span-7 xl:col-span-6 xl:col-start-7 min-w-0 lg:flex-col lg:justify-between lg:gap-10 lg:min-h-[654px] lg:pt-[52px]'>
							<HeroEntrance
								delay={0.04}
								className='order-1 lg:order-none flex flex-col items-center lg:items-start gap-5 sm:gap-8 lg:gap-[72px]'
							>
								<span className='hidden lg:inline-flex items-center justify-center min-w-[101px] h-[35px] px-5 rounded-[20px] border-[1.25px] border-[#FCF7F8] font-signika font-light text-[16px] leading-none text-[#FCF7F8]'>
									{badgeLabel}
								</span>

								<h1 className='pt-4 sm:pt-2 lg:pt-0 max-w-[353px] sm:max-w-[560px] text-center lg:text-left font-signika font-light text-[40px] min-[390px]:text-[48px] sm:text-[56px] xl:text-[72px] leading-[1.16] lg:leading-[1.11] tracking-[-0.01em] text-[#FCF7F8] text-balance'>
									{story.title}
								</h1>

								{isPodcast && story.youtubeUrl && (
									<YataPillButton
										href={story.youtubeUrl}
										external
										label={dict.news.watchOnYoutube}
										variant='sky-light'
										size='md'
										ariaLabel={dict.news.watchOnYoutubeAriaLabel}
									/>
								)}
							</HeroEntrance>

							<HeroEntrance
								delay={0.16}
								yOffset={10}
								className='order-3 lg:order-none text-center lg:text-left'
							>
								<p className='font-dm-sans text-[14px] leading-[32px] text-[#FCF7F8]'>
									<span>
										{dict.news.writtenByPrefix} {story.author}
									</span>
									<span aria-hidden='true' className='font-semibold'>
										{' '}
										•{' '}
									</span>
									<time dateTime={story.isoDate}>{story.shortDate ?? story.date}</time>
								</p>
							</HeroEntrance>
						</div>
					</div>
				</PageContainer>
			</header>

			<PageContainer className='pt-14 sm:pt-16 lg:pt-[40px] pb-16 sm:pb-24 lg:pb-[128px]'>
				<div className='grid grid-cols-1 lg:grid-cols-12 gap-11 lg:gap-8 items-start'>
					<aside
						aria-label={dict.news.backAsideAriaLabel}
						className='order-last lg:order-none lg:col-span-3 lg:sticky lg:top-[120px]'
					>
						<YataPillButton
							href={localizePath('/news-stories', locale)}
							label={dict.news.backLabel}
							variant='plum'
							size='sm'
							fullWidthOnMobile
							ariaLabel={dict.news.backAriaLabel}
						/>
					</aside>

					<div className='lg:col-span-6 lg:col-start-4 min-w-0 w-full max-w-[706px] lg:pt-[56px] flex flex-col gap-11 sm:gap-16'>
						{hasLexicalContent && story.lexicalContent ? (
							<>
								<div className='font-dm-sans text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] text-[#131A33] flex flex-col gap-5 [&_h2]:font-signika [&_h2]:font-normal [&_h2]:text-[32px] [&_h2]:sm:text-[36px] [&_h2]:leading-[1.2] [&_h2]:text-[#70095D] [&_h2]:pt-6 [&_h3]:font-dm-sans [&_h3]:font-semibold [&_h3]:text-[18px] [&_h3]:sm:text-[24px] [&_h3]:text-[#131A33]/75 [&_h3]:pt-3 [&_h4]:font-dm-sans [&_h4]:font-semibold [&_h4]:text-[17px] [&_h4]:sm:text-[20px] [&_h4]:text-[#131A33] [&_h4]:pt-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li.list-item-checkbox]:flex [&_li.list-item-checkbox]:items-start [&_li.list-item-checkbox]:gap-2.5 [&_blockquote]:border-l-4 [&_blockquote]:border-[#9C3B7E] [&_blockquote]:bg-[#FCE7F3]/35 [&_blockquote]:px-5 [&_blockquote]:py-3.5 [&_blockquote]:rounded-r-[14px] [&_blockquote]:italic [&_blockquote]:text-[#131A33]/90 [&_hr]:border-t [&_hr]:border-[#131A33]/20 [&_hr]:my-3 [&_picture]:block [&_img]:w-full [&_img]:h-auto [&_img]:rounded-[20px] [&_img]:my-2 [&_.lexical-table-container]:overflow-x-auto [&_.lexical-table]:w-full [&_.lexical-table]:border-collapse [&_.lexical-table_th]:bg-[#131A33]/5 [&_.lexical-table_th]:font-semibold [&_.lexical-table_th]:text-left [&_.lexical-table_td]:border [&_.lexical-table_td]:border-[#131A33]/20 [&_.lexical-table_th]:border [&_.lexical-table_th]:border-[#131A33]/20 [&_.lexical-table_th]:px-3.5 [&_.lexical-table_th]:py-2.5 [&_.lexical-table_td]:px-3.5 [&_.lexical-table_td]:py-2.5 [&_a]:font-semibold [&_a]:text-[#25639A] [&_a]:underline [&_a]:underline-offset-2 [&_a]:hover:text-[#70095D] [&_strong]:font-bold'>
									<RichText
										data={
											story.lexicalContent as Parameters<typeof RichText>[0]['data']
										}
										converters={yataLexicalConverters}
									/>
								</div>

								{story.references && story.references.length > 0 && (
									<section
										aria-labelledby='section-references'
										className='border-t border-[#131A33]/20 pt-9 sm:pt-12 flex flex-col gap-7 sm:gap-10'
									>
										<h2
											id='section-references'
											className='font-signika font-normal text-[32px] sm:text-[36px] leading-[1.2] tracking-[0.16px] sm:tracking-[0.18px] text-[#70095D]'
										>
											{dict.news.referencesHeading}
										</h2>

										<ul className='flex flex-col gap-6 font-dm-sans text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] tracking-[0.08px] sm:tracking-normal text-[#131A33]'>
											{story.references.map((ref) => (
												<li key={ref.id} className='flex flex-col text-pretty'>
													<span>{ref.citationPrefix}</span>
													<span>
														<em className='italic'>{ref.italicTitle}</em>
														{ref.journalBold && (
															<>
																{' '}
																<strong className='font-bold'>{ref.journalBold}</strong>
															</>
														)}
														{ref.journalSuffix}
													</span>
													<a
														href={ref.url}
														target='_blank'
														rel='noopener noreferrer'
														tabIndex={0}
														className='text-[#25639A] underline underline-offset-2 break-all [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#70095D] transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#131A33] rounded self-start'
													>
														{ref.url}
													</a>
												</li>
											))}
										</ul>
									</section>
								)}
							</>
						) : hasRichContent ? (
							<>
								{story.introBlocks && story.introBlocks.length > 0 && (
									<div className='flex flex-col gap-6'>
										{story.introBlocks.map((block, index) =>
											renderStoryBlock(block, `intro-${index}`)
										)}
									</div>
								)}

								{story.richSections?.map((section) => (
									<section
										key={section.id}
										aria-labelledby={`section-${section.id}`}
										className='border-t border-[#131A33]/20 pt-9 sm:pt-12 flex flex-col gap-7 sm:gap-10'
									>
										<h2
											id={`section-${section.id}`}
											className='font-signika font-normal text-[32px] sm:text-[36px] leading-[1.2] tracking-[0.16px] sm:tracking-[0.18px] text-[#70095D]'
										>
											{section.heading}
										</h2>

										<div className='flex flex-col gap-6'>
											{section.blocks.map((block, blockIndex) =>
												renderStoryBlock(block, `${section.id}-${blockIndex}`)
											)}
										</div>
									</section>
								))}

								{story.references && story.references.length > 0 && (
									<section
										aria-labelledby='section-references'
										className='border-t border-[#131A33]/20 pt-9 sm:pt-12 flex flex-col gap-7 sm:gap-10'
									>
										<h2
											id='section-references'
											className='font-signika font-normal text-[32px] sm:text-[36px] leading-[1.2] tracking-[0.16px] sm:tracking-[0.18px] text-[#70095D]'
										>
											{dict.news.referencesHeading}
										</h2>

										<ul className='flex flex-col gap-6 font-dm-sans text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] tracking-[0.08px] sm:tracking-normal text-[#131A33]'>
											{story.references.map((ref) => (
												<li key={ref.id} className='flex flex-col text-pretty'>
													<span>{ref.citationPrefix}</span>
													<span>
														<em className='italic'>{ref.italicTitle}</em>
														{ref.journalBold && (
															<>
																{' '}
																<strong className='font-bold'>{ref.journalBold}</strong>
															</>
														)}
														{ref.journalSuffix}
													</span>
													<a
														href={ref.url}
														target='_blank'
														rel='noopener noreferrer'
														tabIndex={0}
														className='text-[#25639A] underline underline-offset-2 break-all [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#70095D] transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#131A33] rounded self-start'
													>
														{ref.url}
													</a>
												</li>
											))}
										</ul>
									</section>
								)}
							</>
						) : (
							<>
								<div className='flex flex-col gap-6'>
									<p className='font-dm-sans font-medium text-[18px] sm:text-[21px] leading-[1.5] text-[#131A33] text-pretty'>
										{story.excerpt}
									</p>
									{story.contentParagraphs.map((paragraph, index) => (
										<p
											key={`para-${index}`}
											className='font-dm-sans font-normal text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] tracking-[0.08px] sm:tracking-normal text-[#131A33] text-pretty'
										>
											{paragraph}
										</p>
									))}
								</div>

								{story.keyTakeaways && story.keyTakeaways.length > 0 && (
									<section
										aria-labelledby='section-key-takeaways'
										className='border-t border-[#131A33]/20 pt-9 sm:pt-12 flex flex-col gap-7 sm:gap-8'
									>
										<h2
											id='section-key-takeaways'
											className='font-signika font-normal text-[32px] sm:text-[36px] leading-[1.2] tracking-[0.16px] sm:tracking-[0.18px] text-[#70095D]'
										>
											{dict.news.keyTakeawaysHeading}
										</h2>
										<ul className='list-disc pl-5 sm:pl-6 flex flex-col gap-2.5 font-dm-sans text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] tracking-[0.08px] sm:tracking-normal text-[#131A33]'>
											{story.keyTakeaways.map((point) => (
												<li key={point} className='text-pretty'>
													{point}
												</li>
											))}
										</ul>
									</section>
								)}
							</>
						)}
					</div>
				</div>
			</PageContainer>
		</article>
	)
}

export default StoryDetailPage
