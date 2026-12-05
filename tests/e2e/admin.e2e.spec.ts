import { test, expect, Page } from '@playwright/test'
import { login } from '../helpers/login'
import { seedTestUser, cleanupTestUser, testUser } from '../helpers/seedUser'

const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:3000'

test.describe('Admin Panel', () => {
	let page: Page

	test.beforeAll(async ({ browser }, testInfo) => {
		testInfo.setTimeout(60_000)
		await seedTestUser()

		const context = await browser.newContext()
		page = await context.newPage()

		await login({ page, user: testUser })
	})

	test.afterAll(async () => {
		await cleanupTestUser()
	})

	test('can navigate to clean white dashboard with bilingual workflow guide', async () => {
		await page.goto(`${BASE_URL}/admin`)
		await expect(page).toHaveURL(`${BASE_URL}/admin`)
		const dashboardArtifact = page.locator('span[title="Dashboard"]').first()
		await expect(dashboardArtifact).toBeVisible()
		await expect(page.getByRole('heading', { name: /Halo,/ })).toBeVisible()
		await expect(page.getByText('Isi Bahasa Indonesia Dulu')).toBeVisible()
		await expect(page.getByRole('link', { name: 'Kabar & Inspirasi' }).first()).toBeVisible()
		await expect(page.getByRole('link', { name: 'Pesan Kontak' }).first()).toBeVisible()
	})

	test('can navigate to list view', async () => {
		await page.goto(`${BASE_URL}/admin/collections/users`)
		await expect(page).toHaveURL(/\/admin\/collections\/users/)
		const listViewArtifact = page.locator('h1', { hasText: 'Users' }).first()
		await expect(listViewArtifact).toBeVisible()
	})

	test('can navigate to structured stories create form with tabs and locale banner', async () => {
		await page.goto(`${BASE_URL}/admin/collections/stories/create`)
		await expect(page.getByText('INDONESIA (ID)', { exact: true })).toBeVisible()
		await expect(page.getByRole('button', { name: '1. Isi Konten' })).toBeVisible()
		await expect(
			page.getByRole('button', { name: '2. Gambar Sampul & Penulis' }),
		).toBeVisible()
		await expect(
			page.getByRole('button', { name: '3. Daftar Pustaka (Opsional)' }),
		).toBeVisible()
		await expect(page.locator('.fixed-toolbar').first()).toBeVisible()
	})

	test('can navigate to Beranda global form with desktop/mobile slots, program cards repeater, and tabs', async () => {
		test.setTimeout(60_000)
		await page.setViewportSize({ width: 1600, height: 960 })
		await page.goto(`${BASE_URL}/admin/globals/home-page`, { waitUntil: 'networkidle' })
		const viewReadOnlyButton = page.getByRole('button', { name: 'View read-only' })
		if (await viewReadOnlyButton.isVisible({ timeout: 2500 }).catch(() => false)) {
			await viewReadOnlyButton.click()
		}

		await expect(page.getByText('INDONESIA (ID)', { exact: true })).toBeVisible({ timeout: 10000 })
		await expect(page.getByRole('button', { name: '1. Banner Hero' })).toBeVisible()
		await expect(
			page.getByRole('button', { name: '2. Sekilas Tentang Kami' }),
		).toBeVisible()
		const programTabButton = page.getByRole('button', { name: '3. Seksi Program Kami' })
		await expect(programTabButton).toBeVisible()
		await expect(
			page.getByRole('button', { name: '4. Seksi Kabar Terbaru' }),
		).toBeVisible()
		await expect(page.getByText('Gambar Banner — Desktop')).toBeVisible()
		await expect(page.getByText('Gambar Banner — Mobile (Opsional)')).toBeVisible()
		await expect(page.locator('#preview-button')).toHaveAttribute('href', /\/preview\?path=%2F/)

		const adminNav = page.locator('aside[aria-label="Panel Navigasi YATA CMS"]')
		const isSidebarOpenInitially = await adminNav
			.evaluate((element) => element.classList.contains('nav--nav-open'))
			.catch(() => false)
		if (!isSidebarOpenInitially) {
			await page.getByRole('button', { name: 'Open Menu' }).first().click()
		}
		await expect(adminNav).toHaveClass(/nav--nav-open/)

		const livePreviewToggler = page.locator('#live-preview-toggler')
		await expect(livePreviewToggler).toBeVisible()
		await livePreviewToggler.click()

		await expect(page.locator('.live-preview-window--is-live-previewing')).toBeVisible()
		await expect(adminNav).not.toHaveClass(/nav--nav-open/)

		const splitHandle = page.locator('[data-yata-split-handle="true"]')
		await expect(splitHandle).toBeVisible()

		const handleBox = await splitHandle.boundingBox()
		expect(handleBox).not.toBeNull()
		if (handleBox) {
			const startX = handleBox.x + handleBox.width / 2
			const startY = handleBox.y + 80
			await page.mouse.move(startX, startY)
			await page.mouse.down()
			await page.mouse.move(startX - 70, startY, { steps: 5 })
			await page.mouse.up()
		}
		await expect(splitHandle).toHaveAttribute('aria-valuenow', '330')

		const previewWindow = page.locator('.live-preview-window--is-live-previewing')
		await page.getByRole('button', { name: 'Sembunyikan panel form' }).click()
		await expect(splitHandle).toHaveAttribute('data-collapsed', 'true')
		const fullPreviewBox = await previewWindow.boundingBox()
		expect(fullPreviewBox?.width ?? 0).toBeGreaterThanOrEqual(1400)

		await page.getByRole('button', { name: 'Buka kembali panel form' }).click()
		await expect(splitHandle).toHaveAttribute('data-collapsed', 'false')

		await livePreviewToggler.click()
		await expect(page.locator('.live-preview-window--is-live-previewing')).toBeHidden()
		await expect(splitHandle).toBeHidden()
		await expect(adminNav).toHaveClass(/nav--nav-open/)

		await programTabButton.click()
		await expect(page.getByText('Daftar Kartu Program Beranda (Fleksibel)')).toBeVisible()
	})

	test('supports authenticated frontend preview mode and rejects unauthenticated requests', async ({
		browser,
	}) => {
		const guestContext = await browser.newContext()
		const guestResponse = await guestContext.request.get(`${BASE_URL}/preview?path=/`)
		expect(guestResponse.status()).toBe(401)
		await guestContext.close()

		await page.goto(`${BASE_URL}/preview?path=/`, { waitUntil: 'domcontentloaded' })
		await expect(page).toHaveURL(`${BASE_URL}/`)
		const previewBanner = page.getByRole('status').filter({ hasText: 'Mode Preview Aktif' })
		await expect(previewBanner).toBeVisible()

		await page.getByRole('button', { name: 'Keluar dari mode preview' }).click()
		await expect(previewBanner).toBeHidden()
	})

	test('can navigate to edit view', async () => {
		await page.goto(`${BASE_URL}/admin/collections/users/create`)
		await expect(page).toHaveURL(/\/admin\/collections\/users\/[a-zA-Z0-9-_]+/)
		const editViewArtifact = page.locator('input[name="email"]')
		await expect(editViewArtifact).toBeVisible()
	})

	test('can log out cleanly and view fullscreen split 2-column login screen', async () => {
		await page.goto(`${BASE_URL}/admin`)
		const logoutLink = page.getByRole('link', { name: 'Keluar dari YATA CMS' }).first()
		await expect(logoutLink).toBeVisible()
		await logoutLink.click()
		await expect(page).toHaveURL(/\/admin\/(logout|login)/)

		await page.goto(`${BASE_URL}/admin/login`)
		await expect(
			page.getByText('Kelola cerita dan program YATA dalam satu tempat.'),
		).toBeVisible()
		await expect(
			page.getByRole('heading', { name: 'Masuk ke Akun Admin' }),
		).toBeVisible()

		const wrapBox = await page.locator('.template-minimal__wrap').boundingBox()
		const viewport = page.viewportSize()
		expect(wrapBox?.width).toBe(viewport?.width)
		expect(wrapBox?.height).toBeGreaterThanOrEqual(viewport?.height ?? 0)
	})
})
