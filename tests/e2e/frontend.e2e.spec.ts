import { test, expect } from '@playwright/test'

const BASE_URL = 'http://localhost:3000'

const YATA_ROUTES = [
	{ path: '/', heading: 'Ruang untuk Semua' },
	{ path: '/about', heading: 'Tentang Kami' },
	{ path: '/what-we-do', heading: 'Upaya Kami' },
	{ path: '/news-stories', heading: 'Kabar & Inspirasi' },
	{
		path: '/news-stories/our-first-step-working-with-sigab-in-bantul',
		heading: 'Our First Step: Working with SIGAB in Bantul',
	},
	{ path: '/contact', heading: 'Kontak' },
] as const

const OVERFLOW_VIEWPORTS = [
	{ name: 'Mobile S', width: 375, height: 812 },
	{ name: 'Mobile L', width: 430, height: 932 },
	{ name: 'Tablet', width: 768, height: 1024 },
	{ name: 'Desktop', width: 1440, height: 900 },
] as const

test.describe('YATA Static Frontend', () => {
	test('renders all primary YATA routes with valid titles and h1 headings', async ({ page }) => {
		for (const route of YATA_ROUTES) {
			const response = await page.goto(`${BASE_URL}${route.path}`, {
				waitUntil: 'domcontentloaded',
			})
			expect(response?.status()).toBe(200)
			await expect(page).toHaveTitle(/YATA/)

			const heading = page.locator('h1').first()
			await expect(heading).toBeVisible()
			await expect(heading).toContainText(route.heading)
		}
	})

	test('home Program Kami hides carousel arrow buttons and toggles card overlay without redirecting', async ({
		page,
	}) => {
		await page.setViewportSize({ width: 1440, height: 900 })
		await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' })

		await expect(page.locator('button[aria-label*="Geser daftar program"]')).toHaveCount(0)

		const firstCardArticle = page.locator('#home-programs-heading')
			.locator('xpath=ancestor::section')
			.locator('article')
			.first()
		const firstCardButton = firstCardArticle.locator('button[type="button"]')

		await firstCardButton.click()
		await expect(page).toHaveURL(`${BASE_URL}/`)
		await expect(firstCardArticle).toHaveAttribute('data-preview', 'open')

		await firstCardButton.click()
		await expect(firstCardArticle).toHaveAttribute('data-preview', 'closed')
	})

	test('supports mobile navigation drawer, news filters, and contact form submission', async ({
		page,
	}) => {
		await page.setViewportSize({ width: 375, height: 812 })
		await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' })

		const openDrawerButton = page.getByRole('button', { name: 'Buka menu navigasi' })
		await openDrawerButton.click()
		await expect(page.locator('#mobile-navigation-drawer')).toBeVisible()

		const closeDrawerButton = page.getByRole('button', { name: 'Tutup menu navigasi' })
		await closeDrawerButton.click()
		await expect(page.locator('#mobile-navigation-drawer')).toBeHidden()

		await page.goto(`${BASE_URL}/news-stories`, { waitUntil: 'domcontentloaded' })
		const artikelTab = page.getByRole('tab', { name: 'Artikel' })
		await artikelTab.click()
		await expect(artikelTab).toHaveAttribute('aria-selected', 'true')

		await page.goto(`${BASE_URL}/contact`, { waitUntil: 'domcontentloaded' })
		await page.getByRole('button', { name: 'Kirim formulir kontak' }).click()
		await expect(page.getByRole('alert')).toBeVisible()

		await page.getByLabel('Nama (wajib diisi)').fill('Sari Wulandari')
		await page.getByLabel('Email (wajib diisi)').fill('sari@example.com')
		await page.getByLabel('No. HP (wajib diisi)').fill('081234567890')
		await page.getByLabel('Subjek (wajib diisi)').fill('Kolaborasi Program')
		await page.getByLabel('Pertanyaan').fill('Ingin berdiskusi mengenai workshop orang tua.')
		await page.getByRole('button', { name: 'Kirim formulir kontak' }).click()
		await expect(page.getByRole('status')).toContainText('Terima kasih, Sari Wulandari!')
	})

	test('has zero horizontal overflow across 4 viewports on primary routes', async ({ page }) => {
		for (const viewport of OVERFLOW_VIEWPORTS) {
			await page.setViewportSize({ width: viewport.width, height: viewport.height })

			for (const route of YATA_ROUTES) {
				await page.goto(`${BASE_URL}${route.path}`, { waitUntil: 'domcontentloaded' })
				const hasOverflow = await page.evaluate(() => {
					return document.documentElement.scrollWidth > window.innerWidth + 1
				})
				expect(
					hasOverflow,
					`Horizontal overflow detected on ${route.path} at ${viewport.name} (${viewport.width}px)`
				).toBe(false)
			}
		}
	})
})
