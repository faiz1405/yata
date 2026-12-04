import { test, expect, Page } from '@playwright/test'
import { login } from '../helpers/login'
import { seedTestUser, cleanupTestUser, testUser } from '../helpers/seedUser'

const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:3000'

test.describe('Admin Panel', () => {
  let page: Page

  test.beforeAll(async ({ browser }, testInfo) => {
    await seedTestUser()

    const context = await browser.newContext()
    page = await context.newPage()

    await login({ page, user: testUser })
  })

  test.afterAll(async () => {
    await cleanupTestUser()
  })

  test('can navigate to dashboard', async () => {
    await page.goto(`${BASE_URL}/admin`)
    await expect(page).toHaveURL(`${BASE_URL}/admin`)
    const dashboardArtifact = page.locator('span[title="Dashboard"]').first()
    await expect(dashboardArtifact).toBeVisible()
    await expect(page.getByRole('heading', { name: /Halo,/ })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Kabar & Inspirasi' }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: 'Pesan Kontak' }).first()).toBeVisible()
  })

  test('can navigate to list view', async () => {
    await page.goto(`${BASE_URL}/admin/collections/users`)
    await expect(page).toHaveURL(`${BASE_URL}/admin/collections/users`)
    const listViewArtifact = page.locator('h1', { hasText: 'Users' }).first()
    await expect(listViewArtifact).toBeVisible()
  })

  test('can navigate to edit view', async () => {
    await page.goto(`${BASE_URL}/admin/collections/users/create`)
    await expect(page).toHaveURL(/\/admin\/collections\/users\/[a-zA-Z0-9-_]+/)
    const editViewArtifact = page.locator('input[name="email"]')
    await expect(editViewArtifact).toBeVisible()
  })

  test('can log out cleanly from admin panel', async () => {
    await page.goto(`${BASE_URL}/admin`)
    const logoutLink = page.getByRole('link', { name: 'Keluar dari YATA CMS' }).first()
    await expect(logoutLink).toBeVisible()
    await logoutLink.click()
    await expect(page).toHaveURL(/\/admin\/(logout|login)/)
  })
})
