import assert from 'node:assert/strict'
import { cp, mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import { chromium } from 'playwright'
import { build, preview } from 'vite'
import { getPageMetadata, pageMetadata } from '../src/data/pageMetadata.js'

const rendererFile = /\/(?:three-core|threeRenderer|three\.module)-/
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
    assert.ok(html.includes('name="robots" content="index, follow"'), path)
    assert.ok(!html.includes('__PAGE_'), path)
  }
})

test('publishes a not-found page for everything else', async () => {
  const html = await readFile(join(output, '404.html'), 'utf8')
  assert.ok(html.includes('<title>404 - Page Not Found | Lakshman Patel</title>'))
  assert.ok(html.includes('name="robots" content="noindex"'))
  assert.ok(!html.includes('__PAGE_'))
})

test('keeps creation filters on reload and shares a specific screenshot without leaking search terms', async () => {
  const page = await browser.newPage({
    viewport: { width: 360, height: 800 },
    reducedMotion: 'reduce',
    serviceWorkers: 'block'
  })
  try {
    await page.addInitScript(() =>
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: async value => {
            window.lastCopy = value
          }
        }
      })
    )
    await page.goto(origin + '/creations')
    const field = page.locator('#creations-search')
    await field.waitFor()
    const cards = page.locator('#creations-results article')
    const total = await cards.count()
    assert.ok(total > 0)
    assert.equal(await cards.locator('.preview img').count(), total)
    await field.pressSequentially('Postly')
    await page.getByLabel('Filter by technology').selectOption('React')
    const live = page.getByRole('button', { name: /^Live 1$/ })
    await live.click()
    await page.waitForURL(url => url.searchParams.get('status') === 'live')
    await page.reload()
    await field.waitFor()
    assert.equal(await field.inputValue(), 'Postly')
    assert.equal(await page.getByLabel('Filter by technology').inputValue(), 'React')
    assert.equal(await live.getAttribute('aria-pressed'), 'true')
    assert.equal(await cards.count(), 1)
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true
    )
    await page.getByRole('button', { name: /^Open Postly gallery/ }).click()
    const dialog = page.getByRole('dialog')
    await dialog.waitFor()
    await page.keyboard.press('ArrowRight')
    await dialog.getByRole('button', { name: 'Copy link' }).click()
    const url = await page.evaluate(() => window.lastCopy)
    assert.equal(url, origin + '/gallery?project=postly&image=2')
    const image = await dialog.locator('img.carousel-image').getAttribute('src')
    await page.keyboard.press('Escape')
    await page.getByRole('button', { name: 'Reset filters' }).click()
    await page.waitForURL(origin + '/creations')
    assert.equal(await cards.count(), total)

    await page.goto(url)
    await dialog.waitFor()
    assert.equal(await dialog.locator('img.carousel-image').getAttribute('src'), image)
    assert.equal(await dialog.getByText('Full size').getAttribute('href'), image)
    await page.keyboard.press('ArrowRight')
    await page.waitForURL(url => url.searchParams.get('image') === '3')
    await page.evaluate(() => {
      navigator.clipboard.writeText = async () => {
        throw new Error('Denied')
      }
    })
    await dialog.getByRole('button', { name: 'Copy link' }).click()
    assert.equal(await dialog.getByLabel('Screenshot link to copy').inputValue(), page.url())
    await page.keyboard.press('Escape')
    await page.waitForURL(origin + '/gallery')
    await page.goto(origin + '/gallery?project=postly&image=99999')
    await page.locator('#gallery-search').waitFor()
    assert.equal(await dialog.count(), 0)
    await page.getByLabel('Filter by technology').selectOption('Rust')
    await page.waitForURL(url => url.searchParams.get('tech') === 'Rust')
    assert.ok((await page.locator('#gallery-results li').count()) > 0)
    assert.equal(await dialog.count(), 0)
  } finally {
    await page.close()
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
    assert.ok(!requested.some(url => url.includes('/SiteBackground-') || rendererFile.test(url)))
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
      assert.equal(
        await page.locator('meta[name="theme-color"]').getAttribute('content'),
        theme === 'dark' ? '#0d0b18' : '#f8f8fc'
      )
      for (const name of ['See my work', 'Get in touch']) {
        const action = page.getByRole('link', { name, exact: true })
        assert.ok((await action.evaluate(contrast)) >= 4.5, `${theme} ${name}`)
      }
      assert.ok(
        (await page.locator('.promo-btn').evaluate(contrast)) >= 4.5,
        `${theme} RiverRaftLabs`
      )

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
    await page.evaluate(() => document.fonts.ready)
    const initialHeight = (await panel.boundingBox()).height
    for (const [index, name] of ['GrayCodeAI', 'Vaultly', 'Tracker'].entries()) {
      const button = buttons.nth(index)
      await button.tap()
      assert.equal(await button.getAttribute('aria-pressed'), 'true')
      assert.equal(await group.locator('[aria-pressed="true"]').count(), 1)
      assert.match(await panel.innerText(), new RegExp(name))
      assert.equal((await panel.boundingBox()).height, initialHeight)
      const links = panel.getByRole('link')
      assert.equal(await links.count(), 3)
      for (const link of await links.all()) {
        assert.match(await link.getAttribute('href'), /^https:\/\//)
      }
    }
    await buttons.first().press('Space')
    assert.equal(
      await panel.getByRole('link', { name: /GrayCodeAI/ }).getAttribute('href'),
      'https://graycodeai.com/'
    )
    await buttons.first().press('ArrowLeft')
    assert.equal(await buttons.last().evaluate(el => el === document.activeElement), true)
    assert.match(await panel.innerText(), /Tracker/)
    await buttons.last().press('ArrowRight')
    assert.match(await panel.innerText(), /GrayCodeAI/)
    const swipe = (dx, dy) =>
      panel.evaluate(
        (el, [x, y]) => {
          const point = (clientX, clientY) =>
            new Touch({ identifier: 1, target: el, clientX, clientY })
          el.dispatchEvent(new TouchEvent('touchstart', { touches: [point(190, 200)] }))
          el.dispatchEvent(
            new TouchEvent('touchend', {
              changedTouches: [point(190 + x, 200 + y)],
              cancelable: true
            })
          )
        },
        [dx, dy]
      )
    await swipe(-60, 140)
    assert.match(await panel.innerText(), /GrayCodeAI/)
    await swipe(-110, 4)
    assert.match(await panel.innerText(), /Vaultly/)
    await swipe(120, 6)
    assert.match(await panel.innerText(), /GrayCodeAI/)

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

test('skips the renderer with Data Saver and checks WebGL support before downloading Three.js', async () => {
  const page = await browser.newPage({ serviceWorkers: 'block', reducedMotion: 'no-preference' })
  const requests = []
  page.on('request', request => requests.push(request.url()))
  try {
    await page.addInitScript(() => {
      const connection = Object.assign(new EventTarget(), { saveData: true })
      Object.defineProperty(navigator, 'connection', { value: connection })
      const getContext = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        if (type === 'webgl2') {
          window.checkedWebGL = true
          return null
        }
        return getContext.call(this, type, ...args)
      }
    })
    await page.goto(origin)
    await page.locator('.hero-title').waitFor()
    await page.evaluate(() => new Promise(resolve => requestIdleCallback(() => resolve())))
    assert.ok(!requests.some(url => url.includes('/SiteBackground-') || rendererFile.test(url)))
    await page.evaluate(() => {
      navigator.connection.saveData = false
      navigator.connection.dispatchEvent(new Event('change'))
    })
    await page.waitForFunction(() => window.checkedWebGL, null, { timeout: 6000 })
    assert.ok(!requests.some(url => rendererFile.test(url)))
    await page.evaluate(() => {
      navigator.connection.saveData = true
      navigator.connection.dispatchEvent(new Event('change'))
    })
    await page.locator('.site-bg').waitFor({ state: 'detached' })
    assert.ok(await page.locator('.hero-title').isVisible())
  } finally {
    await page.close()
  }
})

test('pauses WebGL behind overlays and resumes after dismissal', async t => {
  const page = await browser.newPage({ serviceWorkers: 'block', reducedMotion: 'no-preference' })
  page.setDefaultTimeout(8000)
  try {
    if (
      !(await page.evaluate(() => Boolean(document.createElement('canvas').getContext('webgl2'))))
    ) {
      t.skip('WebGL2 unavailable on this Chrome installation')
      return
    }
    await page.addInitScript(() => {
      const proto = WebGL2RenderingContext.prototype
      const draw = proto.drawElementsInstanced
      window.instancedDraws = 0
      proto.drawElementsInstanced = function (...args) {
        if (this.canvas.classList.contains('site-bg')) window.instancedDraws++
        return draw.apply(this, args)
      }
    })
    await page.goto(origin + '/gallery')
    await page.waitForFunction(() => window.instancedDraws > 0)
    for (const target of ['.palette-trigger', '.gallery-item']) {
      await page.locator(target).first().click()
      await page.getByRole('dialog').waitFor()
      const counts = await page.evaluate(async () => {
        const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
        await frame()
        await frame()
        const before = window.instancedDraws
        for (let i = 0; i < 8; i++) await frame()
        return [before, window.instancedDraws]
      })
      assert.equal(counts[0], counts[1], target)
      await page.keyboard.press('Escape')
      await page.waitForFunction(before => window.instancedDraws > before, counts[1])
    }
  } finally {
    await page.close()
  }
})

test('pauses the 10-second carousel while reading and honors live motion changes', async () => {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    reducedMotion: 'no-preference',
    serviceWorkers: 'block'
  })
  try {
    await page.clock.install()
    await page.goto(origin)
    const panel = page.locator('#hero-projects')
    const first = panel.getByRole('link').first()
    await first.waitFor()
    await page.locator('.cursor-trail').waitFor({ state: 'attached' })
    await page.waitForFunction(() =>
      document.querySelector('.hero-scene')?.classList.contains('is-visible')
    )
    await page.clock.fastForward(10100)
    assert.match(await panel.innerText(), /Vaultly/)
    await first.focus()
    await page.clock.fastForward(10500)
    assert.match(await panel.innerText(), /Vaultly/)
    await page.getByRole('button', { name: 'Pause featured projects' }).click()
    assert.equal(await page.locator('.rotation-progress').count(), 0)
    await page.clock.fastForward(10500)
    assert.match(await panel.innerText(), /Vaultly/)
    await page.getByRole('button', { name: 'Resume featured projects' }).click()
    await page.locator('.rotation-progress').waitFor({ state: 'attached' })
    await page.clock.fastForward(10100)
    assert.match(await panel.innerText(), /Tracker/)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.getByRole('button', { name: 'Pause featured projects' }).waitFor({ state: 'hidden' })
    await page
      .locator('.cursor-trail, .cursor-glow, .site-bg')
      .first()
      .waitFor({ state: 'detached' })
    await page.clock.fastForward(10500)
    assert.match(await panel.innerText(), /Tracker/)
  } finally {
    await page.close()
  }
})

