/**
 * Register Service Worker for PWA support
 */
export function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js')
        .then(registration => {
          console.log('[SW] Registered:', registration.scope, 'v' + __APP_VERSION__)

          // Check for updates
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing
            if (!newWorker) return
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // New content available, show refresh prompt
                console.log('[SW] New content available, please refresh')
                // Could dispatch an event here to show UI notification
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
