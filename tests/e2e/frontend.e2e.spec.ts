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
    test.setTimeout(90_000)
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
    const firstCardTitle = firstCardArticle.locator('h3')
    const firstCardButton = firstCardArticle.locator('button[type="button"]')

    await expect(firstCardTitle).toHaveCount(1)
    await firstCardArticle.scrollIntoViewIfNeeded()
    const restingTitleOffset = await firstCardArticle.evaluate((node) => {
      const title = node.querySelector('h3')
      const shell = node.firstElementChild
      if (!title || !shell) return null
      return title.getBoundingClientRect().top - shell.getBoundingClientRect().top
    })
    expect(restingTitleOffset).not.toBeNull()

    await firstCardArticle.hover()
    await expect
      .poll(async () => {
        return await firstCardArticle.evaluate((node, beforeOffset) => {
          const title = node.querySelector('h3')
          const shell = node.firstElementChild
          const panel = title?.nextElementSibling
          if (!title || !shell || !panel) return false
          const afterOffset = title.getBoundingClientRect().top - shell.getBoundingClientRect().top
          const panelOpacity = Number(window.getComputedStyle(panel).opacity)
          return beforeOffset - afterOffset >= 40 && panelOpacity >= 0.98
        }, restingTitleOffset!)
      })
      .toBe(true)

    await page.mouse.move(0, 0)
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
    test.setTimeout(120_000)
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

  test('aligns desktop header padding (18px top, 40px sides) and all page containers', async ({
    page,
  }) => {
    test.setTimeout(90_000)

    for (const width of [1024, 1440, 1512]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' })

      const headerMetrics = await page.evaluate(() => {
        const logoLink = document.querySelector('header a[href="/"]')
        const contactLink = document.querySelector('header a[href="/contact"]')
        if (!logoLink || !contactLink) return null
        const logoRect = logoLink.getBoundingClientRect()
        const contactRect = contactLink.getBoundingClientRect()
        return {
          logoLeft: Math.round(logoRect.left),
          logoTop: Math.round(logoRect.top),
          ctaRightInset: Math.round(window.innerWidth - contactRect.right),
        }
      })

      expect(headerMetrics).not.toBeNull()
      expect(headerMetrics?.logoLeft).toBe(40)
      expect(headerMetrics?.logoTop).toBe(18)
      expect(headerMetrics?.ctaRightInset).toBe(40)
    }

    await page.setViewportSize({ width: 1440, height: 900 })
    for (const route of YATA_ROUTES) {
      await page.goto(`${BASE_URL}${route.path}`, { waitUntil: 'domcontentloaded' })
      const containers = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('[data-page-container]')).map((el) => {
          const style = window.getComputedStyle(el)
          const rect = el.getBoundingClientRect()
          return {
            paddingLeft: parseFloat(style.paddingLeft),
            paddingRight: parseFloat(style.paddingRight),
            maxWidth: style.maxWidth,
            left: Math.round(rect.left),
            width: Math.round(rect.width),
          }
        })
      })

      expect(containers.length).toBeGreaterThanOrEqual(3)
      for (const box of containers) {
        expect(box.paddingLeft).toBe(40)
        expect(box.paddingRight).toBe(40)
        expect(box.maxWidth).toBe('1512px')
        expect(box.left).toBe(0)
        expect(box.width).toBe(1440)
      }
    }

    await page.setViewportSize({ width: 1512, height: 900 })
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' })
    const heroLayout = await page.evaluate(() => {
      const heading = document.getElementById('home-hero-heading')
      const desc = document.querySelector('section[aria-labelledby="home-hero-heading"] p')
      if (!heading || !desc || !heading.parentElement || !desc.parentElement) return null
      const headingRect = heading.parentElement.getBoundingClientRect()
      const descRect = desc.parentElement.getBoundingClientRect()
      return {
        fontSize: parseFloat(window.getComputedStyle(heading).fontSize),
        titleWidth: Math.round(headingRect.width),
        descWidth: Math.round(descRect.width),
        horizontalGap: Math.round(descRect.left - headingRect.right),
        bottomDiff: Math.abs(Math.round(headingRect.bottom - descRect.bottom)),
      }
    })
    expect(heroLayout).not.toBeNull()
    expect(heroLayout?.fontSize).toBe(116)
    expect(heroLayout?.titleWidth).toBe(827)
    expect(heroLayout?.descWidth).toBe(368)
    expect(heroLayout?.horizontalGap).toBe(237)
    expect(heroLayout?.bottomDiff).toBeLessThanOrEqual(2)

    const aboutLayout = await page.evaluate(() => {
      const aboutRow = document.querySelector(
        'section[aria-labelledby="home-about-heading"] [data-page-container] > div:last-child',
      )
      if (!aboutRow || aboutRow.children.length < 2) return null
      const photoRect = aboutRow.children[0].getBoundingClientRect()
      const textCol = aboutRow.children[1]
      const textRect = textCol.getBoundingClientRect()
      const paragraphsBox = textCol.querySelector('.font-dm-sans')
      return {
        photoWidth: Math.round(photoRect.width),
        columnGap: Math.round(textRect.left - photoRect.right),
        textWidth: Math.round(textRect.width),
        paragraphsHeight: paragraphsBox
          ? Math.round(paragraphsBox.getBoundingClientRect().height)
          : null,
      }
    })
    expect(aboutLayout?.photoWidth).toBe(706)
    expect(aboutLayout?.columnGap).toBe(141)
    expect(aboutLayout?.textWidth).toBe(478)
    expect(aboutLayout?.paragraphsHeight).toBeGreaterThanOrEqual(426)
    expect(aboutLayout?.paragraphsHeight).toBeLessThanOrEqual(434)
  })

  test('slides button label up on hover, sweeps nav underline 0->100%, and removes transparent navbar border', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1512, height: 900 })
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' })

    const readTransparentHeaderState = () =>
      page.evaluate(() => {
        const header = document.querySelector('header')
        if (!header) return null
        const style = window.getComputedStyle(header)
        const hasVisibleShadow =
          style.boxShadow !== 'none' &&
          style.boxShadow
            .split(/,(?![^()]*\))/)
            .some(
              (layer) =>
                !/rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\s*\)\s+0px\s+0px\s+0px\s+0px/.test(layer),
            )
        return {
          borderBottomWidth: style.borderBottomWidth,
          hasVisibleShadow,
        }
      })

    expect(await readTransparentHeaderState()).toEqual({
      borderBottomWidth: '0px',
      hasVisibleShadow: false,
    })

    const navAboutLink = page.locator('header nav a[href="/about"]').first()
    const navUnderlineBefore = await navAboutLink.evaluate((node) => {
      const line = node.querySelector('span[aria-hidden="true"]')
      if (!line) return null
      const style = window.getComputedStyle(line)
      return {
        scaleX: new DOMMatrixReadOnly(style.transform).a,
        transitionProperty: style.transitionProperty,
      }
    })
    expect(navUnderlineBefore?.scaleX).toBe(0)
    expect(navUnderlineBefore?.transitionProperty).toContain('transform')

    await navAboutLink.hover()
    await expect
      .poll(async () => {
        return await navAboutLink.evaluate((node) => {
          const line = node.querySelector('span[aria-hidden="true"]')
          if (!line) return 0
          return new DOMMatrixReadOnly(window.getComputedStyle(line).transform).a
        })
      })
      .toBeGreaterThanOrEqual(0.98)

    const headerCta = page.locator('header a[href="/contact"]').first()
    const langSwitcherBeforeLeft = await page
      .locator('header [role="group"]')
      .first()
      .evaluate((node) => node.getBoundingClientRect().left)

    await headerCta.hover({ position: { x: 148, y: 20 } })
    await expect
      .poll(async () => {
        return await page.evaluate(() => {
          const langGroup = document.querySelector('header [role="group"]')
          const sparkleImg = document.querySelector('header a[data-header-cta] img')
          if (!langGroup || !sparkleImg) return null
          const sparkleOpacity = Number(
            window.getComputedStyle(sparkleImg.parentElement as HTMLElement).opacity,
          )
          return {
            langLeft: Math.round(langGroup.getBoundingClientRect().left),
            sparkleRightInset: Math.round(
              window.innerWidth - sparkleImg.getBoundingClientRect().right,
            ),
            sparkleOpacity,
          }
        })
      })
      .toEqual({
        langLeft: Math.round(langSwitcherBeforeLeft - 44),
        sparkleRightInset: 40,
        sparkleOpacity: 1,
      })

    const aboutCta = page.locator('main a[href="/about"]').first()

    for (const cta of [headerCta, aboutCta]) {
      await expect(cta).toBeVisible()
      await cta.scrollIntoViewIfNeeded()
      await cta.hover()

      await expect
        .poll(async () => {
          return await cta.evaluate((node) => {
            const incoming = node.querySelector('span[aria-hidden="true"]:not(:has(svg, img))')
            const outgoing = incoming?.previousElementSibling ?? null
            if (!incoming || !outgoing) return false
            const incomingStyle = window.getComputedStyle(incoming)
            const outgoingStyle = window.getComputedStyle(outgoing)
            const incomingY = new DOMMatrixReadOnly(incomingStyle.transform).m42
            const outgoingY = new DOMMatrixReadOnly(outgoingStyle.transform).m42
            return (
              incomingStyle.transitionProperty.includes('transform') &&
              Math.abs(incomingY) <= 1 &&
              outgoingY < -15
            )
          })
        })
        .toBe(true)

      const sparkleState = await cta.evaluate((node) => {
        const svg = node.querySelector('svg')
        return {
          svgTransform: svg ? window.getComputedStyle(svg).transform : null,
          hasOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
        }
      })

      expect(sparkleState.hasOverflow).toBe(false)
      if (sparkleState.svgTransform !== null) {
        expect(sparkleState.svgTransform).toBe('none')
      }
    }

    await page.goto(`${BASE_URL}/about`, { waitUntil: 'networkidle' })
    expect(await readTransparentHeaderState()).toEqual({
      borderBottomWidth: '0px',
      hasVisibleShadow: false,
    })

    const scrollCueState = await page.evaluate(() => {
      const cueWrapper = document.querySelector(
        'section[aria-labelledby="about-values-heading"] [data-page-container] button',
      )?.parentElement
      if (!cueWrapper) return null
      const btn = cueWrapper.querySelector('button')
      const svg = btn?.querySelector('svg')
      const label = cueWrapper.querySelector('span:last-child')
      if (!btn || !svg || !label) return null
      const btnRect = btn.getBoundingClientRect()
      const labelRect = label.getBoundingClientRect()
      const svgStyle = window.getComputedStyle(svg)
      return {
        centerDelta: Math.abs(
          btnRect.left + btnRect.width / 2 - (labelRect.left + labelRect.width / 2),
        ),
        animationName: svgStyle.animationName,
        animationIterationCount: svgStyle.animationIterationCount,
      }
    })
    expect(scrollCueState).not.toBeNull()
    expect(scrollCueState?.centerDelta).toBeLessThanOrEqual(1)
    expect(scrollCueState?.animationName).toBe('yata-arrow-nudge')
    expect(scrollCueState?.animationIterationCount).toBe('infinite')

    await page.goto(`${BASE_URL}/what-we-do`, { waitUntil: 'networkidle' })
    const whatWeDoCard = page
      .locator('section[aria-labelledby="what-we-do-programs-heading"] article')
      .first()
    const whatWeDoTitle = whatWeDoCard.locator('h3')
    await expect(whatWeDoTitle).toHaveCount(1)
    await whatWeDoCard.scrollIntoViewIfNeeded()

    const restingCardSnapshot = await whatWeDoCard.evaluate((node) => {
      const title = node.querySelector('h3')
      const panel = node.querySelector('[id^="what-we-do-panel-"]')
      const desc = node.querySelector('[id^="what-we-do-panel-"] p')
      const list = node.querySelector('[id^="what-we-do-panel-"] ul')
      const topBadge = node.querySelector('[id^="what-we-do-panel-"] img')
      if (!title || !panel || !desc || !list || !topBadge) return null
      const panelTop = panel.getBoundingClientRect().top
      return {
        titleOffset: title.getBoundingClientRect().top - panelTop,
        descOffset: desc.getBoundingClientRect().top - panelTop,
        listOffset: list.getBoundingClientRect().top - panelTop,
        badgeOffset: topBadge.getBoundingClientRect().top - panelTop,
      }
    })
    expect(restingCardSnapshot).not.toBeNull()

    await whatWeDoCard.hover()
    await expect
      .poll(async () => {
        return await whatWeDoCard.evaluate((node, beforeOffset) => {
          const title = node.querySelector('h3')
          const panel = node.querySelector('[id^="what-we-do-panel-"]')
          if (!title || !panel) return false
          const afterOffset = title.getBoundingClientRect().top - panel.getBoundingClientRect().top
          const panelOpacity = Number(window.getComputedStyle(panel).opacity)
          return beforeOffset - afterOffset >= 250 && panelOpacity >= 0.98
        }, restingCardSnapshot!.titleOffset)
      })
      .toBe(true)

    const spacingState = await whatWeDoCard.evaluate((node, before) => {
      const title = node.querySelector('h3')
      const panel = node.querySelector('[id^="what-we-do-panel-"]')
      const desc = node.querySelector('[id^="what-we-do-panel-"] p')
      const list = node.querySelector('[id^="what-we-do-panel-"] ul')
      const topBadge = node.querySelector('[id^="what-we-do-panel-"] img')
      if (!title || !panel || !desc || !list || !topBadge) return null
      const panelTop = panel.getBoundingClientRect().top
      const descTextRange = document.createRange()
      descTextRange.selectNodeContents(desc)
      const visualDescBottom = descTextRange.getBoundingClientRect().bottom
      return {
        titleToDesc: Math.round(desc.getBoundingClientRect().top - title.getBoundingClientRect().bottom),
        descBoxToList: Math.round(list.getBoundingClientRect().top - desc.getBoundingClientRect().bottom),
        visualDescToList: Math.round(list.getBoundingClientRect().top - visualDescBottom),
        descDrift: Math.round(Math.abs(desc.getBoundingClientRect().top - panelTop - before.descOffset)),
        listDrift: Math.round(Math.abs(list.getBoundingClientRect().top - panelTop - before.listOffset)),
        badgeDrift: Math.round(
          Math.abs(topBadge.getBoundingClientRect().top - panelTop - before.badgeOffset),
        ),
      }
    }, restingCardSnapshot!)
    expect(spacingState).not.toBeNull()
    expect(spacingState?.titleToDesc).toBeGreaterThanOrEqual(20)
    expect(spacingState?.descBoxToList).toBe(36)
    expect(spacingState?.visualDescToList).toBeGreaterThanOrEqual(55)
    expect(spacingState?.descDrift).toBeLessThanOrEqual(6)
    expect(spacingState?.listDrift).toBeLessThanOrEqual(6)
    expect(spacingState?.badgeDrift).toBeLessThanOrEqual(6)
  })
})
