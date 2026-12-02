# Modern Semantic HTML5 Reference

Semantic HTML is the foundation of modern search engines, screen readers, and AI answer engines (GEO). Use native HTML5 elements for meaning and Tailwind utility classes for presentation—never pick a tag for how it looks.

## 1. Document Landmarks

Every public page in `src/app/(frontend)/` should produce a clean landmark tree:

```html
<body>
	<a href="#main-content" class="sr-only focus:not-sr-only ...">
		Skip to main content
	</a>
	<header>
		<!-- Site wordmark uses <a> + <span>, NEVER <h1> -->
		<nav aria-label="Main navigation">...</nav>
	</header>
	<main id="main-content">
		<section aria-labelledby="hero-heading">
			<h1 id="hero-heading">...</h1>
		</section>
		<section aria-labelledby="programs-heading">
			<h2 id="programs-heading">...</h2>
		</section>
	</main>
	<footer>
		<address>...</address>
		<nav aria-label="Footer navigation">...</nav>
	</footer>
</body>
```

### Landmark Rules

- **`<main>`**: Exactly one visible `<main>` per page (mounted once in `src/app/(frontend)/layout.tsx`).
- **`<nav>`**: Every `<nav>` MUST have a distinct `aria-label` (e.g., `Main navigation`, `Mobile navigation`, `Breadcrumb`, `Footer programs`). Reserve `<nav>` for major navigation blocks, not single links.
- **`<section>` vs `<div>`**: Use `<section aria-labelledby="...">` only when the region represents a thematic group with a heading. Use `<div>` for purely visual wrappers or layout containers.
- **`<aside>`**: Use for tangentially related content (program quick-brief sidebar, related stories strip, partner callouts).
- **`<article>`**: Use for self-contained, independently syndicatable content (news posts, family stories, podcast episodes, standalone program cards).

## 2. Strict Heading Hierarchy (`h1` – `h6`)

- **One `<h1>` per route**: Describes the primary entity or topic of that URL.
- **No level skipping**: Never jump from `<h1>` to `<h3>` or `<h2>` to `<h4>`.
- **Decouple semantics from font size**: If a section eyebrow is visually small uppercase text, render it as a `<p>` or `<span>`, NOT an `<h6>` above an `<h2>`.
- **Card grids**: If the section title is `<h2>`, each card title inside that section MUST be `<h3>`.

## 3. High-Value Content Micro-Semantics

| Content Type | Semantic Markup | Why It Matters |
| :--- | :--- | :--- |
| Publication / event date | `<time dateTime='2026-10-18'>October 18, 2026</time>` | Machine-readable freshness signal for search & AI crawlers |
| Foundation address & contact | `<address className='not-italic'>...</address>` | Explicitly binds physical location and contact channels to the org |
| Breadcrumb trail | `<nav aria-label='Breadcrumb'><ol><li>...</li></ol></nav>` | Mirrors `BreadcrumbList` JSON-LD order cleanly |
| Program specs / impact metrics | `<dl><div><dt>Audience</dt><dd>...</dd></div></dl>` | Structured attribute-value pairs parsed accurately by crawlers |
| Captioned editorial photo | `<figure><Image ... /><figcaption>...</figcaption></figure>` | Connects visual context directly to nearby text |
| Quoted mission / testimonial | `<blockquote><p>...</p><footer><cite>...</cite></footer></blockquote>` | Distinguishes authoritative quotes from body prose |
| Unordered & ordered sequences | `<ul>` for sets, `<ol>` for numbered steps/timelines | Preserves step order for rich snippets & AI summaries |

## 4. Links, Buttons & Media Crawlability

- **Links vs Buttons**:
  - Navigating to another URL or section anchor -> `<Link href='...'>` or `<a href='...'>`.
  - Triggering in-page UI state (tabs, mobile drawer, form submit) -> `<button type='button'>` / `<button type='submit'>`.
  - **Never** use `<div onClick={() => router.push(...)}>` for primary content links; crawlers do not reliably follow JS-only click handlers.
- **Descriptive Anchor Text**:
  - Avoid bare `"Read more"` or `"Click here"` links. Either include the subject (`Read Parent & Family Education details`) or add an explicit `aria-label` (`aria-label={`Read details for ${program.title}`}`).
- **External Links**:
  - Partner links (e.g., Jakarta Behavior Center, YouTube) use `target='_blank' rel='noopener noreferrer'`. Only add `rel='nofollow'` for untrusted user-generated links.
- **Images & SVGs**:
  - Informative photos: concise, descriptive `alt` describing what is shown in context (no keyword stuffing).
  - Decorative icons/shapes: `aria-hidden='true'` on inline SVGs; `alt=''` on purely decorative images.
