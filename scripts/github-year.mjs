import { JSDOM } from 'jsdom'

// Use the same public counts that GitHub shows on the profile calendar.
// Keep only totals. Neither the remote markup nor individual dates go into the site.
export function summarizeCalendar(html, year, today) {
  const doc = new JSDOM(html).window.document
  const total = doc
    .querySelector('h2')
    ?.textContent.trim()
    .match(/^([\d,]+)\s+contributions?\s+in\s+(\d{4})$/)
  if (Number(total?.[2]) !== year) throw new Error('Unexpected calendar heading')
  const counts = new Map()
  for (const tip of doc.querySelectorAll('tool-tip[for^="contribution-day"]')) {
    const date = doc.getElementById(tip.getAttribute('for'))?.dataset.date
    const match = tip.textContent.trim().match(/^(No|[\d,]+) contributions? on /)
    if (!date || !match || counts.has(date)) throw new Error('Invalid calendar entry')
    counts.set(date, match[1] === 'No' ? 0 : Number(match[1].replaceAll(',', '')))
  }

  const through = today < year + '-12-31' ? today : year + '-12-31'
  const months = Array(12).fill(0)
  let activeDays = 0
  let streak = 0
  let longestStreak = 0
  for (
    let day = new Date(Date.UTC(year, 0, 1));
    day.toISOString().slice(0, 10) <= through;
    day.setUTCDate(day.getUTCDate() + 1)
  ) {
    const date = day.toISOString().slice(0, 10)
    const count = counts.get(date)
    if (!Number.isSafeInteger(count)) throw new Error('Missing calendar date ' + date)
    months[day.getUTCMonth()] += count
    if (count) activeDays++
    streak = count ? streak + 1 : 0
    longestStreak = Math.max(longestStreak, streak)
  }
  if (months.reduce((a, b) => a + b, 0) !== Number(total[1].replaceAll(',', ''))) {
    throw new Error('Contribution total does not match GitHub')
  }
  return { year, through, activeDays, longestStreak, months }
}