test('keeps the homepage readable across phone, tablet and desktop widths', async () => {
  const page = await browser.newPage({ reducedMotion: 'reduce', serviceWorkers: 'block' })
  try {
    await page.goto(origin)
    await page.locator('.raft-panel').waitFor()
    await page.evaluate(() => document.fonts.ready)
    for (const width of [320, 360, 390, 480, 640, 768, 1024, 1180, 1280, 1440]) {
      await page.setViewportSize({ width, height: 768 })
      const layout = await page.evaluate(() => {
        const box = selector => document.querySelector(selector).getBoundingClientRect()
        const rows = {}
        // The label shares the grid with the founder links
        for (const cell of document.querySelectorAll('.hero-affiliations > *')) {
          const { top } = cell.getBoundingClientRect()
          rows[top] = (rows[top] || 0) + 1
        }
        const panel = box('.raft-panel')
        return {
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          menuRight: box('.mobile-menu-btn').right,
          headingLines: Math.round(
            box('h1').height / parseFloat(getComputedStyle(document.querySelector('h1')).lineHeight)
          ),
          rows: Object.values(rows),
          clippedFounders: [...document.querySelectorAll('.brand-chip')]
            .filter(chip => chip.scrollWidth > chip.clientWidth || chip.scrollHeight > 52)
            .map(chip => chip.textContent),
          thumbGaps: [...document.querySelectorAll('#projects .compact')].map(
            card =>
              card.querySelector('.row-main').getBoundingClientRect().left -
              card.querySelector('.row-thumb').getBoundingClientRect().right
          ),
          actions: box('.hero-links').bottom,
          panelLeft: panel.left,
          headlineRight: box('h1').right,
          panelRight: panel.right,
          panelBottom: panel.bottom,
          next: box('#projects').top
        }
      })
      assert.ok(layout.overflow <= 0 && layout.menuRight <= width, 'navigation at ' + width)
      assert.ok(
        layout.panelRight <= width && layout.panelBottom <= layout.next,
        'panel at ' + width
      )
      assert.equal(layout.headingLines, 3, 'headline at ' + width)
      assert.ok(
        layout.rows.every(n => n === layout.rows[0]),
        'founder links at ' + width
      )
      assert.deepEqual(layout.clippedFounders, [], 'founder names at ' + width)
      assert.equal(layout.thumbGaps.length, 3)
      assert.ok(
        layout.thumbGaps.every(gap => gap > 0),
        'project thumbnails beside their text at ' + width
      )
      if (width >= 1024) {
        assert.ok(layout.panelLeft >= layout.headlineRight, 'separate columns at ' + width)
        assert.ok(layout.panelBottom <= 768 && layout.actions <= 768, 'desktop at ' + width)
      }
    }
    const founders = page.getByRole('group', { name: 'Founder of' }).getByRole('link')
    assert.equal(await founders.count(), 7)
    assert.equal(await founders.last().getAttribute('href'), 'https://lean-prover.org/')
    assert.equal(await page.locator('#contact .contact-grid').getByRole('link').count(), 6)
    assert.equal(await page.locator('#projects .row-thumb-img').count(), 6)
    await page.locator('#projects').scrollIntoViewIfNeeded()
    for (const image of await page.locator('#projects .row-thumb-img').all()) {
      await image.evaluate(el => el.decode())
      assert.equal(await image.evaluate(el => el.currentSrc.startsWith('data:')), false)
    }
  } finally {
    await page.close()
  }
})

