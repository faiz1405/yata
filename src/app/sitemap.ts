import type { MetadataRoute } from 'next'
import { getPublishedStories } from '@/lib/payload-queries'
import { isIndexingEnabled, SITE_URL } from '@/lib/seo'

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
	if (!isIndexingEnabled()) {
		return []
	}

	const now = new Date()
	const stories = await getPublishedStories()

	const staticRoutes: MetadataRoute.Sitemap = [
		{
			url: `${SITE_URL}/`,
			lastModified: now,
			changeFrequency: 'weekly',
			priority: 1,
		},
		{
			url: `${SITE_URL}/about`,
			lastModified: now,
			changeFrequency: 'monthly',
			priority: 0.85,
		},
		{
			url: `${SITE_URL}/what-we-do`,
			lastModified: now,
			changeFrequency: 'weekly',
			priority: 0.9,
		},
		{
			url: `${SITE_URL}/news-stories`,
			lastModified: now,
			changeFrequency: 'weekly',
			priority: 0.85,
		},
		{
			url: `${SITE_URL}/contact`,
			lastModified: now,
			changeFrequency: 'monthly',
			priority: 0.75,
		},
	]

	const storyRoutes: MetadataRoute.Sitemap = stories.map((story) => ({
		url: `${SITE_URL}/news-stories/${story.slug}`,
		lastModified: story.isoDate ? new Date(story.isoDate) : now,
		changeFrequency: 'monthly',
		priority: 0.75,
	}))

	return [...staticRoutes, ...storyRoutes]
}

export default sitemap
