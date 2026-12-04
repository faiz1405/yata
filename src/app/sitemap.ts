import type { MetadataRoute } from 'next'
import { localizePath } from '@/i18n/config'
import { getPublishedStories } from '@/lib/payload-queries'
import { isIndexingEnabled, toAbsoluteUrl } from '@/lib/seo'

const buildMultilingualEntry = (
	path: string,
	lastModified: Date,
	changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'],
	priority: number
): MetadataRoute.Sitemap => {
	const idUrl = toAbsoluteUrl(localizePath(path, 'id'))
	const enUrl = toAbsoluteUrl(localizePath(path, 'en'))
	const alternates = {
		languages: {
			id: idUrl,
			en: enUrl,
		},
	}

	return [
		{
			url: idUrl,
			lastModified,
			changeFrequency,
			priority,
			alternates,
		},
		{
			url: enUrl,
			lastModified,
			changeFrequency,
			priority: Math.max(0.5, Number((priority - 0.05).toFixed(2))),
			alternates,
		},
	]
}

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
	if (!isIndexingEnabled()) {
		return []
	}

	const now = new Date()
	const stories = await getPublishedStories('id')

	const staticRoutes: MetadataRoute.Sitemap = [
		...buildMultilingualEntry('/', now, 'weekly', 1),
		...buildMultilingualEntry('/about', now, 'monthly', 0.85),
		...buildMultilingualEntry('/what-we-do', now, 'weekly', 0.9),
		...buildMultilingualEntry('/news-stories', now, 'weekly', 0.85),
		...buildMultilingualEntry('/contact', now, 'monthly', 0.75),
	]

	const storyRoutes: MetadataRoute.Sitemap = stories.flatMap((story) =>
		buildMultilingualEntry(
			`/news-stories/${story.slug}`,
			story.isoDate ? new Date(story.isoDate) : now,
			'monthly',
			0.75
		)
	)

	return [...staticRoutes, ...storyRoutes]
}

export default sitemap