test('opens the next page at its top after following a link far down the homepage', async () => {
  const page = await browser.newPage({ reducedMotion: 'no-preference', serviceWorkers: 'block' })
  page.setDefaultTimeout(8000)
  try {
    await page.goto(origin)
    await page.locator('#gallery .feature').waitFor()
    const [from, to] = await page.evaluate(async () => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' })
      const start = window.scrollY
      document.querySelector('.footer a[href="/creations"]').click()
      const limit = performance.now() + 6000
      while (!document.querySelector('#creations-search')) {
        if (performance.now() > limit) throw new Error('/creations did not open')
        await new Promise(resolve => setTimeout(resolve, 10))
      }
      // The page is still fading in. A smooth scroll would need about a second to arrive.
      await new Promise(resolve => setTimeout(resolve, 100))
      return [start, window.scrollY]
    })
    assert.ok(from > 2000)
    assert.equal(to, 0)
  } finally {
    await page.close()
  }
})

test('returns to the same place on the homepage after going back', async () => {
  for (const reducedMotion of ['reduce', 'no-preference']) {
    const page = await browser.newPage({ reducedMotion, serviceWorkers: 'block' })
    page.setDefaultTimeout(8000)
    try {
      await page.goto(origin)
      await page.locator('#gallery .feature').waitFor()
      const left = await page.evaluate(() => {
        document.querySelector('#github').scrollIntoView({ behavior: 'instant' })
        return window.scrollY
      })
      await page.locator('.footer a[href="/creations"]').evaluate(link => link.click())
      await page.locator('#creations-search').waitFor()
      // Being further down than this page is long is what used to lose the place.
      assert.ok(left > (await page.evaluate(() => document.body.scrollHeight - innerHeight)))
      await page.goBack()
      await page.locator('#gallery .feature').waitFor()
      await page.waitForFunction(y => Math.abs(window.scrollY - y) < 2, left)
    } finally {
      await page.close()
    }
  }
})

