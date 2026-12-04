# YATA Static Frontend Slicing Roadmap

- **Status**: Completed (Phase 0–5 Static FE + Phase 6 Payload CMS 3.93, Admin UI Redesign, Staging Docker VPS, `noindex` Preview & Production VPS Runbook Completed)
- **Scope**: Static Frontend (`src/app/(frontend)/`, `src/components/frontend/`, `src/data/yata-data.ts`, `public/images/`)
- **Figma Source**: `https://www.figma.com/design/XcdfRXNlejl4Kuj6ouo8hc/Untitled` (Connected as `yusufnurfaizip05@gmail.com` — Header `1:619`, Footer `1:888`, Homepage `1:19`, Program & News Cards `1:1374`, Buttons `1:1243`, About Us `1:109`, What We Do `1:349` + `1:1519`, Kabar & Inspirasi `1:417`, Contact `1:489`, Detail News `1:553` sliced)
- **Active Skills**: [`yata-frontend-ui`](../../.agents/skills/yata-frontend-ui/SKILL.md), [`yata-responsive-design`](../../.agents/skills/yata-responsive-design/SKILL.md), [`yata-semantic-seo`](../../.agents/skills/yata-semantic-seo/SKILL.md), [`yata-qa-verify`](../../.agents/skills/yata-qa-verify/SKILL.md)

---

## 1. Current Codebase Audit Summary

- **Already Implemented (`[x]`)**:
  - 5 top-level static routes (`/` Homepage, `/about`, `/what-we-do`, `/news-stories`, `/contact`).
  - 5 dynamic SSG program sub-pages (`/what-we-do/[slug]` with `generateStaticParams` and `dynamicParams = false`).
  - 6 dynamic SSG story/podcast detail pages (`/news-stories/[slug]` with `generateStaticParams` and `dynamicParams = false`).
  - Tailwind v4 `@theme inline` + `@layer base` tokens in `src/app/(frontend)/styles.css`, Google Fonts (`Fraunces`, `Plus_Jakarta_Sans`, `JetBrains_Mono`), and `motion` (`^14.14.0`) primitives.
  - 8 local editorial images under `public/images/` allowed via `next.config.ts` `images.localPatterns`.
- **Concrete Gaps Identified for Slicing Polish (`[ ]`)**:
  - `src/components/frontend/ui/` does not exist yet (pill buttons, section headers, and badges are repeated across pages).
  - `src/app/(frontend)/layout.tsx` lacks `metadataBase`, `openGraph`, `twitter`, `alternates.canonical`, skip-to-main-content link, `id='main-content'`, and global `NGO` + `WebSite` JSON-LD.
  - `src/app/robots.ts` and `src/app/sitemap.ts` are not created yet.
  - `ParallaxHeroBanner` uses `vh` instead of `svh` and renders breadcrumbs with `<React.Fragment>` instead of semantic `<ol><li>`.
  - `HomeProgramsIndex` hides the preview image below `lg` without an inline mobile thumbnail fallback.
  - Story dates render as `<span>` instead of `<time dateTime='YYYY-MM-DD'>`, and program specs/metrics can use semantic `<dl>/<dt>/<dd>`.
  - `tests/e2e/frontend.e2e.spec.ts` still checks the old `Payload Blank Template` title/heading.

---

## 2. Route & Architecture Map

| Sitemap Column | Route(s) | Page File | Support CTA? |
| :--- | :--- | :--- | :---: |
| **Homepage** | `/` | `src/app/(frontend)/page.tsx` | Yes |
| **About Us** | `/about` | `src/app/(frontend)/about/page.tsx` | Yes |
| **What We Do** | `/what-we-do` | `src/app/(frontend)/what-we-do/page.tsx` | Yes |
| **Sub-page Programs (5)** | `/what-we-do/[slug]` | `src/app/(frontend)/what-we-do/[slug]/page.tsx` | Yes |
| **News & Stories** | `/news-stories` & `/news-stories/[slug]` | `src/app/(frontend)/news-stories/**/page.tsx` | Yes |
| **Contact Us** | `/contact` (`Collab`, `Sponsor`, `Join`) | `src/app/(frontend)/contact/page.tsx` | **No** (per sitemap) |

---

## 3. Phased Slicing Roadmap Checklist

### Phase 0 — Foundation, Tokens & Figma Sync
- [x] `[Neon]` Configure Tailwind v4 tokens (`@theme inline` + `@layer base`) in `src/app/(frontend)/styles.css`
- [x] `[Neon]` Configure `Fraunces`, `Plus_Jakarta_Sans`, `JetBrains_Mono` in `src/app/(frontend)/layout.tsx`
- [x] `[Neon]` Install `motion` (`^14.14.0`) and mount `<MotionProvider>` (`reducedMotion='user'`)
- [x] `[Neon]` Allow `/images/**` in `next.config.ts` `images.localPatterns` and generate 8 local `.jpg` assets in `public/images/`
- [x] `[Carbon]` *(When Figma URL is shared)* Run `figma-design-to-code` (`get_design_context` + `get_variable_defs`) to map final Figma tokens, typography scale, spacing, and real brand assets

