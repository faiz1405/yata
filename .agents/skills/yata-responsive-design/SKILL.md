---
name: yata-responsive-design
description: >-
  Modern mobile-first responsive design, Tailwind v4 container queries, fluid
  typography, touch ergonomics, Figma desktop-to-mobile translation, and
  multi-viewport verification runbook for the YATA Next.js 16 frontend. Use
  when building pages, adapting Figma designs across screens, or auditing
  mobile/tablet/desktop layouts.
---

# YATA Modern Responsive Design Runbook

Use this skill whenever building or refining public UI under `src/app/(frontend)/` and `src/components/frontend/`, translating desktop-only Figma frames into responsive layouts, or fixing overflow and breakpoint issues.

## Recommended Model Split (Carbon · Neon · Hydrogen)

- **Carbon (`/plan`)**: Complex editorial grid collapse strategy (12-column desktop -> tablet/mobile) and shared breakpoint architecture.
- **Neon**: Implementing responsive layouts, Tailwind v4 `@container` reusable components, and Figma desktop-to-responsive translation.
- **Hydrogen**: Auditing overflow across `375px`–`1440px`, tweaking responsive padding/spacing, fixing `<Image sizes>`, and writing Playwright viewport checks.

## 1. Six Core Responsive Pillars

1. **Mobile-First Breakpoints & Tailwind v4 Container Queries**
   - Write base styles for **375px mobile first** (`flex-col`, `grid-cols-1`, generous touch spacing), then progressively enhance with `sm:` (`640px`), `md:` (`768px`), `lg:` (`1024px`), and `xl:` (`1280px`).
   - Use Tailwind v4's built-in **Container Queries** (`@container`, `@sm:`, `@md:`, `@lg:`) on reusable cards and widgets placed in different parent column widths (sidebar vs main grid) so components respond to their container, not just the viewport.

2. **Zero Horizontal Overflow & `sticky` Safety**
   - Use `overflow-x-clip` on `body` or section wrappers—**never** `overflow-x-hidden` on an ancestor of a `position: sticky` element (it silently breaks `sticky`).
   - Always add `min-w-0` on flex/grid children containing long text, emails, URLs, or `truncate` so narrow screens never overflow horizontally.
   - Convert fixed Figma pixel widths (`w-[620px]`) into fluid widths (`w-full max-w-[620px]`).

3. **Modern Mobile Viewports (`svh`/`dvh`) & Touch Ergonomics**
   - Use `min-h-[68svh]` or `min-h-dvh` instead of rigid `h-screen` / `100vh` for hero banners and drawers to avoid iOS/Android address-bar jumps and clipping.
   - Enforce a minimum **44×44px** touch target (`min-h-11 min-w-11` or equivalent padding) on mobile buttons, icon actions, nav links, and filter tabs.
   - **Never hide essential content behind `:hover` alone**; provide visible inline thumbnails, labels, or tap triggers on touch devices.

4. **Fluid Editorial Typography & Reading Measure**
   - Scale `Fraunces` display headings smoothly across breakpoints (`text-3xl sm:text-5xl lg:text-6xl` or fluid `text-[clamp(2rem,5vw,3.75rem)]`) with tight display line-height (`leading-[1.08]`–`1.15`).
   - Constrain body prose width (`max-w-prose` / `max-w-2xl`) so desktop paragraphs remain effortless to scan (60–75 characters per line).

5. **Responsive Media (`next/image`) & Mobile-Safe `motion/react`**
   - Every `<Image fill>` MUST declare an accurate responsive `sizes` attribute matching its layout breakpoints so mobile devices never download desktop-sized images.
   - Use adaptive aspect ratios (`aspect-[4/3] sm:aspect-[16/10]`) instead of rigid pixel heights that crop subjects awkwardly on narrow screens.
   - Keep `motion/react` mobile-safe: animate GPU-composited properties (`transform`, `opacity`) only, avoid large horizontal `x` entrance offsets that cause momentary horizontal scrollbars, and honor `<MotionConfig reducedMotion='user'>`.

6. **Figma Desktop-Only -> Responsive Translation**
   - When a Figma file only provides a `1440px` desktop frame:
     - Collapse multi-column editorial grids cleanly (`grid-cols-1 lg:grid-cols-12`) with deliberate reading order (`order-*` where imagery should lead or follow).
     - Replace absolute pixel positioning with auto-layout flex/grid flows and responsive container padding (`px-5 sm:px-6 lg:px-8`).
     - Ensure multi-option filter pills and tabs wrap cleanly (`flex-wrap`) or scroll smoothly inside an isolated horizontal rail (`overflow-x-auto`) without widening the page.

## 2. 4-Viewport Verification Matrix

Always verify changes across these 4 target sizes (via `/browser` or Playwright):

| Tier | Viewport | What to Check |
| :--- | :--- | :--- |
| **Mobile S** | `375 × 812` | Zero horizontal scroll (`scrollWidth <= innerWidth`), readable `h1`, 44px touch targets, stacked buttons/forms |
| **Mobile L** | `430 × 932` | Hero framing, card aspect ratios, mobile navigation drawer open/close & keyboard Escape |
| **Tablet** | `768 × 1024` | 2-column grid balance, header link spacing vs drawer threshold (`lg:`), sticky elements intact |
| **Desktop** | `1280 × 800` & `1440 × 900` | Asymmetric 12-col proportions, max-w-7xl alignment, prose measure, sticky preview panels |

## 3. Detailed Patterns & Snippets

Read [references/RESPONSIVE-PATTERNS.md](./references/RESPONSIVE-PATTERNS.md) for copy-ready Tailwind v4 `@container` cards, `<Image sizes>` cheatsheets, hover-to-touch fallbacks, and Playwright multi-viewport verification tests.