test('keeps the place on the page after a reload', async () => {
  const page = await browser.newPage({ reducedMotion: 'no-preference', serviceWorkers: 'block' })
  page.setDefaultTimeout(8000)
  try {
    for (const path of ['/', '/creations', '/gallery', '/blog']) {
      await page.goto(origin + path)
      await page.locator(path === '/' ? '#gallery .feature' : 'main h1').waitFor()
      const left = await page.evaluate(() => {
        window.scrollTo({ top: document.body.scrollHeight * 0.7, behavior: 'instant' })
        return window.scrollY
      })
      assert.ok(left > 1000, path)
      await page.reload()
      await page.waitForFunction(y => Math.abs(window.scrollY - y) < 2, left)
    }
  } finally {
    await page.close()
  }
})

test('opens links to a homepage section at that section', async () => {
  for (const reducedMotion of ['reduce', 'no-preference']) {
    const page = await browser.newPage({ reducedMotion, serviceWorkers: 'block' })
    page.setDefaultTimeout(8000)
    const arrives = async () => {
      await page.locator('#gallery .feature').waitFor()
      // A new page slides the last 8px into place.
      await page.waitForFunction(() => {
        const padding = getComputedStyle(document.documentElement).scrollPaddingTop
        const { top } = document.querySelector('#contact').getBoundingClientRect()
        return Math.abs(top - Number.parseFloat(padding)) < 10
      })
    }
    try {
      await page.goto(origin + '/#contact')
      await arrives()
      await page.goto(origin + '/blog')
      await page
        .locator('a[href="/#contact"]')
        .first()
        .evaluate(link => link.click())
      await arrives()
    } finally {
      await page.close()
    }
  }
})

test('opens pages from a tab whose files a new release has replaced', async () => {
  const page = await browser.newPage({ reducedMotion: 'reduce', serviceWorkers: 'block' })
  page.setDefaultTimeout(8000)
  try {
    let loads = 0
    page.on('request', request => {
      if (request.isNavigationRequest()) loads++
    })
    await page.route('**/assets/js/PocsView-*.js', route =>
      loads === 1
        ? route.fulfill({ status: 404, contentType: 'text/html', body: '' })
        : route.continue()
    )
    await page.goto(origin)
    await page.locator('.footer a[href="/creations"]').evaluate(link => link.click())
    await page.locator('#creations-search').waitFor()
    assert.equal(loads, 2)
  } finally {
    await page.close()
  }
})

