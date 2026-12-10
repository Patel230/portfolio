import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { vTilt } from '../tilt.js'

function stubPointer({ fine = true, reduced = false } = {}) {
  window.matchMedia = vi.fn(query => ({
    matches: query.includes('fine') ? fine : reduced && query.includes('reduce'),
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn()
  }))
}

function makeCard() {
  const el = document.createElement('div')
  el.getBoundingClientRect = vi.fn(() => ({
    x: 0,
    y: 0,
    left: 0,
    top: 0,
    right: 200,
    bottom: 100,
    width: 200,
    height: 100,
    toJSON: () => ({})
  }))
  document.body.appendChild(el)
  return el
}

describe('vTilt directive', () => {
  beforeEach(() => {
    stubPointer()
    document.body.innerHTML = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('tilts toward the pointer and eases back on leave', async () => {
    const el = makeCard()
    vTilt.mounted(el, { value: 7 })
    expect(el.classList.contains('tilt-card')).toBe(true)

    el.dispatchEvent(new MouseEvent('pointermove', { clientX: 180, clientY: 20, bubbles: true }))
    await vi.waitFor(() => expect(el.style.transform).toContain('rotateY'))
    expect(el.style.transform).toContain('perspective(900px)')
    expect(el.style.getPropertyValue('--mx')).toBe('90.0%')
    expect(el.style.getPropertyValue('--my')).toBe('20.0%')

    el.dispatchEvent(new MouseEvent('pointerleave'))
    expect(el.style.transform).toBe('')

    vTilt.unmounted(el)
    el.dispatchEvent(new MouseEvent('pointermove', { clientX: 180, clientY: 20, bubbles: true }))
    await new Promise(r => setTimeout(r, 60))
    expect(el.style.transform).toBe('')
  })

  it('accepts an object binding and defaults without a value', async () => {
    const a = makeCard()
    vTilt.mounted(a, { value: { max: 5 } })
    a.dispatchEvent(new MouseEvent('pointermove', { clientX: 200, clientY: 50, bubbles: true }))
    await vi.waitFor(() => expect(a.style.transform).toContain('rotateY'))
    vTilt.unmounted(a)

    const b = makeCard()
    vTilt.mounted(b, {})
    b.dispatchEvent(new MouseEvent('pointermove', { clientX: 0, clientY: 100, bubbles: true }))
    await vi.waitFor(() => expect(b.style.transform).toContain('rotateX'))
    vTilt.unmounted(b)
  })

  it('does nothing under reduced motion or coarse pointers', async () => {
    stubPointer({ reduced: true })
    const el = makeCard()
    vTilt.mounted(el, { value: 7 })
    el.dispatchEvent(new MouseEvent('pointermove', { clientX: 180, clientY: 20, bubbles: true }))
    await new Promise(r => setTimeout(r, 60))
    expect(el.style.transform).toBe('')
    expect(el.classList.contains('tilt-card')).toBe(false)

    stubPointer({ fine: false })
    const el2 = makeCard()
    vTilt.mounted(el2, { value: 7 })
    el2.dispatchEvent(new MouseEvent('pointermove', { clientX: 180, clientY: 20, bubbles: true }))
    await new Promise(r => setTimeout(r, 60))
    expect(el2.style.transform).toBe('')
  })
})
