---
name: yata-frontend-ui
description: >-
  Design system, Tailwind v4, Motion.dev (`motion/react`), Next.js 16 App Router,
  and accessibility runbook for building or iterating on public pages inside
  `src/app/(frontend)/` and `src/components/frontend/` for the YATA website.
---

# YATA Frontend UI, Editorial Design & Motion Runbook

Use this skill whenever adding pages, sections, visual refinements, or animations to the public YATA site (`src/app/(frontend)/`).

## Recommended Model

- **New Pages, Editorial Layouts & Complex Motion**: Neon
- **Copy Updates, Spacing/Color Tweaks & Small Component Edits**: Hydrogen

## 1. Visual Identity & Anti-AI-Slop Standards

Maintain the warm editorial documentary aesthetic crafted for Yayasan YATA Indonesia:

- **Palette Tokens** (defined in `src/app/(frontend)/styles.css` via `@theme inline`):
  - Paper canvas: `#F7F5F0` (`--color-paper`) | Soft Oat: `#EFECE4` (`--color-oat`)
  - Primary ink: `#1A2421` (`--color-ink`) | Muted ink: `#4E5A55` (`--color-muted`)
  - Botanical Sage: `#2D5A43` (`--color-sage`) | Deep Forest: `#1F3D2E` (`--color-sage-deep`) | Sage Soft: `#E5EFE9` (`--color-sage-soft`)
  - Terracotta Accent: `#C46D45` (`--color-terracotta`) / `#AD5B36` (`--color-terracotta-dark`)
  - Hairline divider: `#DDD7CA` (`--color-hairline`)
- **Typography** (`next/font/google` in `src/app/(frontend)/layout.tsx`):
  - Display / Headings: `Fraunces` (`font-serif`, normal + italic emphasis)
  - Body / UI: `Plus Jakarta Sans` (`font-sans`)
  - Indexes / Dates / Metadata: `JetBrains Mono` (`font-mono`)
- **Avoid**: Purple/neon gradients, dark glassmorphism cards, generic SaaS icon-box grids, heavy drop shadows (prefer `#DDD7CA` hairline borders and generous whitespace).

## 2. Tailwind v4 & CSS Layer Rules

- Style elements with Tailwind utility classes.
- Never add unlayered global element rules (`h1`, `p`, `a`, etc.) in `src/app/(frontend)/styles.css`; wrap any base rules strictly inside `@layer base` so Tailwind utilities always win specificity.
- Keep `src/app/(frontend)/styles.css` isolated from `src/app/(payload)/custom.scss`.

## 3. Motion.dev (`motion/react`) Conventions

- **Design-Engineering & Motion Craft Rule**: Whenever slicing a Figma design that includes hover, press, reveal, drawer, or state-transition animations, follow [`emil-design-eng`](../emil-design-eng/SKILL.md) and [`animate`](../animate/SKILL.md) for curve selection, duration, interruptibility, and restraint; audit finished motion with [`review-animations`](../review-animations/SKILL.md).
- Always import from `'motion/react'` inside Client Components (`'use client'`). Never import `framer-motion`.
- Respect global `<MotionConfig reducedMotion='user'>` already mounted in `src/components/frontend/motion/motion-provider.tsx`.
- Reuse existing calm editorial primitives before inventing new ones:
  - `EDITORIAL_EASE` (`[0.22, 1, 0.36, 1]`), `EditorialReveal`, `StaggerList`, `StaggerItem` in `src/components/frontend/motion/editorial-reveal.tsx`
  - `ParallaxHeroBanner` in `src/components/frontend/motion/parallax-hero-banner.tsx`
  - `ReadingProgressBar` in `src/components/frontend/motion/reading-progress-bar.tsx`
- Prefer smooth exponential deceleration over bouncy spring animations.

## 4. Next.js 16.4.5 App Router Guardrails

- **Async `params` & `searchParams`**: Dynamic routes (`[slug]/page.tsx`) must type `params: Promise<{ slug: string }>` and `await params` in both `generateMetadata` and the page component.
- **`useSearchParams()` Boundary**: Any Client Component calling `useSearchParams()` (such as `ContactPathways`) must be wrapped in `<Suspense>` on its parent page so static prerendering succeeds.
- **Local Images**: Store static images in `public/images/` and render via `next/image`. `/images/**` is already allowed in `next.config.ts` (`images.localPatterns`).
- **Sitemap Layout Rule**: `<SupportCta />` appears on Homepage, About Us, What We Do, Program Sub-pages, and News & Stories, but is intentionally omitted on `/contact`.

## 5. Code Style & Accessibility Checklist

- Tabs for indentation, single quotes, no semicolons, early returns, trailing commas on multiline literals.
- Prefix event handlers with `handle` (`handleClick`, `handleKeyDown`, `handleSelectCategory`, `handleSubmit`).
- Provide semantic HTML landmarks, `aria-label` on icon/action buttons, `tabIndex={0}` and keyboard handlers (`Enter`/`Space`/`Escape`) on custom interactive controls.
- Verify changes with `npx tsc --noEmit` and (when ready) `npm run build`.
