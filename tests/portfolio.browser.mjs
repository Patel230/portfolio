import assert from 'node:assert/strict'
import { cp, mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import { chromium } from 'playwright'
import { build, preview } from 'vite'
import { getPageMetadata, pageMetadata } from '../src/data/pageMetadata.js'

let directory
let output
let server
let browser
let origin

before(async () => {
  directory = await mkdtemp(join(tmpdir(), 'portfolio-browser-'))
  output = join(directory, 'first')
  await build({ logLevel: 'error', build: { outDir: output } })
  server = await preview({
    configFile: false,
    logLevel: 'error',
    build: { outDir: output },
    preview: { host: '127.0.0.1', port: 0 }
  })
  origin = `http://127.0.0.1:${server.httpServer.address().port}`
  browser = await chromium.launch({ channel: process.env.PORTFOLIO_CHROMIUM_CHANNEL || undefined })
})

after(async () => {
  await browser?.close()
  await server?.close()
  if (directory) await rm(directory, { recursive: true, force: true })
})

test('serves route-specific metadata in HTML before JavaScript runs', async () => {
  for (const [path, page] of Object.entries(pageMetadata)) {
    const { title, url, image } = getPageMetadata(path, page)
    const response = await fetch(origin + path)
    assert.equal(response.status, 200, path)
    const html = await response.text()
    assert.ok(html.includes(`<title>${title.replaceAll('&', '&amp;')}</title>`), path)
    assert.ok(html.includes(`rel="canonical" href="${url}"`), path)
    assert.ok(html.includes(`property="og:image" content="${image}"`), path)
    assert.ok(!html.includes('__PAGE_'), path)
  }
})

test('traps focus in the mobile navigation and project gallery, then restores it', async () => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
    serviceWorkers: 'block'
  })
  try {
    const page = await context.newPage()
    page.setDefaultTimeout(8000)
    page.on('pageerror', error => console.error(error))
    const requested = []
    page.on('request', request => requested.push(request.url()))
    await page.goto(origin + '/gallery')
    const project = page.getByRole('button', { name: /^Open .* gallery/ }).first()
    await project.waitFor()

    const menu = page.getByRole('button', { name: 'Open navigation menu' })
    await menu.click()
    assert.equal(
      await page
        .getByRole('button', { name: 'Close navigation menu' })
        .getAttribute('aria-expanded'),
      'true'
    )
    const links = page.locator('#nav-menu')
    const first = links.getByRole('link', { name: 'Home', exact: true })
    const last = links.getByRole('link', { name: 'Contact', exact: true })
    await first.evaluate(el => {
      if (document.activeElement !== el) throw new Error('Menu did not receive initial focus')
    })
    await page.keyboard.press('Shift+Tab')
    await last.evaluate(el => {
      if (document.activeElement !== el) throw new Error('Reverse Tab did not wrap')
    })
    await page.keyboard.press('Tab')
    await first.evaluate(el => {
      if (document.activeElement !== el) throw new Error('Tab did not wrap')
    })
    const projectsMenu = links.getByRole('button', { name: 'Projects', exact: true })
    await projectsMenu.press('Enter')
    const creations = links.getByRole('link', { name: 'Creations', exact: true })
    const galleryLink = links.getByRole('link', { name: 'Gallery', exact: true })
    assert.equal(await creations.getAttribute('href'), '/creations')
    assert.equal(await galleryLink.getAttribute('href'), '/gallery')
    const menuItemBounds = await creations.boundingBox()
    assert.ok(
      menuItemBounds && menuItemBounds.x >= 0 && menuItemBounds.x + menuItemBounds.width <= 390
    )

    await page.keyboard.press('Escape')
    await menu.evaluate(el => {
      if (document.activeElement !== el) throw new Error('Menu opener did not regain focus')
    })

    await project.click()
    const dialog = page.getByRole('dialog')
    await dialog.waitFor()
    const close = dialog.getByRole('button', { name: 'Close gallery' })
    await close.evaluate(el => {
      if (document.activeElement !== el) throw new Error('Gallery did not receive initial focus')
    })
    await page.keyboard.press('Shift+Tab')
    const lastThumbnail = dialog.getByRole('button', { name: /^View image/ }).last()
    await lastThumbnail.evaluate(el => {
      if (document.activeElement !== el) throw new Error('Gallery focus escaped the dialog')
    })
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
    await project.evaluate(el => {
      if (document.activeElement !== el) throw new Error('Project card did not regain focus')
    })

    await page.getByRole('link', { name: 'Go to homepage' }).click()
    await page.waitForFunction(() => document.title === 'Lakshman Patel | Full Stack AI Engineer')
    assert.equal(
      await page.locator('meta[property="og:image"]').getAttribute('content'),
      getPageMetadata('/', pageMetadata['/']).image
    )
    assert.ok(!requested.some(url => /\/(SiteBackground|three\.module)-/.test(url)))
  } finally {
    await context.close()
  }
})

