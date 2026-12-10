const FOCUSABLE = [
  'a[href]',
  'button',
  'input:not([type="hidden"])',
  'select',
  'textarea',
  '[tabindex]'
].join(', ')

/** @param {HTMLElement} el */
function isVisible(el) {
  if (el.closest('[inert], [hidden]')) return false
  const view = el.ownerDocument.defaultView
  if (!view || ['hidden', 'collapse'].includes(view.getComputedStyle(el).visibility)) return false
  /** @type {HTMLElement | null} */
  let ancestor = el
  while (ancestor) {
    if (view.getComputedStyle(ancestor).display === 'none') return false
    ancestor = ancestor.parentElement
  }
  return true
}

export function useFocusTrap() {
  let containerEl = null
  let returnEl = null

  const getTabStops = () =>
    Array.from(containerEl?.querySelectorAll(FOCUSABLE) ?? []).filter(
      el =>
        el instanceof HTMLElement && el.tabIndex >= 0 && !el.matches(':disabled') && isVisible(el)
    )

  const handleKeydown = e => {
    if (e.key !== 'Tab' || !containerEl) return
    const tabStops = getTabStops()
    const first = tabStops[0]
    const last = tabStops.at(-1)
    const active = document.activeElement

    if (!tabStops.includes(active) || active === (e.shiftKey ? first : last)) {
      e.preventDefault()
      const next = (e.shiftKey ? last : first) ?? containerEl
      next.focus()
    }
  }

  const activate = (container, returnTarget) => {
    if (!container) return
    containerEl = container
    returnEl = returnTarget ?? null
    document.addEventListener('keydown', handleKeydown)
    const first = getTabStops()[0] ?? container
    first.focus()
  }

  const deactivate = () => {
    document.removeEventListener('keydown', handleKeydown)
    containerEl = null
    const target = returnEl
    returnEl = null
    if (target?.isConnected) target.focus()
  }

  return { activate, deactivate }
}