test('highlights the section being read after a jump down the homepage', async () => {
  const page = await browser.newPage({ reducedMotion: 'reduce', serviceWorkers: 'block' })
  page.setDefaultTimeout(8000)
  try {
    await page.goto(origin)
    await page.locator('#gallery .feature').waitFor()
    const active = page.locator('.nav-link.active')
    await active.getByText('Home').waitFor()
    // The banners sit between the gallery and the open source section.
    await page.evaluate(() => {
      const { top, height } = document.querySelector('.promo').getBoundingClientRect()
      window.scrollTo(0, window.scrollY + top + height / 2 - innerHeight * 0.25)
    })
    await active.getByText('Projects').waitFor()
    await page.evaluate(() => window.scrollTo(0, 0))
    await active.getByText('Home').waitFor()
  } finally {
    await page.close()
  }
})

test('browses all homepage galleries and opens screenshot search results from home and gallery', async () => {
  const { galleryProjects } = await import('../src/data/gallery.js')
  const page = await browser.newPage({ reducedMotion: 'reduce', serviceWorkers: 'block' })
  page.setDefaultTimeout(6000)
  try {
    await page.goto(origin + '/#gallery')
    const gallery = page.locator('#gallery')
    const preview = gallery.locator('.feature')
    await preview.waitFor()
    await page.locator('.nav-link.active').getByText('Projects').waitFor()
    for (const width of [320, 375, 768, 800, 1280]) {
      await page.setViewportSize({ width, height: 812 })
      assert.ok(await gallery.evaluate(el => el.scrollWidth <= innerWidth))
    }
    const next = gallery.getByRole('button', { name: 'Next project' })
    for (const project of galleryProjects) {
      assert.equal(await preview.locator('strong').innerText(), project.name)
      await next.click()
    }
    assert.equal(await preview.locator('strong').innerText(), galleryProjects[0].name)
    await gallery.getByRole('button', { name: 'Previous project' }).click()
    assert.equal(await preview.locator('strong').innerText(), galleryProjects.at(-1).name)
    await gallery.getByRole('button', { name: 'React', exact: true }).click()
    await gallery.getByRole('button', { name: 'Preview GraphDone' }).click()
    await preview.click()
    await page.getByRole('dialog', { name: 'GraphDone gallery' }).waitFor()
    await page.keyboard.press('Escape')
    await page.getByRole('dialog').waitFor({ state: 'hidden' })
    assert.ok(await preview.evaluate(el => el === document.activeElement))

    for (const [query, name] of [
      ['MeshDone', 'MeshDone'],
      ['React', 'ReadDone'],
      ['vue', 'MeshDone']
    ]) {
      await page.keyboard.press('Control+k')
      const field = page.getByRole('combobox', { name: 'Search portfolio' })
      await field.waitFor()
      await field.fill(query)
      await page.getByRole('option', { name: new RegExp(name + '.*Screenshots') }).waitFor()
      await field.press('Enter')
      await page.getByRole('dialog', { name: name + ' gallery' }).waitFor()
      assert.equal(new URL(page.url()).searchParams.get('project'), name.toLowerCase())
      await page.keyboard.press('Escape')
      await page.waitForURL(origin + '/gallery')
      await page.getByRole('dialog').waitFor({ state: 'hidden' })
    }
  } finally {
    await page.close()
  }
})

test('connects featured work to the correct case studies and screenshot galleries', async () => {
  const page = await browser.newPage({ reducedMotion: 'reduce', serviceWorkers: 'block' })
  page.setDefaultTimeout(5000)
  try {
    await page.goto(origin)
    const projects = page.locator('#projects')
    for (const name of ['Reflect', 'GraphDone', 'Trace']) {
      await projects.getByRole('link', { name: 'Read ' + name + ' case study' }).click()
      await page.getByRole('link', { name: 'Visit ' + name }).waitFor()
      assert.equal(new URL(page.url()).searchParams.get('project'), name.toLowerCase())
      await page.goBack()
    }
    await page.setViewportSize({ width: 375, height: 812 })
    await projects.getByRole('button', { name: 'Preview GraphDone gallery' }).click()
    await page.getByRole('dialog', { name: 'GraphDone gallery' }).waitFor()
    await page.keyboard.press('Escape')
    await page.getByRole('dialog').waitFor({ state: 'hidden' })
    for (const name of ['Awesome Horizon', 'Postly', 'GATE 2027']) {
      const trigger = projects.getByRole('button', { name: 'View ' + name + ' screenshots' })
      await trigger.click()
      await page.getByRole('dialog', { name: name + ' gallery' }).waitFor()
      await page.keyboard.press('Escape')
      await page.getByRole('dialog').waitFor({ state: 'hidden' })
      assert.equal(await trigger.evaluate(el => el === document.activeElement), true)
    }
    await page.getByRole('link', { name: 'Read my journey' }).click()
    await page.waitForURL(origin + '/blog')
  } finally {
    await page.close()
  }
})

