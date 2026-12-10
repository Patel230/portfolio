import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { useFocusTrap } from '../useFocusTrap.js'

function tab({ shiftKey = false } = {}) {
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true }))
}

function activeId() {
  return document.activeElement?.id
}

describe('useFocusTrap', () => {
  let trap
  let active = false

  beforeEach(() => {
    vi.useFakeTimers()
    document.body.innerHTML = `
      <button id="outside" type="button">Outside</button>
      <div id="box">
        <button id="first" type="button">First</button>
        <button id="last" type="button">Last</button>
      </div>`
    trap = useFocusTrap()
  })

  afterEach(() => {
    if (active) trap.deactivate()
    active = false
    document.body.innerHTML = ''
    vi.useRealTimers()
  })

  it('focuses the first element on activate and cycles Tab at both ends', () => {
    trap.activate(document.getElementById('box'), document.getElementById('outside'))
    active = true

    vi.advanceTimersByTime(50)
    expect(activeId()).toBe('first')

    document.getElementById('last')?.focus()
    tab()
    expect(activeId()).toBe('first')

    tab({ shiftKey: true })
    expect(activeId()).toBe('last')
  })

  it('returns focus to the return target on deactivate and stops trapping', () => {
    trap.activate(document.getElementById('box'), document.getElementById('outside'))
    active = true
    vi.advanceTimersByTime(50)

    trap.deactivate()
    active = false
    expect(activeId()).toBe('outside')

    document.getElementById('last')?.focus()
    tab()
    expect(activeId()).toBe('last')
  })
})
