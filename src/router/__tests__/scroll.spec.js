import { beforeEach, describe, expect, it, vi } from 'vitest'
import router from '@/router'
import { mountedPage } from '@/utils/mountedPage.js'

vi.mock('@/views/HomeView.vue', () => ({ default: { render: () => null } }))
vi.mock('@/views/PocsView.vue', () => ({ default: { render: () => null } }))

const scrollTo = vi.fn()
const settle = () => new Promise(resolve => setTimeout(resolve, 20))
const show = path => {
  mountedPage.value = { path }
  return settle()
}

describe('scrolling between pages', () => {
  beforeEach(async () => {
    vi.stubGlobal('scrollTo', scrollTo)
    vi.stubGlobal('matchMedia', () => ({ matches: false }))
    await router.push('/')
    await show('/')
    scrollTo.mockClear()
  })

  it('waits for the new page before moving to its top', async () => {
    await router.push('/creations')
    await settle()
    expect(scrollTo).not.toHaveBeenCalled()

    await show('/creations')
    expect(scrollTo).toHaveBeenCalledTimes(1)
  })

  it('leaves the scroll alone when the visitor has already gone somewhere else', async () => {
    await router.push('/creations')
    await router.push('/#about')
    await show('/')
    expect(scrollTo).not.toHaveBeenCalled()
  })
})
