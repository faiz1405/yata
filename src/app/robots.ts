import type { MetadataRoute } from 'next'
import { isIndexingEnabled, SITE_URL } from '@/lib/seo'

const robots = (): MetadataRoute.Robots => {
	if (!isIndexingEnabled()) {
		return {
			rules: [
				{
					userAgent: '*',
					disallow: '/',
				},
			],
		}
	}

	return {
		rules: [
			{
				userAgent: '*',
				allow: '/',
				disallow: ['/admin', '/admin/', '/api', '/api/'],
			},
		],
		sitemap: `${SITE_URL}/sitemap.xml`,
	}
}

export default robots