### Phase 1 — Reusable UI Primitives (`src/components/frontend/ui/`)
- [x] `[Neon]` Create `src/components/frontend/ui/yata-logo.tsx` using official Figma SVG layers (`color` variant for Header & `white` variant for Footer)
- [x] `[Neon]` Slice `SiteHeader` (`node-id=1:619`) with `Signika` font, 3 Indonesian nav links (`Tentang Kami`, `Upaya Kami`, `Kabar & Inspirasi`), active/hover underline (Variants 2–4), static-text `Hubungi Kami` CTA with right-side `40×40` sparkle KV badge reveal on hover, and accessible mobile drawer
- [x] `[Neon]` Slice `SiteFooter` (`node-id=1:888`) with `#131A33` navy background, decorative ribbon SVG, `Signika` Light `#7FD7F7` headline, 2-column `DM Sans` links (`#A0E2FA` active/hover), `#9C3B7E` `Dukung Kami` CTA + sparkle badge, white monochrome `YataLogo`, and `Copyright 2026`
- [x] `[Neon]` Add accessible skip-to-main-content link + `id='main-content'` on `<main>` in `src/app/(frontend)/layout.tsx`
- [x] `[Neon]` Upgrade `src/components/frontend/ui/yata-pill-button.tsx` & add `src/components/frontend/ui/yata-scroll-arrow-button.tsx` (`node-id=1:1243`: 4 Figma color/hover variants `plum`, `sky-navy`, `sky-light`, `navy`, 3 sizes `sm/md/lg`, external/button modes, static text, `active:scale-[0.97]`, fine-pointer hover gating, and `SCROLL_Right` arrow button)
- [x] `[Neon]` Add `YataLogo` `dark` variant & light-hero `SiteHeader` theme for `/about` (`#A0E2FA` hero -> frosted `#FCF7F8` on scroll)
- [x] `[Neon]` Audit & fix `/review-animations` findings across `styles.css`, `site-header.tsx`, `site-footer.tsx`, `editorial-reveal.tsx`, `parallax-hero-banner.tsx`, `news-stories-browser.tsx`, and `contact-pathways.tsx`
- [x] `[Neon]` *(Superseded by Figma final design)* Legacy `button-link.tsx`, `section-header.tsx`, and `badge.tsx` (terracotta/sage/Fraunces baseline) replaced by `YataPillButton`, `YataScrollArrowButton`, `YataLogo`, and `YataNewsCard`
- [x] `[Neon]` Create `src/components/frontend/ui/json-ld.tsx` (XSS-safe native `<script type='application/ld+json'>` with `.replace(/</g, '\\u003c')`)

