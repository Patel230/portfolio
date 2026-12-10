/**
 * Register Service Worker for PWA support.
 * New deployments activate immediately (skipWaiting in sw.js) and the
 * page reloads once to pick them up, so returning visitors never get
 * stuck on a stale in-memory build.
 */
export function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    const hadController = !!navigator.serviceWorker.controller
    let reloading = false
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || reloading) return
      reloading = true
      window.location.reload()
    })

    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js')
        .then(registration => {
          console.log('[SW] Registered:', registration.scope, 'v' + __APP_VERSION__)

          // Force an update check now (instead of waiting for the next
          // navigation / HTTP-cache expiry on sw.js).
          registration.update().catch(() => {})

          // Check for updates
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing
            if (!newWorker) return
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // New content available — kept as a fallback prompt in case
                // the auto-reload above is ever removed.
                console.log('[SW] New content available, please refresh')
                window.dispatchEvent(new CustomEvent('sw-update', { detail: newWorker }))
              }
            })
          })
        })
        .catch(error => {
          console.error('[SW] Registration failed:', error)
        })
    })
  }
}
