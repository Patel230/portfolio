// Refresh the committed GitHub cards without adding network requests to the site.
// Profile and language data come from GitHub's public REST API. The streak card
// comes from Streak Stats. Failed refreshes leave the previous snapshots in place.
import { writeFile, mkdir, access } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { format } from 'prettier'
import { summarizeCalendar } from './github-year.mjs'

const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'github')
const YEARS_FILE = new URL('../src/data/githubYears.json', import.meta.url)

const USER = 'Patel230'
const PROFILE_URL = `https://api.github.com/users/${USER}`
const STREAK_URL = `https://streak-stats.demolab.com/?user=${USER}&theme=dark&hide_border=true&background=00000000&ring=b5a7ff&fire=f97316&currStreakLabel=c6bbff&sideLabels=b3b3b3`

// A response is only "good" if it's an SVG that isn't the service's error card.
function isValidSvg(text) {
  if (!text || !text.includes('<svg')) return false
  const lower = text.toLowerCase()
  const errorMarkers = [
    'something went wrong',
    'maximum retries',
    'rate limit',
    'api rate limit exceeded',
    'could not fetch',
    'not found'
  ]
  return !errorMarkers.some(m => lower.includes(m))
}

// The stats services animate text in with `opacity: 0` + CSS @keyframes, which
// does NOT run when the SVG is shown via <img> in some browsers (notably Safari),
// leaving the cards blank. Strip animations, force the hidden text visible, and
// drop the stray literal "undefined" text nodes so the cards render statically.
function sanitizeSvg(text) {
  // Security first: snapshots are served from this origin — strip anything
  // that could execute if someone opens the SVG directly (scripts, event
  // handlers, javascript: URLs, active-content elements).
  return text
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '')
    .replace(/<\/?(script|foreignObject|iframe|object|embed|form)\b[^>]*>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s"'`>]+)/gi, '')
    .replace(/((?:href|xlink:href)\s*=\s*)"javascript:[^"]*"/gi, '$1"#"')
    .replace(/((?:href|xlink:href)\s*=\s*)'javascript:[^']*'/gi, "$1'#'")
    .replace(/@keyframes\s+[\w-]+\s*\{[^}]*\}/gs, '')
    .replace(/^\s*undefined\s*$/gm, '')
    .replace(/animation:\s*[^;"']+;?\s*/gi, '')
    .replace(/opacity:\s*0(?!\.)/g, 'opacity: 1')
    .replace(/style=(["']) ?\1/g, '')
}

async function exists(path) {
  try {
    await access(path)
    return true
  } catch {
    return false
  }
}

function escapeXml(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }
  return String(value).replace(/[&<>"']/g, char => entities[char])
}

function svgCard(title, summary, content, date) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="495" height="195" viewBox="0 0 495 195" role="img" aria-labelledby="title summary" font-family="system-ui, sans-serif">
  <title id="title">${escapeXml(title)}</title>
  <desc id="summary">${escapeXml(summary)}</desc>
  <text x="16" y="28" font-size="17" font-weight="650" fill="#c6bbff">${escapeXml(title)}</text>
  ${content}
  <text x="16" y="179" font-size="11" fill="#a7adb8">GitHub public data · ${date}</text>
</svg>
`
}

function profileCard(profile, originalRepos, date) {
  const originalStars = originalRepos.reduce((total, repo) => total + repo.stargazers_count, 0)
  const metrics = [
    ['Public repositories', profile.public_repos],
    ['Followers', profile.followers],
    ['Following', profile.following],
    ['Stars on original repos', originalStars]
  ]
  const rows = metrics
    .map(([label, count], index) => {
      const y = 58 + index * 29
      return `<text x="16" y="${y}" font-size="15" fill="#e5e7eb">${label}</text>
  <text x="479" y="${y}" text-anchor="end" font-size="15" font-weight="650" fill="#f9fafb">${count}</text>`
    })
    .join('\n  ')
  return svgCard(
    `${USER} · Public profile`,
    metrics.map(([label, count]) => `${label}: ${count}`).join('. '),
    rows,
    date
  )
}

function languageCard(originalRepos, date) {
  const counts = new Map()
  for (const { language } of originalRepos) {
    if (language) counts.set(language, (counts.get(language) ?? 0) + 1)
  }
  const languages = [...counts]
    .sort(([a, countA], [b, countB]) => countB - countA || a.localeCompare(b))
    .slice(0, 6)
  const colors = ['#818cf8', '#38bdf8', '#2dd4bf', '#fbbf24', '#fb7185', '#c084fc']
  const maximum = languages[0]?.[1] ?? 1
  const rows = languages
    .map(([language, count], index) => {
      const y = 55 + index * 20
      return `<text x="16" y="${y}" font-size="13" fill="#e5e7eb">${escapeXml(language)}</text>
  <rect x="135" y="${y - 10}" width="300" height="8" rx="3" fill="#282d37"/>
  <rect x="135" y="${y - 10}" width="${Math.round((count / maximum) * 300)}" height="8" rx="3" fill="${colors[index]}"/>
  <text x="479" y="${y}" text-anchor="end" font-size="13" fill="#f9fafb">${count}</text>`
    })
    .join('\n  ')
  return svgCard(
    'Primary language by original public repository',
    languages.map(([language, count]) => `${language}: ${count}`).join('. '),
    rows,
    date
  )
}

async function fetchPublic(url, accept) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(15000),
    headers: { Accept: accept }
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response
}

async function githubJson(url) {
  const response = await fetchPublic(url, 'application/vnd.github+json')
  return response.json()
}

async function originalPublicRepositories() {
  const originals = []
  for (let page = 1; ; page++) {
    const repos = await githubJson(`${PROFILE_URL}/repos?type=owner&per_page=100&page=${page}`)
    if (!Array.isArray(repos)) throw new Error('Unexpected GitHub repositories response')
    originals.push(...repos.filter(repo => !repo.fork))
    if (repos.length < 100) return originals
  }
}

async function refreshProfileCards() {
  const [profile, repos] = await Promise.all([
    githubJson(PROFILE_URL),
    originalPublicRepositories()
  ])
  if (profile.login !== USER) throw new Error('Unexpected GitHub profile response')

  const date = new Date().toISOString().slice(0, 10)
  await Promise.all([
    writeFile(join(OUT_DIR, 'stats.svg'), profileCard(profile, repos, date)),
    writeFile(join(OUT_DIR, 'top-langs.svg'), languageCard(repos, date))
  ])
  console.log('✓ GitHub profile and language snapshots refreshed')
}

async function refreshYears() {
  const today = new Date().toISOString().slice(0, 10)
  const year = Number(today.slice(0, 4))
  const years = await Promise.all(
    [year, year - 1].map(async y => {
      const url = `https://github.com/users/${USER}/contributions?from=${y}-01-01&to=${y}-12-31`
      const response = await fetchPublic(url, 'text/html')
      return summarizeCalendar(await response.text(), y, today)
    })
  )
  await writeFile(
    YEARS_FILE,
    await format(JSON.stringify(years), { parser: 'json', printWidth: 100 })
  )
  console.log('✓ GitHub year summaries refreshed')
}

async function refreshStreakCard() {
  const response = await fetchPublic(STREAK_URL, 'image/svg+xml')
  const svg = await response.text()
  if (!isValidSvg(svg)) throw new Error('Invalid streak SVG')
  await writeFile(join(OUT_DIR, 'streak.svg'), sanitizeSvg(svg), 'utf8')
  console.log('✓ Contribution streak snapshot refreshed')
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true })
  await Promise.all([
    refreshYears().catch(async error => {
      console.warn(`Year summary refresh failed (${error.message}). Keeping previous data.`)
      if (!(await exists(YEARS_FILE))) process.exitCode = 1
    }),
    refreshProfileCards().catch(async error => {
      const haveSnapshots =
        (await exists(join(OUT_DIR, 'stats.svg'))) && (await exists(join(OUT_DIR, 'top-langs.svg')))
      console.warn(
        `GitHub profile refresh failed (${error.message}).${haveSnapshots ? ' Kept existing snapshots.' : ''}`
      )
      if (!haveSnapshots) process.exitCode = 1
    }),
    refreshStreakCard().catch(async error => {
      const haveSnapshot = await exists(join(OUT_DIR, 'streak.svg'))
      console.warn(
        `Streak refresh failed (${error.message}).${haveSnapshot ? ' Kept existing snapshot.' : ''}`
      )
      if (!haveSnapshot) process.exitCode = 1
    })
  ])
}

main()
