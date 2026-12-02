# Responsive Design Patterns Reference (Tailwind v4 + Next.js 16)

Practical, copy-ready patterns aligned with the YATA editorial frontend (`src/app/(frontend)/` and `src/components/frontend/`).

## 1. Translating Figma Desktop-Only (`1440px`) -> Multi-Viewport

| Figma Desktop Pattern | Responsive Tailwind v4 Implementation |
| :--- | :--- |
| Fixed container `width: 1280px` | `max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-8` |
| Fixed card width `w-[560px]` | `w-full max-w-[560px]` |
| Asymmetric 2-column split | `grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start` |
| Side-by-side CTA buttons | `flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3` |
| Full-bleed Hero (`height: 760px`) | `min-h-[68svh] md:min-h-[76svh] flex items-end pt-24 pb-12 sm:pb-16` |
| Long unbroken email/URL in flex | Parent `min-w-0` + text `break-words` or `truncate` |

## 2. Tailwind v4 Native Container Query Card (`@container`)

Use `@container` when a reusable component (like a story or program card) may be rendered in both a wide main column and a narrow sidebar:

```tsx
<div className='@container'>
	<article className='flex flex-col @md:flex-row items-stretch rounded-2xl border border-[#DDD7CA] bg-white overflow-hidden'>
		<div className='relative aspect-[16/10] @md:aspect-auto @md:w-2/5 shrink-0 bg-[#EFECE4]'>
			<Image
				src={item.image}
				alt={item.imageAlt}
				fill
				sizes='(min-width: 1024px) 32vw, 100vw'
				className='object-cover'
			/>
		</div>
		<div className='p-5 @md:p-7 flex flex-col justify-between gap-3 min-w-0 flex-1'>
			<h3 className='font-serif text-xl @md:text-2xl text-[#1A2421] leading-snug'>
				{item.title}
			</h3>
			<p className='text-sm text-[#4E5A55] leading-relaxed'>{item.excerpt}</p>
		</div>
	</article>
</div>
```

## 3. Hover-to-Touch Fallback Pattern

Desktop editorial indexes (such as `HomeProgramsIndex`) often reveal a sticky image preview on hover. On touch viewports (`< lg`), render a compact inline thumbnail or visible summary so mobile visitors receive the same visual richness without hover:

```tsx
<div className='relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#DDD7CA] mb-3 lg:hidden'>
	<Image
		src={program.heroImage}
		alt={program.heroAlt}
		fill
		sizes='100vw'
		className='object-cover'
	/>
</div>
```

## 4. Responsive `<Image fill sizes='...' />` Cheatsheet

Match `sizes` closely to your grid column classes so Next.js serves optimal WebP/AVIF widths:

| Layout Pattern | Recommended `sizes` Value |
| :--- | :--- |
| Full-bleed Hero Banner | `sizes='100vw'` |
| 2-Column Split (`lg:grid-cols-2`) | `sizes='(min-width: 1024px) 50vw, 100vw'` |
| 3-Column Card Grid (`md:grid-cols-2 lg:grid-cols-3`) | `sizes='(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'` |
| Featured 7/12 Column (`lg:col-span-7`) | `sizes='(min-width: 1024px) 58vw, 100vw'` |
| Constrained Reading Body (`max-w-4xl`) | `sizes='(min-width: 1024px) 896px, 100vw'` |

## 5. Touch-Safe Controls & Safe-Area Drawers

- **Buttons & Icon Toggles**: Use at least `min-h-11 min-w-11` (`44px × 44px`) on mobile interactive elements.
- **Filter Tabs**: Wrap cleanly on small screens (`flex flex-wrap gap-2`) or, for >5 pills, isolate horizontal scrolling on the tab strip itself (`flex overflow-x-auto no-scrollbar max-w-full`).
- **Mobile Navigation Drawer**: Constrain height with `max-h-[calc(100dvh-5rem)] overflow-y-auto` so all links remain reachable on landscape phones.

## 6. Playwright Multi-Viewport Overflow Verification

Use this pattern inside `tests/e2e/` (typically authored by **Hydrogen**) to catch horizontal overflow regressions across all key breakpoints:

```ts
import { expect, test } from '@playwright/test'

const VIEWPORTS = [
	{ name: 'mobile-s', width: 375, height: 812 },
	{ name: 'tablet', width: 768, height: 1024 },
	{ name: 'desktop', width: 1440, height: 900 },
]

const ROUTES = ['/', '/about', '/what-we-do', '/news-stories', '/contact']

for (const vp of VIEWPORTS) {
	test(`no horizontal overflow at ${vp.name} (${vp.width}px)`, async ({ page }) => {
		await page.setViewportSize({ width: vp.width, height: vp.height })

		for (const route of ROUTES) {
			await page.goto(`http://localhost:3000${route}`)
			const hasOverflow = await page.evaluate(() => {
				return document.documentElement.scrollWidth > window.innerWidth
			})
			expect(hasOverflow, `Horizontal overflow detected on ${route} at ${vp.width}px`).toBe(false)
		}
	})
}
```
