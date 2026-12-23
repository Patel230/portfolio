import { beforeEach, describe, expect, it, vi } from 'vitest'
import router from '@/router'
import { gallery } from '@/utils/galleryList.js'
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

  it('opens a section link once the gallery above it and the new page are ready', async () => {
    await router.push('/creations')
    await show('/creations')
    scrollTo.mockClear()

    await router.push('/#contact')
    await settle()
    expect(gallery.value.length).toBeGreaterThan(0)
    expect(scrollTo).not.toHaveBeenCalled()

    document.body.innerHTML = '<section id="contact"></section>'
    await show('/')
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'instant' }))
  })

  it('leaves the scroll alone when the visitor has already gone somewhere else', async () => {
    await router.push('/creations')
    await router.push('/#about')
    await show('/')
    expect(scrollTo).not.toHaveBeenCalled()
  })
})