### Phase 2 — Page-by-Page Static FE Slicing & Refactor
- [x] `[Neon]` Baseline Homepage (`src/app/(frontend)/page.tsx`): Hero Banner, About YATA, Programs Provided (`01–05`), News/Stories/Insights, Link to JBC, CTA to Support
- [x] `[Neon]` Baseline About Us (`src/app/(frontend)/about/page.tsx`): Hero Banner, History of YATA & YATA Values, Vision & Mission, Organization Members, Link to JBC, CTA to Support
- [x] `[Neon]` Baseline What We Do & 5 Program Sub-pages (`src/app/(frontend)/what-we-do/**`)
- [x] `[Neon]` Baseline News & Stories + Detail pages (`src/app/(frontend)/news-stories/**`)
- [x] `[Neon]` Baseline Contact Us (`src/app/(frontend)/contact/page.tsx`) with `<Suspense>`-wrapped `Collab` / `Sponsor` / `Join` pathways (no `<SupportCta />`)
- [x] `[Neon]` Refactor all active public routes (`/` , `/about`, `/what-we-do`, `/news-stories`, `/news-stories/[slug]`, `/contact`) to compose reusable `src/components/frontend/ui/`, `layout/`, `sections/`, and `motion/` primitives
- [x] `[Neon]` Slice Figma Homepage (`node-id=1:19`) + Program Kami & News Card (`node-id=1:1374`): `HomeHeroSection`, `HomeAboutSection`, `HomeProgramSection` (5 tilted interactive cards + Variant2 navy hover overlay), `HomeNewsSection` (3 plum-to-sky interactive cards), and local assets in `public/images/home/`
- [x] `[Neon]` Slice Figma About Us (`node-id=1:109`): `AboutHeroSection`, `AboutHistorySection`, `AboutValuesSection` (6 tilted value cards + `YataScrollArrowButton`), `AboutMissionSection` (composite banner + 3 mission columns), `AboutTeamSection` (4 member cards), updated `JbcPartnerSection` (`Kunjungi Kami` navy CTA + JBC logo), and 16 local assets in `public/images/about/`
- [x] `[Neon]` Slice Figma What We Do (`node-id=1:349` & `1:1519`): `WhatWeDoHeroSection` (`#70095D` + masked ribbon SVG), `WhatWeDoProgramsSection` (3+2 tilted cards with navy Variant2 hover details & sparkle bullets), `WhatWeDoMerchandiseSection` (interactive `#9C3B7E -> #5398D3` banner + synced `YataPillButton`), and 14 local assets in `public/images/what-we-do/`
- [x] `[Neon]` Slice Figma Kabar & Inspirasi (`node-id=1:417`): extracted reusable `YataNewsCard` (shared by `HomeNewsSection` & `NewsStoriesBrowser`), `NewsHeroSection` (`#131A33` + masked ribbon SVG), filter pills (`Semua`, `Artikel`, `Acara`), 3-col grid (6/page), circular `#5398D3`/`#D9D9D9` pagination, and local assets in `public/images/news/`
- [x] `[Neon]` Slice Figma Hubungi Kami (`node-id=1:489`): light-hero `SiteHeader` theme on `/contact`, `ContactHeroSection` (`#FCF7F8` + masked ribbon SVG + semantic `<address>`), `ContactFormSection` (`#70095D` + `form-ribbon.svg` + pill inputs `#6E3762` / `#A0E2FA` + `YataPillButton` `Kirim`), and local assets in `public/images/contact/`
- [x] `[Neon]` Slice Figma Detail News (`node-id=1:553`): `#131A33` split hero (left `587×654` photo + right category pill, `72px` title, `Ditulis Oleh • <time>`, `detail-hero-ribbon.svg`), sticky `Balik` `YataPillButton`, rich editorial renderer (`#70095D` H2, muted H3, inline plum highlights & sky links, workshop figure, References) populated for SIGAB Bantul + fallback for all other entries

### Phase 3 — Modern Semantic SEO & Structured Data (`yata-semantic-seo`)
- [x] `[Neon]` Remove unused `/what-we-do/[slug]` sub-route & update Homepage/Upaya Kami program cards to `/what-we-do#<slug>` + accessible interactive preview
- [x] `[Neon]` Add `metadataBase`, `alternates.canonical`, `openGraph`, `twitter`, and `robots` to `src/app/(frontend)/layout.tsx` and per-route `metadata` / `generateMetadata` (`src/lib/seo.ts`)
- [x] `[Neon]` Create `src/app/robots.ts` (allow `/`, disallow `/admin`, `/admin/`, `/api`, `/api/`, point to `/sitemap.xml`)
- [x] `[Neon]` Create `src/app/sitemap.ts` (all 5 main routes + active `/news-stories/[slug]` routes from `NEWS_STORIES`)
- [x] `[Neon]` Add ISO dates (`isoDate: 'YYYY-MM-DD'`) & `shortDate` in `src/data/yata-data.ts` and render `<time dateTime={story.isoDate}>` in `YataNewsCard` and `news-stories/[slug]/page.tsx`
- [x] `[Neon]` Mount connected `@graph` `<JsonLd />` across routes (`NGO` + `WebSite`, `AboutPage`, `CollectionPage`/`Service`, `BlogPosting`, `PodcastEpisode`/`VideoObject`, `ContactPage`, `BreadcrumbList`)

### Phase 4 — Responsive Mobile Figma Slicing, Motion & Cleanup (`yata-responsive-design`)
- [x] `[Neon]` Slice Mobile Header & Full-Screen Drawer (`node-id=18:2770`) with sparkle icon crossfade/spin & `clipPath` curtain animation
- [x] `[Neon]` Slice Mobile Homepage (`18:1030`), Mobile About (`18:1233`), Mobile What We Do (`18:1595`), Mobile News (`18:1762`), Mobile Contact (`18:2226`), and Mobile Detail News (`18:2039`)
- [x] `[Neon]` Remove unused legacy fonts (`Fraunces`, `Plus_Jakarta_Sans`, `JetBrains_Mono`), add `DM_Sans` weight `600`, remove unused legacy components (`support-cta`, `parallax-hero-banner`, `contact-pathways`, `icons`), and set emblem-only SVG favicon (`src/app/icon.svg` + `public/favicon.svg`)
- [x] `[Neon]` Remove carousel arrow buttons in `HomeProgramSection`, disable card click redirect across all devices (in-card toggle only), add Emil-aligned `HeroEntrance` + `StaggerList`/`StaggerItem` animations, and integrate `Lenis` smooth scroll (`SmoothScrollProvider`)
- [x] `[Hydrogen]` Verify `h-dvh overflow-y-auto` + `data-lenis-prevent` on mobile drawer in `SiteHeader`