test('opens fleet monitoring from the hero and explains the simulated alert threshold', async () => {
  const page = await browser.newPage({
    viewport: { width: 375, height: 812 },
    reducedMotion: 'reduce',
    serviceWorkers: 'block'
  })
  page.setDefaultTimeout(6000)
  try {
    await page.goto(origin)
    const story = page.getByRole('link', { name: 'incident response time by 40%' })
    const impact = page.getByRole('link', { name: 'Fleet monitoring case study' })
    assert.equal(await story.getAttribute('href'), await impact.getAttribute('href'))
    await story.click()
    await page.getByRole('heading', { name: 'When a tractor goes quiet' }).waitFor()
    const example = page.getByRole('region', { name: 'Interactive workflow example' })
    assert.match(await example.innerText(), /Simulated telemetry/)
    const slider = example.getByRole('slider')
    assert.equal(await slider.inputValue(), '2')
    for (const width of [320, 390, 768, 801, 1280]) {
      await page.setViewportSize({ width, height: 812 })
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    }
    await slider.press('Home')
    for (const count of [2, 1, 1, 1, 0]) {
      assert.equal(await example.locator('.alert').count(), count)
      assert.match(await example.locator('output').innerText(), new RegExp('^' + count + ' alert'))
      await slider.press('ArrowRight')
    }
    await page.getByRole('link', { name: 'Reflect', exact: true }).click()
    await page.getByRole('link', { name: 'Monarch Tractor', exact: true }).click()
    assert.equal(await slider.inputValue(), '2')
  } finally {
    await page.close()
  }
})

test('connects practical skills, releases and the contact résumé to their destinations', async () => {
  const page = await browser.newPage({
    viewport: { width: 375, height: 812 },
    reducedMotion: 'reduce',
    serviceWorkers: 'block'
  })
  page.setDefaultTimeout(6000)
  try {
    await page.goto(origin + '/#skills')
    const skills = page.locator('#skills')
    await skills.waitFor()
    assert.equal(await skills.getByRole('link').count(), 3)
    assert.equal(await skills.locator('details').evaluate(el => el.open), false)
    await skills.locator('summary').click()
    assert.equal(await skills.locator('details .skill-category:visible').count(), 9)
    await skills.locator('summary').click()
    await skills.getByRole('link', { name: /Monarch Tractor/ }).click()
    await page.waitForURL(origin + '/#impact')
    const releases = page.locator('#github .release-list a')
    assert.equal(await releases.count(), 2)
    for (const release of await releases.all()) {
      const version = await release.locator('small').innerText()
      assert.ok((await release.getAttribute('href')).endsWith('/releases/tag/' + version))
    }
    const [file] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#contact').getByRole('link', { name: 'Download résumé' }).click()
    ])
    assert.deepEqual(
      await readFile(await file.path()),
      await readFile(join(output, 'lakshman-patel-resume.pdf'))
    )
    await skills.getByRole('link', { name: /Reflect/ }).click()
    await page.waitForURL(url => url.searchParams.get('project') === 'reflect')
    await page.getByRole('heading', { name: 'Outcome' }).waitFor()
    const demo = page.getByRole('region', { name: 'Interactive workflow example' })
    await demo.getByLabel('Allow edits').check()
    await demo.getByLabel('Model').selectOption('Model B')
    assert.equal(await demo.locator('output').innerText(), 'Model B · Read and edit')
    await page.getByRole('link', { name: 'GraphDone', exact: true }).click()
    assert.equal(await demo.getByLabel('API tests').isChecked(), false)
    await page.getByRole('link', { name: 'Reflect', exact: true }).click()
    assert.equal(await demo.getByLabel('Allow edits').isChecked(), false)
  } finally {
    await page.close()
  }
})

