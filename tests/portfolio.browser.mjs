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
        for (const chip of document.querySelectorAll('.brand-chip')) {
          const { top } = chip.getBoundingClientRect()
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
      if (width >= 1024) {
        assert.ok(layout.panelLeft >= layout.headlineRight, 'separate columns at ' + width)
        assert.ok(layout.panelBottom <= 768 && layout.actions <= 768, 'desktop at ' + width)
      }
    }
    assert.equal(await page.locator('#contact').getByRole('link').count(), 6)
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
      ['Trace', 'Undo an agent']
    ]) {
      await page.getByRole('button', { name: new RegExp(task) }).click()
      const sample = page.getByRole('region', { name: 'Interactive workflow example' })
      if (name === 'Trace') {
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
      const closed = new Promise(resolve => dialog.addEventListener('close', resolve, { once: true }))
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
    await page.locator('#impact a').click()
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
    assert.ok(!worker.includes('/three.module-'))
  } finally {
    await context.close()
  }
})
