export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return

  const workers = navigator.serviceWorker
  let controlled = Boolean(workers.controller)
  let reloading = false

  workers.addEventListener('controllerchange', () => {
    if (!workers.controller) return
    // The first install can claim this page without reloading it.
    if (controlled && !reloading) {
      reloading = true
      window.location.reload()
    }
    controlled = true
  })

  const register = async () => {
    try {
      const registration = await workers.register('/sw.js', { updateViaCache: 'none' })
      // Some browser policies block registration without returning a worker.
      await registration?.update()
    } catch (error) {
      console.error('[SW] Registration or update failed:', error)
    }
  }

  if (document.readyState === 'complete') register()
  else window.addEventListener('load', register, { once: true })
}
