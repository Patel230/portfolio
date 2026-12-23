import { beforeEach, describe, expect, it, vi } from 'vitest'
import router from '@/router'

vi.mock('@/views/BlogView.vue', () => ({ default: { render: () => null } }))
vi.mock('@/views/NotFoundView.vue', () => ({ default: { render: () => null } }))

describe('opening pages', () => {
  beforeEach(async () => {
    document.head.innerHTML = '<link rel="canonical" /><meta name="robots" />'
    await router.push('/blog')
  })

  it('gives a page the same title and address however its link is capitalized', async () => {
    await router.push('/missing')
    await router.push('/Blog')
    expect(document.title).toBe('Journey | Lakshman Patel')
    expect(document.querySelector('link')?.getAttribute('href')).toBe('https://lakshmanp.com/blog')
  })

  it('keeps only the not-found page out of search results', async () => {
    const robots = document.querySelector('meta')
    await router.push('/missing')
    expect(robots?.content).toBe('noindex')

    await router.push('/blog')
    expect(robots?.content).toBe('index, follow')
  })

  it('reloads for a page whose files are gone only if the visitor is still waiting for it', async () => {
    const assign = vi.fn()
    vi.stubGlobal('location', { assign })
    const fail = vi.fn()
    router.addRoute({ path: '/gone', component: () => new Promise((_, reject) => fail(reject)) })

    const first = router.push('/gone').catch(() => {})
    await vi.waitFor(() => expect(fail).toHaveBeenCalledTimes(1))
    await router.push('/missing')
    fail.mock.calls[0][0](new Error('gone'))
    await first
    expect(assign).not.toHaveBeenCalled()

    const second = router.push('/gone').catch(() => {})
    await vi.waitFor(() => expect(fail).toHaveBeenCalledTimes(2))
    fail.mock.calls[1][0](new Error('gone'))
    await second
    expect(assign).toHaveBeenCalledWith('/gone')
    vi.unstubAllGlobals()
  })
})
