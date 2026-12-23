// Sets <html data-theme> before first paint (parser-blocking on purpose).
// Default is LIGHT; only an explicit stored toggle choice overrides it.
// External file (not inline) so it satisfies the site CSP `script-src 'self'`.
;(function () {
  var theme = 'light'
  try {
    if (localStorage.getItem('lp-theme') === 'dark') theme = 'dark'
  } catch (e) {
    // Storage is blocked, so there is no saved choice to apply.
  }
  document.documentElement.dataset.theme = theme
  // Dark --bg-primary from style.css, which has not loaded yet.
  if (theme === 'dark') document.querySelector('meta[name="theme-color"]').content = '#0d0b18'
})()
