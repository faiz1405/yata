import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

const robots = (): MetadataRoute.Robots => {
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
