// Shared visitor-count fetch: /api/visit increments on every GET, so all
// callers on the same page load (hero panel pill, footer) share one
// in-flight/cached result instead of double-counting. A full page reload
// re-fetches and increments, matching the footer's previous behaviour.
let cached = null
let inflight = null

export async function fetchVisitorCount() {
  if (cached !== null) return cached
  if (inflight) return inflight

  inflight = (async () => {
    try {
      const res = await fetch('/api/visit')
      if (!res.ok) return null
      const text = (await res.text()).trim()
      if (!/^\d+$/.test(text)) return null
      cached = Number(text).toLocaleString()
      return cached
    } catch {
      return null
    } finally {
      inflight = null
    }
  })()

  return inflight
}
