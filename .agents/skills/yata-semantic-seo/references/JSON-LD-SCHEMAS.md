# JSON-LD Structured Data, Entity Graph & GEO Reference

Verified against Next.js `16.4.5` bundled guide (`node_modules/next/dist/docs/01-app/02-guides/json-ld.md`).

## 1. Safe `<JsonLd />` Server Component Helper

Always render JSON-LD with a **native `<script>` tag** (NOT `next/script`) and sanitize `<` to `\u003c` to prevent XSS breakout attacks when rendering CMS-managed strings:

```tsx
import React from 'react'

export interface JsonLdProps {
	data: Record<string, unknown>
}

export const JsonLd: React.FC<JsonLdProps> = ({ data }) => {
	const safeJson = JSON.stringify(data).replace(/</g, '\\u003c')

	return (
		<script
			type='application/ld+json'
			dangerouslySetInnerHTML={{ __html: safeJson }}
		/>
	)
}
```

## 2. Connected `@graph` Entity Architecture for YATA

Use stable `@id` URIs so Google Knowledge Graph and AI search engines connect YATA's organization identity, website, clinical partner (Jakarta Behavior Center), programs, and publications into one coherent graph.

### A. Global / Homepage (`NGO` + `WebSite`)

```ts
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

const organizationGraph = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'NGO',
			'@id': `${SITE_URL}/#organization`,
			name: 'Yayasan YATA Indonesia',
			alternateName: 'YATA',
			url: SITE_URL,
			email: 'hello@yatafoundation.org',
			telephone: '+62-21-719-4820',
			address: {
				'@type': 'PostalAddress',
				streetAddress: 'Jl. Kemang Timur Raya No. 48, Bangka, Mampang Prapatan',
				addressLocality: 'Jakarta Selatan',
				addressRegion: 'DKI Jakarta',
				postalCode: '12730',
				addressCountry: 'ID',
			},
			sameAs: [
				'https://youtube.com',
				'https://instagram.com',
				'https://linkedin.com',
			],
		},
		{
			'@type': 'WebSite',
			'@id': `${SITE_URL}/#website`,
			url: SITE_URL,
			name: 'YATA',
			publisher: { '@id': `${SITE_URL}/#organization` },
		},
	],
}
```

### B. Breadcrumbs (`BreadcrumbList`) — Every Sub-Page

Always keep `itemListElement` synchronized 1-to-1 with the visible `<nav aria-label='Breadcrumb'>`:

```ts
const buildBreadcrumbSchema = (
	items: Array<{ name: string; path: string }>
) => ({
	'@context': 'https://schema.org',
	'@type': 'BreadcrumbList',
	itemListElement: items.map((item, index) => ({
		'@type': 'ListItem',
		position: index + 1,
		name: item.name,
		item: `${SITE_URL}${item.path}`,
	})),
})
```

### C. Program Sub-Pages (`/what-we-do/[slug]`)

Use `Service` (or `EducationalOccupationalProgram` for training cohorts) linked to `provider: { '@id': '${SITE_URL}/#organization' }`:

```ts
const programSchema = {
	'@context': 'https://schema.org',
	'@type': 'Service',
	'@id': `${SITE_URL}/what-we-do/${program.slug}#service`,
	name: program.title,
	description: program.shortSummary,
	provider: { '@id': `${SITE_URL}/#organization` },
	audience: {
		'@type': 'Audience',
		audienceType: program.audience,
	},
	areaServed: {
		'@type': 'City',
		name: 'Jakarta',
	},
}
```

### D. News, Stories & Insights (`/news-stories/[slug]`)

- Written articles (`News`, `Stories`, `Insights`) -> `BlogPosting` (or `Article`):
  - Required/recommended fields: `headline`, `description`, `image` (absolute URL), `datePublished` (ISO 8601), `dateModified`, `author` (`Person` or `Organization`), `publisher` (`@id: .../#organization`), `mainEntityOfPage`.
- YouTube Podcast episodes (`Podcast`) -> `PodcastEpisode` + `associatedMedia` (`VideoObject`):
  - Include `episodeNumber`, `name`, `description`, `timeRequired` / `duration` (ISO 8601, e.g., `PT42M`), `url` (YouTube link), `partOfSeries` (`PodcastSeries`).

### E. Contact Us (`/contact`)

Use `ContactPage` referencing `mainEntity: { '@id': '${SITE_URL}/#organization' }` and `contactPoint` entries for `Collab`, `Sponsor`, and `Join` desks.

## 3. GEO (Generative Engine Optimization) & Core Web Vitals

1. **Zero Client-Only Content Gating**: Render all primary editorial text, program modules, takeaways, and contact options in SSR/SSG HTML. Use Client Components (`'use client'`) only for interactivity (tabs, filters, form inputs, `motion/react` wrappers).
2. **Clear Entity Attribution**: Mention full entity names cleanly on first reference (`Yayasan YATA Indonesia`, `Jakarta Behavior Center (JBC)`, `Jakarta Selatan`) so AI answer engines resolve ambiguity accurately.
3. **LCP-Safe Motion**:
   - Mark above-the-fold Hero `<Image>` with `priority` and accurate `sizes='100vw'`.
   - Keep Hero headline animations subtle and fast—never delay `<h1>` visibility behind heavy scroll triggers or multi-second loaders.
4. **Validation Tools**:
   - Validate rendered JSON-LD with Google Rich Results Test and Schema Markup Validator after deploying to a preview URL.
