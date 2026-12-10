import { describe, it, expect, vi, beforeEach } from 'vitest'
import { prefersReducedMotion, scrollBehavior } from '../motion.js'

function stubMatchMedia(reduced) {
  window.matchMedia = vi.fn(query => ({
    matches: reduced && query.includes('reduce'),
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn()
  }))
}

describe('motion preferences', () => {
  beforeEach(() => {
    stubMatchMedia(false)
  })

  it('reports no reduced motion by default', () => {
    expect(prefersReducedMotion()).toBe(false)
    expect(scrollBehavior()).toBe('smooth')
  })

  it('honors a reduced-motion preference at call time', () => {
    stubMatchMedia(true)
    expect(prefersReducedMotion()).toBe(true)
    expect(scrollBehavior()).toBe('auto')
  })
})
