import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { useTypingEffect } from '../useTypingEffect.js'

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

function mountTyping(roles, options) {
  let api
  const Comp = defineComponent({
    setup() {
      api = useTypingEffect(roles, options)
      return () => null
    }
  })
  const wrapper = mount(Comp)
  return { wrapper, api: () => api }
}

const FAST = { startDelay: 10, typeSpeed: 10, deleteSpeed: 5, pauseDuration: 20, resumeDelay: 10 }

describe('useTypingEffect', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    stubMatchMedia(false)
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('types, pauses, deletes, then moves to the next role', () => {
    const { wrapper, api } = mountTyping(['Dev', 'AI'], FAST)
    expect(api().displayText.value).toBe('')

    vi.advanceTimersByTime(10)
    expect(api().displayText.value).toBe('D')

    vi.advanceTimersByTime(20)
    expect(api().displayText.value).toBe('Dev')

    vi.advanceTimersByTime(20) // pause elapsed -> first delete tick
    expect(api().displayText.value).toBe('De')

    vi.advanceTimersByTime(10) // two delete ticks -> empty, resume delay
    expect(api().displayText.value).toBe('')

    vi.advanceTimersByTime(10) // resume -> first char of next role
    expect(api().displayText.value).toBe('A')

    wrapper.unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('shows the full first role immediately under reduced motion', () => {
    stubMatchMedia(true)
    const { wrapper, api } = mountTyping(['Dev', 'AI'], FAST)
    expect(api().displayText.value).toBe('Dev')

    vi.advanceTimersByTime(1000)
    expect(api().displayText.value).toBe('Dev')

    wrapper.unmount()
  })
})