### Phase 5 — Verification, Build & E2E QA (`yata-qa-verify`)
- [x] `[Neon]` Update `tests/e2e/frontend.e2e.spec.ts` to assert YATA routes, non-redirecting program cards + `Escape` close, mobile drawer, WAI-ARIA `ArrowRight` tab nav, contact form validation, and zero horizontal overflow across `375px`, `430px`, `768px`, `1024px`, and `1440px`
- [x] `[Hydrogen]` Run `npx tsc --noEmit` (exited `0`)
- [x] `[Hydrogen]` Run `npm run build` (`14/14` static/SSG routes + `/icon.svg`, `/robots.txt`, `/sitemap.xml` compiled cleanly)
- [x] `[Hydrogen]` Run Playwright E2E (`frontend.e2e.spec.ts` `4/4 passed` + `admin.e2e.spec.ts` `3/3 passed`)
- [x] `[Carbon]` Resolve confirmed QA findings (Vercel `SITE_URL` fallback & homepage title, WAI-ARIA Tabs & program card triggers, dialog focus trap & `inert`, WCAG AA contrast `#25639A`/`#131A33`/`#5A5C60`, contact `aria-invalid`, Merchandise CTA query param, dead-code cleanup)
- [x] `[Carbon]` Deploy preview statis ke Vercel (`https://vercel.com/faiz1405s-projects/yata`) dan full-stack Docker VPS Staging (`https://yata.preview-staging.my.id`) dengan proteksi preview `noindex` + panduan production VPS (`docs/deployment-production-vps.md` & `.pdf`)

### Phase 6 — Payload CMS 3.93, Admin UI Redesign & Docker VPS (Completed)
- [x] `[Neon]` Implementasi koleksi Payload CMS (`Stories`, `Programs`, `TeamMembers`, `ContactSubmissions`, `Media`, `Users`) + Global (`SiteSettings`), Local API queries (`src/lib/payload-queries.ts` dengan fallback static data), dan Server Action form kontak (`src/app/(frontend)/contact/actions.ts`)
- [x] `[Neon]` Redesign YATA Admin UI (`AdminDashboardView`, `AdminDashboardClient` dengan tombol 1-klik Seed, `AdminNav` terintegrasi `useNav()`, `AdminIcon` favicon emblem, serta tombol **Keluar** di header & sidebar)
- [x] `[Neon]` Setup produksi Docker Compose (`Dockerfile`, `docker-compose.yml`, `.dockerignore`, migrasi awal Postgres) + Caddy HTTPS di VPS staging dan dokumentasi production (`docs/deployment-production-vps.md` & `docs/deployment-production-vps.pdf`)
- [x] `[Neon]` Aktifkan mode preview `noindex` & blokir crawl secara default (`NEXT_PUBLIC_ALLOW_INDEXING=false` di `robots.ts`, `sitemap.ts`, `seo.ts`, `layout.tsx`, `next.config.ts`)

---

## 4. 4-Viewport Sign-Off Matrix

| Route | 375×812 (Mobile S) | 430×932 (Mobile L) | 768×1024 (Tablet) | 1440×900 (Desktop) |
| :--- | :---: | :---: | :---: | :---: |
| `/` (Homepage) | [x] | [x] | [x] | [x] |
| `/about` (About Us) | [x] | [x] | [x] | [x] |
| `/what-we-do` (What We Do) | [x] | [x] | [x] | [x] |
| `/news-stories` & `/news-stories/[slug]` | [x] | [x] | [x] | [x] |
| `/contact` (Contact Us) | [x] | [x] | [x] | [x] |

---

## 5. Definition of Done

- [x] Static FE phases (Phase 0–5 UX/SEO/A11y/build/E2E) and Phase 6 (Payload CMS 3.93, Admin UI, Staging VPS & Production Runbook) verified and shipped
- [x] `npx tsc --noEmit` exits `0`
- [x] `npm run build` succeeds with zero warnings/errors on all `(frontend)` static routes
- [x] Playwright multi-viewport check confirms zero horizontal overflow across `375px`, `430px`, `768px`, `1024px`, and `1440px`
- [x] Core `(payload)` generated admin routes remain untouched (pre-existing starter `custom.scss` & `src/components/admin/` scoped for Phase 6 CMS)
