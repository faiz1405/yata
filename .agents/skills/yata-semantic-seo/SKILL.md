---
name: yata-semantic-seo
description: >-
  Modern semantic HTML5, technical SEO, structured data (JSON-LD), GEO/AI-search
  readability, and Core Web Vitals runbook tailored for Next.js 16.4.5 App Router,
  Payload CMS 3.93 (Local API), Tailwind v4, and Motion.dev. Use when building
  or auditing public pages, HTML structure, metadata, sitemaps, robots, or
  structured data in this repository.
---

# YATA Modern Semantic SEO & HTML Structure Runbook

Use this skill whenever designing, implementing, or auditing public pages under `src/app/(frontend)/` and `src/components/frontend/`, or configuring Next.js 16 metadata, `sitemap.ts`, `robots.ts`, and JSON-LD structured data.

## Recommended Model Split (Carbon · Neon · Hydrogen)

- **Carbon (`/plan`)**: URL taxonomy, canonical strategy, JSON-LD entity graph (`@id` links), and Payload SEO field schema design.
- **Neon**: Implementing semantic HTML5 refactors, `generateMetadata` with `React.cache()` + Payload Local API, `sitemap.ts`, `robots.ts`, and typed JSON-LD components.
- **Hydrogen**: Auditing heading hierarchies, `<time>` / `<dl>` / `alt` attributes, refining meta titles/descriptions, and running QA checks.

## 1. Five Core Pillars

1. **Semantic HTML5 & Heading Outline**
   - Enforce a single `<main id="main-content">`, clean landmark structure (`<header>`, `<nav>`, `<section>`, `<article>`, `<aside>`, `<footer>`), and **exactly one `<h1>` per page** (never use `<h1>` for navbar logos).
   - Never skip heading levels (`h1 -> h2 -> h3`); control visual sizing strictly with Tailwind utility classes.
   - Use micro-semantics where data has structure: `<article>`, `<time dateTime="YYYY-MM-DD">`, `<address>`, `<figure>` + `<figcaption>`, `<dl>/<dt>/<dd>`, and `<ol>` inside breadcrumb `<nav>`.
   - Full rules and templates: [references/SEMANTIC-HTML.md](./references/SEMANTIC-HTML.md).

2. **Next.js 16.4.5 Metadata, Crawling & Payload Sync**
   - Define `metadataBase` in `src/app/(frontend)/layout.tsx` so relative canonicals and Open Graph image URLs resolve reliably.
   - Deduplicate Payload Local API queries shared between `generateMetadata()` and `Page()` using React `cache()`.
   - Always `await params` and `await searchParams` in Next.js 16; call `notFound()` for missing slugs to prevent soft-404s.
   - Block `/admin` and `/api` in `src/app/robots.ts`; generate `src/app/sitemap.ts` via Payload Local API (or static data), never `fetch('/api/...')`.
   - Full patterns and `@payloadcms/plugin-seo` notes: [references/NEXTJS-PAYLOAD-SEO.md](./references/NEXTJS-PAYLOAD-SEO.md).

3. **Connected JSON-LD Entity Graph (XSS-Safe)**
   - Render JSON-LD with a native `<script type="application/ld+json">` tag inside Server Components (not `next/script`).
   - Always escape `<` to `\u003c` (`JSON.stringify(data).replace(/</g, '\\u003c')`) per Next.js 16 security guidance.
   - Link entities via stable `@id` URIs (`#organization`, `#website`, `#webpage`) covering `NGO`, `WebSite`, `BreadcrumbList`, `Service` / `EducationalOccupationalProgram`, `BlogPosting`, `VideoObject` / `PodcastEpisode`, and `ContactPage`.
   - Full schemas and helper code: [references/JSON-LD-SCHEMAS.md](./references/JSON-LD-SCHEMAS.md).

4. **GEO / AI-Search Readability**
   - Render all primary headings, summaries, program facts, and article prose in SSR/SSG HTML—never hide core content behind client-only `useEffect` fetches.
   - Lead each page and section with clear, direct factual prose (who, what, where, for whom) backed by semantic lists and `<dl>` key-value specs.

5. **Core Web Vitals & Motion.dev Guardrails**
   - Above-the-fold Hero `<Image>` MUST set `priority` and accurate `sizes` to protect LCP.
   - Never gate critical above-the-fold `<h1>` text behind slow opacity-0 delays or client-only hydration spinners; keep initial hero motion crisp (`<= 0.75s`) and honor `<MotionConfig reducedMotion='user'>`.
   - Always give images explicit dimensions or aspect-ratio wrappers (`fill` + `aspect-*`) and load Google Fonts with `display: 'swap'` to keep CLS at `0`.

## 2. Quick Pre-Commit SEO Checklist

- [ ] Exactly one `<h1>` per page; no skipped heading levels (`h1 -> h2 -> h3`).
- [ ] Single `<main>`, unique `aria-label` on every `<nav>`, `<ol>` for breadcrumbs, `<time dateTime>` on dates.
- [ ] All primary links use `<Link href>` or `<a href>` (zero `<div onClick>` navigation) with descriptive text or `aria-label`.
- [ ] `metadataBase`, unique `title` (50–60 chars), `description` (140–160 chars), `alternates.canonical`, `openGraph`, and `twitter` configured.
- [ ] `src/app/robots.ts` disallows `/admin` and `/api`; `src/app/sitemap.ts` includes all public static + dynamic routes.
- [ ] JSON-LD uses native `<script type="application/ld+json">` with `.replace(/</g, '\\u003c')` escaping.
- [ ] Hero image uses `priority` + `sizes`; zero `fetch('/api/...')` in Server Components; `npx tsc --noEmit` passes.
