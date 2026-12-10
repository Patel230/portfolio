// Sets <html data-theme> before first paint (parser-blocking on purpose).
// Default is LIGHT; only an explicit stored toggle choice overrides it.
// External file (not inline) so it satisfies the site CSP `script-src 'self'`.
;(function () {
  try {
    var stored = localStorage.getItem('lp-theme')
    document.documentElement.dataset.theme =
      stored === 'dark' || stored === 'light' ? stored : 'light'
  } catch (e) {
    document.documentElement.dataset.theme = 'light'
  }
})()
