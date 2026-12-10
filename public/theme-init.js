// Sets <html data-theme> before first paint (parser-blocking on purpose).
// Stored choice wins, then OS preference, then light. External file (not
// inline) so it satisfies the site CSP `script-src 'self'`.
;(function () {
  try {
    var stored = localStorage.getItem('lp-theme')
    var theme =
      stored ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    document.documentElement.dataset.theme = theme
  } catch (e) {
    document.documentElement.dataset.theme = 'light'
  }
})()
