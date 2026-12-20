import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'

const browser = await chromium.launch({
  channel: process.env.PORTFOLIO_CHROMIUM_CHANNEL || undefined
})
try {
  const page = await browser.newPage()
  await page.goto(new URL('./resume.html', import.meta.url).href)
  await page.pdf({
    path: fileURLToPath(new URL('../public/lakshman-patel-resume.pdf', import.meta.url)),
    format: 'A4',
    printBackground: true,
    tagged: true
  })
} finally {
  await browser.close()
}
