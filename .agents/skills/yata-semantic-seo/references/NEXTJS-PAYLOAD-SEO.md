# Next.js 16.4.5 & Payload CMS 3.93 SEO Reference

Verified against Next.js `16.4.5` bundled docs (`14-metadata-and-og-images.md`) and this repository's 95% Local API / 5% REST / 0% GraphQL architecture.

## 1. Root Layout Metadata (`src/app/(frontend)/layout.tsx`)

Always configure `metadataBase` so relative `alternates.canonical` and Open Graph image paths resolve to absolute URLs at build/request time:

```ts
import type { Metadata } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: 'YATA — Inclusive Family & Community Education Foundation',
		template: '%s | YATA',
	},
	description:
		'Yayasan YATA Indonesia equips parents, teachers, and neighborhoods alongside clinical partner Jakarta Behavior Center (JBC).',
	alternates: {
		canonical: '/',
	},
	openGraph: {
		type: 'website',
		locale: 'en_US',
		url: '/',
		siteName: 'YATA',
		images: [
			{
				url: '/images/hero-home.jpg',
				width: 1600,
				height: 900,
				alt: 'Yayasan YATA Indonesia community gathering',
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
	},
	robots: {
		index: true,
		follow: true,
	},
}
```

## 2. Deduplicating Payload Local API Queries with `React.cache()`

When a dynamic page (`[slug]/page.tsx`) fetches from Payload CMS in both `generateMetadata()` and the page component, wrap the Local API query in `cache()` from `'react'` so Postgres is queried **once** per request:

```ts
import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'

export const getProgramCached = cache(async (slug: string) => {
	const payload = await getPayload({ config })
	const { docs } = await payload.find({
		collection: 'programs',
		where: { slug: { equals: slug } },
		depth: 1,
		limit: 1,
	})
	return docs[0] ?? null
})
```

### Dynamic Route `generateMetadata` (Next.js 16 Async `params`)

```ts
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

interface PageProps {
	params: Promise<{ slug: string }>
}

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
	const { slug } = await params
	const program = await getProgramCached(slug)

	if (!program) {
		return {
			title: 'Program Not Found',
			robots: { index: false, follow: false },
		}
	}

	const title = program.meta?.title || program.title
	const description = program.meta?.description || program.shortSummary

	return {
		title,
		description,
		alternates: {
			canonical: `/what-we-do/${program.slug}`,
		},
		openGraph: {
			title,
			description,
			url: `/what-we-do/${program.slug}`,
			type: 'article',
		},
	}
}
```

- Always call `notFound()` in the page component when no document matches so Next.js returns HTTP `404` instead of a soft-404 page.
- Never call `fetch('/api/...')` inside `generateMetadata()`, `sitemap.ts`, or Server Components—always use `getPayload({ config })`.

## 3. `src/app/robots.ts` (Protect Payload Admin & API)

Place `robots.ts` at `src/app/robots.ts` so search engines never crawl Payload Admin or API endpoints:

```ts
import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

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
```

## 4. `src/app/sitemap.ts` (Static + Local API Dynamic URLs)

Place `sitemap.ts` at `src/app/sitemap.ts`:

```ts
import type { MetadataRoute } from 'next'
import { NEWS_STORIES, PROGRAMS } from '@/data/yata-data'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

const sitemap = (): MetadataRoute.Sitemap => {
	const now = new Date()

	const staticRoutes: MetadataRoute.Sitemap = [
		{ url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
		{ url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
		{ url: `${SITE_URL}/what-we-do`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
		{ url: `${SITE_URL}/news-stories`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
		{ url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
	]

	const programRoutes: MetadataRoute.Sitemap = PROGRAMS.map((program) => ({
		url: `${SITE_URL}/what-we-do/${program.slug}`,
		lastModified: now,
		changeFrequency: 'monthly',
		priority: 0.85,
	}))

	const storyRoutes: MetadataRoute.Sitemap = NEWS_STORIES.map((story) => ({
		url: `${SITE_URL}/news-stories/${story.slug}`,
		lastModified: now,
		changeFrequency: 'monthly',
		priority: 0.75,
	}))

	return [...staticRoutes, ...programRoutes, ...storyRoutes]
}

export default sitemap
```

*When migrating `PROGRAMS` and `NEWS_STORIES` to Postgres, make `sitemap` `async` and query `payload.find({ collection: '...', select: { slug: true, updatedAt: true }, limit: 1000 })` via the Payload Local API.*

## 5. Payload CMS 3.93 SEO Plugin Integration

When enabling CMS-editable SEO fields on collections (`Programs`, `Stories`, `Pages`):

- Install `@payloadcms/plugin-seo` pinned to the **exact same version** as `payload` (`3.93.0`). Always vet first with `npm install @payloadcms/plugin-seo@3.93.0 --dry-run --legacy-peer-deps=false`.
- Register `seoPlugin({ collections: ['programs', 'stories'], uploadsCollection: 'media', generateTitle, generateDescription })` in `src/payload.config.ts`.
- Run `npm run generate:types` and map `doc.meta?.title`, `doc.meta?.description`, and `doc.meta?.image` through a shared `buildPageMetadata()` helper with safe fallbacks to primary document fields.
- Exclude draft documents (`_status: { equals: 'published' }`) from `sitemap.ts` and public Local API queries when drafts/versions are enabled.