test('explores the public GitHub recap by year and month on mobile and desktop', async () => {
  const years = JSON.parse(
    await readFile(new URL('../src/data/githubYears.json', import.meta.url), 'utf8')
  )
  const page = await browser.newPage({
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
    hasTouch: true
  })
  try {
    await page.goto(origin + '/#github')
    const recap = page.getByRole('region', { name: 'My year in code' })
    await recap.waitFor()
    await page.evaluate(() => document.fonts.ready)
    for (const width of [320, 390, 900, 1440]) {
      await page.setViewportSize({ width, height: 844 })
      for (const year of years) {
        await recap.getByRole('button', { name: String(year.year), exact: true }).tap()
        const total = year.months.reduce((a, b) => a + b, 0)
        assert.equal(await recap.locator('.total').innerText(), total.toLocaleString('en-US'))
        const chart = recap.getByRole('group', { name: year.year + ' monthly contributions' })
        const bars = chart.getByRole('button')
        assert.equal(await bars.count(), 12)
        const peak = Math.max(...year.months)
        assert.equal(await bars.nth(year.months.indexOf(peak)).getAttribute('aria-pressed'), 'true')
        await bars.first().tap()
        assert.match(await recap.locator('.readout').innerText(), /January/)
        await bars.first().press('End')
        const last = new Date(year.through).getUTCMonth()
        assert.equal(await bars.nth(last).getAttribute('aria-pressed'), 'true')
        assert.ok(
          await recap.evaluate(el => el.scrollWidth <= el.clientWidth),
          'recap fits at ' + width
        )
        assert.ok(
          await chart.evaluate(el => el.scrollWidth <= el.clientWidth),
          'chart fits at ' + width
        )
      }
    }
    assert.equal(
      await recap.getByRole('link', { name: 'Get your Git Wrapped' }).getAttribute('href'),
      'https://git-wrapped.com/'
    )
  } finally {
    await page.close()
  }
})

test('routes local prompts to interactive diagrams and runs terminal commands', async () => {
  const page = await browser.newPage({ reducedMotion: 'reduce', serviceWorkers: 'block' })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.setDefaultTimeout(5000)
  try {
    await page.goto(origin + '/lab')
    for (const [width, view] of [
      [320, 'playground'],
      [375, 'cases'],
      [768, 'terminal'],
      [1280, 'setup']
    ]) {
      await page.setViewportSize({ width, height: 810 })
      await page.locator('.lab nav a[href$="' + view + '"]').click()
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    }
    await page.getByRole('link', { name: 'AI playground', exact: true }).click()
    await page.locator('#prompt').fill('zzzzz')
    await page.getByText('Run workflow').click()
    await page.getByText('No matching terms found.').waitFor()
    for (const [name, task] of [
      ['GraphDone', 'Find blocked tasks'],
      ['Reflect', 'Switch models'],
      ['Trace', 'Undo an agent'],
      ['Monarch Tractor', 'Investigate missing tractor telemetry']
    ]) {
      await page.getByRole('button', { name: new RegExp(task) }).click()
      const sample = page.getByRole('region', { name: 'Interactive workflow example' })
      if (name === 'Monarch Tractor') {
        const threshold = sample.getByRole('slider')
        await threshold.press('Home')
        assert.match(await sample.locator('output').innerText(), /^2 alerts/)
        await threshold.press('End')
        assert.match(await sample.locator('output').innerText(), /^0 alerts/)
      } else if (name === 'Trace') {
        await sample.getByText('Rewind').click()
        assert.match(await sample.locator('output').innerText(), /1000 ms/)
      } else if (name === 'GraphDone') {
        await sample.getByLabel('API tests').check()
        await sample.getByLabel('Code review').check()
        assert.equal(await sample.locator('output').innerText(), 'Ready to release')
      } else {
        await sample.getByLabel('Allow edits').check()
        await sample.getByLabel('Model').selectOption('Model B')
        assert.match(await sample.locator('output').innerText(), /Model B · Read and edit/)
      }
      await page.getByRole('link', { name: 'Explore ' + name }).click()
      await page.locator('.diagram button').last().click()
      assert.match(await page.locator('.detail').innerText(), /4 \/ 4/)
      await page.getByRole('link', { name: 'AI playground', exact: true }).click()
    }
    await page.keyboard.press('Control+k')
    const search = page.getByRole('combobox', { name: 'Search portfolio' })
    // Reopen before the browser delivers the previous dialog's queued close event.
    await search.evaluate(async input => {
      const dialog = input.closest('dialog')
      const closed = new Promise(resolve =>
        dialog.addEventListener('close', resolve, { once: true })
      )
      dialog.close()
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))
      await closed
    })
    assert.ok(await search.isVisible(), 'Search remains visible after a rapid reopen')
    await search.fill('terminal')
    await search.press('Enter')
    const field = page.locator('#command')
    await field.fill('skills')
    await field.press('Enter')
    await page.locator('.log').getByText('All skills', { exact: false }).waitFor()
    await field.press('ArrowUp')
    assert.equal(await field.inputValue(), 'skills')
    await field.fill('clear')
    await field.press('Enter')
    assert.equal(await page.locator('.log b').count(), 0)
    await page.keyboard.press('Meta+k')
    await search.fill('engineering impact')
    await search.press('Enter')
    await page.locator('#impact').waitFor()
    await page.waitForFunction(
      () => document.querySelector('#impact').getBoundingClientRect().top < 200
    )
    assert.deepEqual(errors, [])
  } finally {
    await page.close()
  }
})

