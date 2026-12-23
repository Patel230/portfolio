// @vitest-environment node
import { describe, expect, it } from 'vitest'
import worker from './index.js'

describe('www redirect', () => {
  it.each([
    ['https://www.lakshmanp.com/', 'https://lakshmanp.com/'],
    ['http://www.lakshmanp.com:8080/blog?q=vue', 'https://lakshmanp.com/blog?q=vue'],
    ['https://www.lakshmanp.com//example.com/a', 'https://lakshmanp.com//example.com/a']
  ])('sends %s to %s', (from, to) => {
    const response = worker.fetch(new Request(from))
    expect(response.status).toBe(301)
    expect(response.headers.get('location')).toBe(to)
  })
})