test('keeps desktop navigation and primary actions readable in both themes', async () => {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 950 },
    reducedMotion: 'reduce',
    serviceWorkers: 'block'
  })

  function contrast(el) {
    const luminance = color => {
      const srgb = color
        .match(/[\d.]+/g)
        .slice(0, 3)
        .map(channel => Number(channel) / 255)
      const linear = srgb.map(channel =>
        channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
      )
      return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]
    }
    const style = getComputedStyle(el)
    const bg =
      style.backgroundColor === 'rgba(0, 0, 0, 0)'
        ? getComputedStyle(document.body).backgroundColor
        : style.backgroundColor
    const values = [luminance(style.color), luminance(bg)].sort((a, b) => b - a)
    return (values[0] + 0.05) / (values[1] + 0.05)
  }

  try {
    const page = await context.newPage()
    await page.goto(origin)
    const trigger = page.getByRole('button', { name: 'Community' })
    const link = page.locator('#nav-menu').getByRole('link', { name: 'GitHub', exact: true })

    for (const theme of ['light', 'dark']) {
      if (theme === 'dark') await page.getByRole('button', { name: 'Switch to dark theme' }).click()
      assert.equal(await page.locator('html').getAttribute('data-theme'), theme)
      for (const name of ['See my work', 'Get in touch']) {
        const action = page.getByRole('link', { name, exact: true })
        assert.ok((await action.evaluate(contrast)) >= 4.5, `${theme} ${name}`)
      }

      await trigger.hover()
      const box = await link.boundingBox()
      assert.ok(box)
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 12 })
      assert.equal(await trigger.getAttribute('aria-expanded'), 'true', `${theme} hover path`)
      assert.ok((await link.evaluate(contrast)) >= 4.5, `${theme} hovered dropdown item`)

      await page.mouse.move(20, 100)
      await trigger.focus()
      await trigger.press('Enter')
      await page.keyboard.press('Tab')
      await page.keyboard.press('Tab')
      assert.equal(await link.evaluate(el => el === document.activeElement), true)
      assert.ok((await link.evaluate(contrast)) >= 4.5, `${theme} focused dropdown item`)
      await page.keyboard.press('Escape')
      assert.equal(await trigger.evaluate(el => el === document.activeElement), true)
      assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
    }
  } finally {
    await context.close()
  }
})

test('switches featured projects on mobile and links back to homepage sections', async () => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
    serviceWorkers: 'block'
  })
  try {
    const page = await context.newPage()
    await page.goto(origin)
    const panel = page.locator('#hero-projects')
    const group = page.getByRole('group', { name: 'Select featured projects' })
    const buttons = group.getByRole('button')
    await buttons.first().waitFor()
    assert.equal(await buttons.count(), 3)
    for (const [index, name] of ['GrayCodeAI', 'Vaultly', 'Tracker'].entries()) {
      const button = buttons.nth(index)
      await button.tap()
      assert.equal(await button.getAttribute('aria-pressed'), 'true')
      assert.equal(await group.locator('[aria-pressed="true"]').count(), 1)
      assert.match(await panel.innerText(), new RegExp(name))
    }
    await buttons.first().press('Space')
    assert.equal(
      await panel.getByRole('link', { name: /GrayCodeAI/ }).getAttribute('href'),
      'https://graycodeai.com/'
    )

    for (const [label, id] of [
      ['Projects', 'projects'],
      ['Gallery', 'gallery'],
      ['About', 'about']
    ]) {
      await page.goto(origin + '/gallery')
      const heading = await page.locator('main .page-intro').boundingBox()
      const navbar = await page.getByRole('navigation', { name: 'Main navigation' }).boundingBox()
      assert.ok(Math.abs(heading.y - navbar.height) <= 2, 'section hero starts below the navbar')
      await page
        .getByRole('navigation', { name: 'Site', exact: true })
        .getByRole('link', { name: label, exact: true })
        .click()
      await page.waitForURL(`${origin}/#${id}`)
      await page.locator(`#${id}`).waitFor()
    }
  } finally {
    await context.close()
  }
})

test('boots a cached route offline and activates a new build without deleting other caches', async () => {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  try {
    const page = await context.newPage()
    page.setDefaultTimeout(8000)
    page.on('pageerror', error => console.error(error))
    await page.addInitScript(() => {
      sessionStorage.setItem(
        'navigation-count',
        String(1 + Number(sessionStorage.getItem('navigation-count')))
      )
    })
    await page.goto(origin)
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller))
    assert.equal(await page.evaluate(() => sessionStorage.getItem('navigation-count')), '1')
    const oldCache = await page.evaluate(async () => {
      await caches.open('unrelated-cache')
      return (await caches.keys()).find(name => name.startsWith('portfolio-'))
    })
    assert.match(oldCache, /^portfolio-[a-f0-9]{16}$/)

    await context.setOffline(true)
    const offlineResponse = await page.goto(origin + '/gallery?offline=1')
    assert.equal(offlineResponse?.fromServiceWorker(), true)
    await page.getByRole('heading', { level: 1, name: 'Project Gallery' }).waitFor()
    await context.setOffline(false)

    const updated = join(directory, 'second')
    const buildLabel = 'Browser smoke test update'
    await build({
      logLevel: 'error',
      build: { outDir: updated },
      define: { __BUILD_DATE__: JSON.stringify(buildLabel) }
    })
    await cp(updated, output, { recursive: true })
    await page
      .evaluate(async () => {
        const registration = await navigator.serviceWorker.ready
        await registration.update()
      })
      .catch(error => {
        if (!String(error).includes('Execution context was destroyed')) throw error
      })

    await page.waitForFunction(
      label => document.querySelector('.footer-version')?.textContent.includes(label),
      buildLabel
    )
    assert.equal(await page.evaluate(() => sessionStorage.getItem('navigation-count')), '3')
    const cacheNames = await page.evaluate(() => caches.keys())
    assert.ok(cacheNames.includes('unrelated-cache'))
    assert.ok(!cacheNames.includes(oldCache))
    assert.equal(cacheNames.filter(name => name.startsWith('portfolio-')).length, 1)

    const worker = await readFile(join(output, 'sw.js'), 'utf8')
    assert.ok(!worker.includes('__BUILD_ID__'))
    assert.ok(!worker.includes('__PRECACHE_URLS__'))
    assert.ok(!worker.includes('/three.module-'))
  } finally {
    await context.close()
  }
})
