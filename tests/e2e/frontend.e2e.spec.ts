import { test, expect } from '@playwright/test'

const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:3000'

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
  { name: 'Laptop S', width: 1024, height: 768 },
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
      if (route.path === '/') {
        const homeTitle = await page.title()
        expect(homeTitle).not.toMatch(/\| YATA$/)
      }

      const heading = page.locator('h1').first()
      await expect(heading).toBeVisible()
      await expect(heading).toContainText(route.heading)
    }
  })

  test('home Program Kami hides carousel arrow buttons and toggles card overlay without redirecting', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' })

    await expect(page.locator('button[aria-label*="Geser daftar program"]')).toHaveCount(0)

    const firstCardArticle = page
      .locator('#home-programs-heading')
      .locator('xpath=ancestor::section')
      .locator('article')
      .first()
    const firstCardButton = firstCardArticle.locator('button[type="button"]')

    await expect(firstCardButton).toBeEnabled()
    await firstCardButton.click()
    await expect(page).toHaveURL(`${BASE_URL}/`)
    await expect(firstCardArticle).toHaveAttribute('data-preview', 'open')

    await firstCardButton.press('Escape')
    await expect(firstCardArticle).toHaveAttribute('data-preview', 'closed')
  })

  test('supports mobile navigation drawer, news filters, and contact form submission', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' })

    const openDrawerButton = page.getByRole('button', { name: 'Buka menu navigasi' })
    await openDrawerButton.click()
    await expect(page.locator('#mobile-navigation-drawer')).toBeVisible()

    const closeDrawerButton = page.getByRole('button', { name: 'Tutup menu navigasi' })
    await closeDrawerButton.click()
    await expect(page.locator('#mobile-navigation-drawer')).toBeHidden()

    await page.goto(`${BASE_URL}/news-stories`, { waitUntil: 'networkidle' })
    const allTab = page.getByRole('tab', { name: 'Semua' })
    const artikelTab = page.getByRole('tab', { name: 'Artikel' })
    await allTab.focus()
    await allTab.press('ArrowRight')
    await expect(artikelTab).toHaveAttribute('aria-selected', 'true')
    await expect(page.locator('#news-stories-tabpanel')).toBeVisible()

    await page.goto(`${BASE_URL}/contact`, { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'Kirim formulir kontak' }).click()
    await expect(page.getByRole('alert').filter({ hasText: 'Mohon lengkapi' })).toBeVisible()

    await page.getByLabel('Nama (wajib diisi)').fill('Sari Wulandari')
    await page.getByLabel('Email (wajib diisi)').fill('sari@example.com')
    await page.getByLabel('No. HP (wajib diisi)').fill('081234567890')
    await page.getByLabel('Subjek (wajib diisi)').fill('Kolaborasi Program')
    await page.getByLabel('Pertanyaan').fill('Ingin berdiskusi mengenai workshop orang tua.')
    await page.getByRole('button', { name: 'Kirim formulir kontak' }).click()
    await expect(page.getByRole('status')).toContainText('Terima kasih, Sari Wulandari!')
  })

  test('has zero horizontal overflow across 5 viewports on primary routes', async ({ page }) => {
    test.setTimeout(60_000)
    for (const viewport of OVERFLOW_VIEWPORTS) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height })

      for (const route of YATA_ROUTES) {
        await page.goto(`${BASE_URL}${route.path}`, { waitUntil: 'domcontentloaded' })
        const hasOverflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > window.innerWidth + 1
        })
        expect(
          hasOverflow,
          `Horizontal overflow detected on ${route.path} at ${viewport.name} (${viewport.width}px)`,
        ).toBe(false)
      }
    }
  })

  test('supports dual-language switching between Indonesian (/) and English (/en) with hreflang', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' })
    await expect(page.locator('html')).toHaveAttribute('lang', 'id')
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(1)

    await page.getByRole('link', { name: 'Ubah bahasa ke Bahasa Inggris' }).click()
    await expect(page).toHaveURL(`${BASE_URL}/en`)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('h1').first()).toContainText('Space for Everyone')

    const enRoutes = [
      { path: '/en/about', heading: 'About Us' },
      { path: '/en/what-we-do', heading: 'What We Do' },
      { path: '/en/news-stories', heading: 'News & Stories' },
      { path: '/en/contact', heading: 'Contact' },
    ]

    for (const route of enRoutes) {
      const response = await page.goto(`${BASE_URL}${route.path}`, {
        waitUntil: 'domcontentloaded',
      })
      expect(response?.status()).toBe(200)
      await expect(page.locator('html')).toHaveAttribute('lang', 'en')
      await expect(page.locator('h1').first()).toContainText(route.heading)
    }

    await page.goto(`${BASE_URL}/en/about`, { waitUntil: 'domcontentloaded' })
    await page.getByRole('link', { name: 'Switch language to Bahasa Indonesia' }).click()
    await expect(page).toHaveURL(`${BASE_URL}/about`)
    await expect(page.locator('html')).toHaveAttribute('lang', 'id')
    await expect(page.locator('h1').first()).toContainText('Tentang Kami')

    await page.goto(`${BASE_URL}/id/about`, { waitUntil: 'domcontentloaded' })
    await expect(page).toHaveURL(`${BASE_URL}/about`)
  })
})
