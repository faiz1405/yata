# <Feature / Slicing Initiative Title>

- **Status**: Draft | In Progress | Completed
- **Scope**: Static FE Only | Static FE + Payload CMS Local API
- **Figma Source**: `<URL / Node IDs or Pending>`
- **Primary Skills**: `yata-frontend-ui`, `yata-responsive-design`, `yata-semantic-seo`, `yata-qa-verify`

---

## 1. Goal & Current State Audit

- **Goal**: `<1–2 sentences describing the user-facing outcome>`
- **Already in Codebase**:
  - `<Existing routes, components, or assets reused>`
- **Identified Gaps**:
  - `<Concrete file-level gaps to close>`

---

## 2. Route & Component Inventory

| Route / Slot | Target File(s) | Reusable Components Used / New | Notes |
| :--- | :--- | :--- | :--- |
| `/` | `src/app/(frontend)/page.tsx` | `ParallaxHeroBanner`, `SectionHeader` | — |

---

## 3. Phased Slicing Roadmap Checklist

### Phase 0 — Foundation, Tokens & Figma Sync
- [ ] `[Carbon]` Audit Figma tokens (`@theme inline` in `src/app/(frontend)/styles.css`) and font configuration (`layout.tsx`)
- [ ] `[Neon]` Download/export static assets into `public/images/` and verify `next.config.ts` `localPatterns`

### Phase 1 — Reusable UI Primitives (`src/components/frontend/ui/`)
- [ ] `[Neon]` Extract repeated primitives (`ButtonLink`, `SectionHeader`, `Badge`, `JsonLd`, etc.)
- [ ] `[Neon]` Keep `'use client'` restricted to minimal interactive/motion leaf components

### Phase 2 — Page-by-Page Slicing (`src/app/(frontend)/`)
- [ ] `[Neon]` Slice & verify each target page route (using static typed data in `src/data/yata-data.ts` or Payload Local API)
- [ ] `[Neon]` Verify sitemap structural rules (navigation, breadcrumbs, `<SupportCta />` placement, `<SiteFooter />`)

### Phase 3 — Modern Semantic SEO & Structured Data (`yata-semantic-seo`)
- [ ] `[Neon]` Ensure single `<h1>` per route, clean `h1 -> h2 -> h3` outline, `<main id="main-content">`, `<time dateTime>`, `<dl>`, `<ol>` breadcrumbs
- [ ] `[Neon]` Configure `metadataBase`, unique `title`/`description`, `alternates.canonical`, `openGraph`, `robots.ts`, `sitemap.ts`
- [ ] `[Neon]` Add XSS-safe `<JsonLd />` (`.replace(/</g, '\\u003c')`) entity graph

### Phase 4 — Responsive 4-Viewport & Motion Polish (`yata-responsive-design`)
- [ ] `[Neon]` Verify mobile-first collapse, `@container` cards, `svh`/`dvh` heroes, `min-w-0` anti-overflow, hover-to-touch fallbacks
- [ ] `[Hydrogen]` Verify `>= 44×44px` touch targets, accurate `<Image fill sizes>`, and `<MotionConfig reducedMotion='user'>`

### Phase 5 — QA, Build & Regression Verification (`yata-qa-verify`)
- [ ] `[Hydrogen]` Update/add Playwright tests (`tests/e2e/frontend.e2e.spec.ts`) including 375px / 768px / 1440px overflow checks
- [ ] `[Hydrogen]` Run `npx tsc --noEmit`, `npm run build`, and `qa_audit_workflow.py`
- [ ] `[Carbon]` Review final QA verdict and sign off

---

## 4. 4-Viewport Sign-Off Matrix

| Route | 375×812 (Mobile S) | 430×932 (Mobile L) | 768×1024 (Tablet) | 1440×900 (Desktop) |
| :--- | :---: | :---: | :---: | :---: |
| `/` | [ ] | [ ] | [ ] | [ ] |

---

## 5. Definition of Done

- [ ] Zero TypeScript errors (`npx tsc --noEmit`)
- [ ] Production static/SSG build succeeds (`npm run build`)
- [ ] Zero horizontal overflow across all 4 viewports
- [ ] `src/app/(payload)/` remains untouched and isolated