test('downloads the résumé directly from mobile and desktop navigation', async () => {
  const page = await browser.newPage({ reducedMotion: 'reduce', serviceWorkers: 'block' })
  page.setDefaultTimeout(5000)
  try {
    await page.goto(origin + '/lab')
    const menu = page.getByRole('button', { name: 'Open navigation menu' })
    const resume = page.locator('#nav-menu').getByRole('link', { name: 'Résumé', exact: true })
    const expected = await readFile(join(output, 'lakshman-patel-resume.pdf'))
    for (const width of [375, 1024, 1121, 1440]) {
      await page.setViewportSize({ width, height: 812 })
      if (width < 1024) await menu.click()
      await resume.waitFor()
      const bounds = await resume.boundingBox()
      assert.ok(bounds && bounds.x >= 0 && bounds.x + bounds.width <= width)
      assert.ok(
        await page.locator('.navbar-content').evaluate(el => el.scrollWidth <= el.clientWidth)
      )
      const [file] = await Promise.all([page.waitForEvent('download'), resume.click()])
      assert.equal(file.suggestedFilename(), 'lakshman-patel-resume.pdf')
      assert.deepEqual(await readFile(await file.path()), expected)
      assert.equal(page.url(), origin + '/lab')
      if (width < 1024) await resume.waitFor({ state: 'hidden' })
    }
  } finally {
    await page.close()
  }
})

test('opens all current products, downloads a PDF and shares a selected story', async () => {
  const page = await browser.newPage({
    viewport: { width: 375, height: 812 },
    reducedMotion: 'reduce',
    serviceWorkers: 'block'
  })
  page.setDefaultTimeout(6000)
  try {
    await page.addInitScript(() =>
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: async value => {
            window.copied = value
          }
        }
      })
    )
    await page.goto(origin)
    await page.getByRole('button', { name: 'Open navigation menu' }).click()
    await page.getByRole('button', { name: 'Open command palette' }).click()
    const search = page.getByRole('combobox')
    await search.fill('copy email')
    await search.press('Enter')
    await page.waitForFunction(() => window.copied?.includes('@'))
    await search.press('Escape')
    await page.evaluate(() => {
      window.copied = ''
    })
    await page.getByRole('button', { name: 'Copy email address' }).click()
    await page.getByText('Email copied').waitFor()
    assert.equal(
      await page.evaluate(() => window.copied),
      await page.locator('#contact a[href^="mailto:"] .contact-value').innerText()
    )
    const products = page.locator('#building')
    for (const name of ['Trace', 'Postly', 'Vaultly', 'GrayCodeAI', 'GATEAndTech']) {
      await products.getByRole('button', { name }).click()
      assert.match(
        await products.getByRole('link', { name: 'Visit ' + name }).getAttribute('href'),
        /^https:\/\//
      )
    }
    const pdf = page.waitForEvent('download')
    await page.locator('#impact a[download]').click()
    assert.equal((await readFile(await (await pdf).path())).subarray(0, 5).toString(), '%PDF-')
    await page.getByText('Play my year').click()
    const story = page.locator('dialog.story')
    await story.getByRole('button', { name: 'Play stories' }).waitFor()
    await page.keyboard.press('ArrowRight')
    await story.getByRole('img', { name: /Active days/ }).waitFor()
    const png = page.waitForEvent('download')
    await story.getByText('PNG').click()
    const bytes = await readFile(await (await png).path())
    assert.equal(bytes.subarray(1, 4).toString(), 'PNG')
    assert.equal(bytes.readUInt32BE(16), 1080)
    await story.getByText('Copy link').click()
    await story.getByText('Story link copied').waitFor()
    await page.goto(await page.evaluate(() => window.copied))
    await page.reload()
    await story.getByRole('img', { name: /Active days/ }).waitFor()
    await page.keyboard.press('Escape')
    await story.waitFor({ state: 'hidden' })
  } finally {
    await page.close()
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
    for (const family of ['Geist', 'Geist Mono']) {
      const loaded = await page.evaluate(async name => {
        const faces = await document.fonts.load('600 16px "' + name + '"')
        return faces.length > 0 && faces.every(face => face.status === 'loaded')
      }, family)
      assert.ok(loaded, family + ' should be available offline')
    }
    const offlineLab = await context.newPage()
    await offlineLab.goto(origin + '/lab?view=playground')
    await offlineLab.getByText('Switch models in my terminal').click({ timeout: 5000 })
    await offlineLab.getByText('Explore Reflect').waitFor({ timeout: 5000 })
    assert.equal(
      await offlineLab.evaluate(async () => {
        const file = await fetch('/lakshman-patel-resume.pdf')
        return file.headers.get('Content-Type')
      }),
      'application/pdf'
    )
    await offlineLab.close()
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
    assert.ok(!rendererFile.test(worker))
  } finally {
    await context.close()
  }
})
