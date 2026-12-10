const CACHE_PREFIX = 'portfolio-'
const CACHE_NAME = CACHE_PREFIX + '__BUILD_ID__'
const PRECACHE_URLS = '__PRECACHE_URLS__'

self.addEventListener('install', event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME)
      await cache.addAll(PRECACHE_URLS.map(url => new Request(url, { cache: 'reload' })))
      await self.skipWaiting()
    })()
  )
})

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys()
      await Promise.all(
        names
          .filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
          .map(name => caches.delete(name))
      )
      await self.clients.claim()
    })()
  )
})

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          return await fetch(request, { cache: 'no-cache' })
        } catch {
          const cache = await caches.open(CACHE_NAME)
          const path = url.pathname.replace(/\/$/, '') || '/'
          return (await cache.match(path)) ?? (await cache.match('/')) ?? Response.error()
        }
      })()
    )
  } else if (PRECACHE_URLS.includes(url.pathname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME)
        // These paths are fixed build files, independent of the request's Origin header.
        return (await cache.match(url.pathname, { ignoreVary: true })) ?? fetch(request)
      })()
    )
  }
})
